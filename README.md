# Mắt Thần Biển Cấm: nhận diện 5 biển báo cấm

Đồ án 2 · CSC00006 Giới thiệu ngành Trí tuệ nhân tạo · HCMUS

Model Teachable Machine (6 lớp): **Cấm đỗ (P.131a) · Cấm dừng và đỗ (P.130) · Cấm rẽ trái (P.123a) · Cấm rẽ phải (P.123b) · Cấm quay đầu (P.124a) · Khác**

Dữ liệu do nhóm tự chụp. Trang web chạy model ngay trên trình duyệt, dùng được bằng điện thoại.

```
├── index.html, style.css, app.js, signs.js   ← trang web
├── config.js                                 ← tên nhóm, kết quả, thành viên…
└── model/                                    ← model.json, metadata.json, weights.bin
```

## Cập nhật model

Teachable Machine → **Export Model → Tensorflow.js → Download**, giải nén rồi thay 3 file trong `model/`.

## Chạy thử trên máy

```bash
python3 -m http.server 8000
```
Mở http://localhost:8000. Mở trực tiếp file `index.html` sẽ không tải được model.
