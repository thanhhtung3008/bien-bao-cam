// Vẽ biển báo bằng SVG (không cần file ảnh)
(function () {
  const RED = "#d7261e", BLUE = "#1f5fbf";
  const ring = (fill) => `<circle cx="50" cy="50" r="43" fill="${fill}" stroke="${RED}" stroke-width="10"/>`;
  const slash = `<line x1="22" y1="22" x2="78" y2="78" stroke="${RED}" stroke-width="9"/>`;
  const turnLeft =
    `<path d="M60 80 V50 Q60 38 48 38 H38" fill="none" stroke="#111" stroke-width="9"/>` +
    `<polygon points="24,38 40,26 40,50" fill="#111"/>`;
  const uTurn =
    `<path d="M64 80 V44 Q64 28 49 28 Q34 28 34 44 V58" fill="none" stroke="#111" stroke-width="9"/>` +
    `<polygon points="22,56 46,56 34,72" fill="#111"/>`;

  const SIGNS = {
    cam_do: ring(BLUE) + slash,
    cam_dung_do: ring(BLUE) + slash + `<line x1="78" y1="22" x2="22" y2="78" stroke="${RED}" stroke-width="9"/>`,
    cam_re_trai: ring("#fff") + turnLeft + slash,
    cam_re_phai: ring("#fff") + `<g transform="translate(100 0) scale(-1 1)">${turnLeft}</g>` + slash,
    cam_quay_dau: ring("#fff") + uTurn + slash,
    khac: `<circle cx="50" cy="50" r="46" fill="#e9e6df"/>` +
      `<text x="50" y="66" font-size="48" text-anchor="middle" font-family="sans-serif" font-weight="800" fill="#8a8578">?</text>`,
  };

  window.signSVG = function (key) {
    const body = SIGNS[key] || SIGNS.khac;
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  };
})();
