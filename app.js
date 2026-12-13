(function () {
  const C = window.APP_CONFIG;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- so khớp tên lớp trong model với CLASSES ----------
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const classKeys = Object.keys(C.CLASSES);
  function infoFor(label) {
    const n = norm(label);
    let key = classKeys.find((k) => norm(k) === n || norm(C.CLASSES[k].name) === n);
    if (!key) {
      // thử khớp gần đúng: "Cấm dừng đỗ" -> cam_dung_do
      key = classKeys.find((k) => n.includes(norm(k)) || norm(k).includes(n));
    }
    return key ? { key, ...C.CLASSES[key] } : { key: "khac", name: label, code: "", sign: "khac", note: "" };
  }

  // ---------- phần nội dung tĩnh ----------
  $("team").textContent = C.TEAM_NAME;
  $("aiName").textContent = C.AI_NAME;
  $("tagline").textContent = C.TAGLINE;
  document.title = C.AI_NAME;
  $("signStrip").innerHTML = classKeys.filter((k) => k !== "khac")
    .map((k) => `<div title="${esc(C.CLASSES[k].name)}">${signSVG(C.CLASSES[k].sign)}</div>`).join("");
  $("classGrid").innerHTML = classKeys.map((k) => {
    const c = C.CLASSES[k];
    return `<div class="class-item">${signSVG(c.sign)}<b>${esc(c.name)}</b>
      <span>${esc(c.code)}</span><small>${esc(c.note)}</small></div>`;
  }).join("");
  $("versions").innerHTML = C.VERSIONS.map((v) => `
    <div class="ver">
      <div class="ver-head"><b>${esc(v.name)}</b><span>${esc(v.change)}</span></div>
      ${[["c1", v.normal], ["c2", v.other], ["c3", v.strange]].map(([cls, val]) => `
        <div class="vbar"><i class="${cls}" style="width:${Math.max(0, Math.min(100, +val || 0))}%"></i><em>${+val || 0}%</em></div>`).join("")}
    </div>`).join("");
  $("mistakes").innerHTML = C.MISTAKES.map((m) => `
    <div class="mistake"><p><b>Đưa vào:</b> ${esc(m.what)}</p>
    <p><b>AI đoán:</b> ${esc(m.got)}</p><p><b>Nhóm đoán lý do:</b> ${esc(m.why)}</p></div>`).join("");
  $("members").innerHTML = C.MEMBERS.map((m) =>
    `<li><b>${esc(m.name)}</b> <span>${esc(m.id)}</span><small>${esc(m.role)}</small></li>`).join("");
  $("aiUsage").textContent = C.AI_USAGE;

  // ---------- model ----------
  let model = null, labels = [];
  const status = (t, bad) => { $("status").textContent = t; $("status").classList.toggle("bad", !!bad); };

  async function loadModel() {
    let base = C.MODEL_URL;
    if (!base.endsWith("/")) base += "/";
    try {
      model = await tmImage.load(base + "model.json", base + "metadata.json");
      labels = model.getClassLabels();
      status(`Model sẵn sàng · ${labels.length} lớp`);
      renderBars(labels.map((l) => ({ className: l, probability: 0 })));
    } catch (e) {
      console.error(e);
      status("Không tải được model. Kiểm tra MODEL_URL trong config.js, hoặc chép model.json, metadata.json, weights.bin vào thư mục model/. Nếu mở file trực tiếp (file://) thì phải chạy qua web server.", true);
    }
  }

  // ---------- hiển thị kết quả ----------
  function renderBars(preds) {
    const sorted = [...preds].sort((a, b) => b.probability - a.probability);
    $("bars").innerHTML = sorted.map((p) => {
      const info = infoFor(p.className);
      const pct = Math.round(p.probability * 100);
      return `<div class="bar"><span class="bar-label">${esc(info.name)}</span>
        <div class="bar-track"><i style="width:${pct}%"></i></div><span class="bar-pct">${pct}%</span></div>`;
    }).join("");
    const top = sorted[0];
    if (!top || top.probability === 0) return;
    const info = infoFor(top.className);
    const sure = top.probability >= C.THRESHOLD;
    $("topSign").innerHTML = signSVG(sure ? info.sign : "khac");
    $("topName").textContent = sure ? `${info.name}${info.code ? " · " + info.code : ""}` : "Chưa chắc…";
    $("topNote").textContent = sure ? info.note : `Có thể là “${info.name}” (${Math.round(top.probability * 100)}%). Thử đưa gần hơn hoặc chỉnh góc.`;
    $("topResult").classList.toggle("unsure", !sure);
  }

  // Cắt vùng vuông ở giữa, vẽ vào canvas 224x224 (giống cách Teachable Machine xử lý ảnh)
  // KHÔNG lật gương: lật sẽ biến "cấm rẽ trái" thành "cấm rẽ phải".
  const work = $("work"), ctx = work.getContext("2d");
  function drawCenterSquare(src, w, h) {
    const s = Math.min(w, h);
    ctx.drawImage(src, (w - s) / 2, (h - s) / 2, s, s, 0, 0, 224, 224);
  }
  async function predictFrom(src, w, h) {
    if (!model) return;
    drawCenterSquare(src, w, h);
    renderBars(await model.predict(work));
  }

  // ---------- camera ----------
  const video = $("video");
  let stream = null, facing = "environment", running = false, lastT = 0;

  async function startCam() {
    stopCam();
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 640 }, height: { ideal: 640 } }, audio: false,
      });
    } catch (e) {
      status("Không mở được camera: " + (e.message || e) + ". Trang cần chạy qua https hoặc localhost.", true);
      return;
    }
    video.srcObject = stream;
    await video.play();
    video.hidden = false; $("preview").hidden = true; $("placeholder").hidden = true;
    $("btnCam").textContent = "⏹ Tắt camera"; $("btnFlip").hidden = false;
    running = true;
    requestAnimationFrame(loop);
  }
  function stopCam() {
    running = false;
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
    $("btnCam").textContent = "📷 Bật camera"; $("btnFlip").hidden = true;
  }
  async function loop(t) {
    if (!running) return;
    if (t - lastT > 150 && video.videoWidth) {
      lastT = t;
      await predictFrom(video, video.videoWidth, video.videoHeight);
    }
    requestAnimationFrame(loop);
  }

  $("btnCam").onclick = () => (stream ? (stopCam(), (video.hidden = true), ($("placeholder").hidden = false)) : startCam());
  $("btnFlip").onclick = () => { facing = facing === "environment" ? "user" : "environment"; startCam(); };

  // ---------- chọn ảnh ----------
  $("fileInput").onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    stopCam(); video.hidden = true;
    const img = $("preview");
    img.onload = () => {
      img.hidden = false; $("placeholder").hidden = true;
      predictFrom(img, img.naturalWidth, img.naturalHeight);
    };
    img.src = URL.createObjectURL(f);
    e.target.value = "";
  };

  loadModel();
})();
