# Đặt model ở đây

Trong Teachable Machine: **Export Model → Tensorflow.js → Download** → giải nén, chép 3 file vào thư mục này:

```
model/
├── model.json
├── metadata.json
└── weights.bin
```

Không muốn chép file? Chọn **Upload my model** trong Teachable Machine, rồi dán link vào `MODEL_URL` trong `config.js`.
