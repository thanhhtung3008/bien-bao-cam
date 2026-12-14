// =====================================================================
//  CHỈ CẦN SỬA FILE NÀY
// =====================================================================
window.APP_CONFIG = {
  // Nơi để model Teachable Machine. 2 cách:
  //  (1) Export -> Tensorflow.js -> Download, giải nén 3 file
  //      model.json, metadata.json, weights.bin vào thư mục model/  => để "./model/"
  //  (2) Export -> Upload my model -> dán link dạng
  //      "https://teachablemachine.withgoogle.com/models/XXXXXXX/"
  MODEL_URL: "./model/",

  // Dưới ngưỡng này thì trang báo "Chưa chắc" thay vì đoán bừa
  THRESHOLD: 0.6,

  TEAM_NAME: "Astral Knight",
  AI_NAME: "Mắt Thần Biển Cấm",
  TAGLINE: "Đưa một biển báo vào camera, AI cho biết đó là biển cấm gì. Dành cho người mới học luật giao thông.",

  // Thông tin từng lớp. Khoá (key) chỉ cần "gần giống" tên lớp trong Teachable Machine:
  // "Cấm đỗ", "cam_do", "cam do" đều khớp với key "cam_do".
  CLASSES: {
    cam_do:       { name: "Cấm đỗ xe",         code: "P.131a", sign: "cam_do",       note: "Được dừng, không được đỗ." },
    cam_dung_do:  { name: "Cấm dừng và đỗ xe", code: "P.130",  sign: "cam_dung_do",  note: "Không được dừng, cũng không được đỗ." },
    cam_re_trai:  { name: "Cấm rẽ trái",       code: "P.123a", sign: "cam_re_trai",  note: "Không được rẽ trái ở nơi đặt biển." },
    cam_re_phai:  { name: "Cấm rẽ phải",       code: "P.123b", sign: "cam_re_phai",  note: "Không được rẽ phải ở nơi đặt biển." },
    cam_quay_dau: { name: "Cấm quay đầu",      code: "P.124a", sign: "cam_quay_dau", note: "Không được quay đầu xe." },
    khac:         { name: "Không phải 5 biển trên", code: "",  sign: "khac",         note: "Biển khác hoặc vật lạ." },
  },

  // Tỉ lệ đúng (%) của 3 phiên bản theo từng loại tình huống – lấy từ Google Sheets
  VERSIONS: [
    { name: "Phiên bản 1", change: "5 lớp, mỗi lớp vài trăm tấm", normal: 0, other: 0, strange: 0 },
    { name: "Phiên bản 2", change: "Thêm lớp 'Khác'.",                                     normal: 0, other: 0, strange: 0 },
    { name: "Phiên bản 3", change: "Thêm ảnh từ nhiều góc/ánh sáng.",                 normal: 0, other: 0, strange: 0 },
  ],

  // Ô "AI sai khi nào?" – ghi ví dụ thật
  MISTAKES: [
    { what: "Biển cấm rẽ trái", got: "Cấm quay đầu (100%)", why: "Mũi tên rẽ trái cong xuống giống mũi tên quay đầu." },
    { what: "Biển cấm ô tô (không thuộc 5 biển)", got: "Cấm quay đầu (100%)", why: "Cùng vòng đỏ, gạch chéo, hình đen ở giữa; nhóm thiếu ảnh biển tròn khác trong lớp Khác." },
    { what: "Khung trắng, không có biển nào", got: "Cấm rẽ phải (100%)", why: "AI luôn phải chọn 1 trong 6 lớp; lớp Khác thiếu ảnh nền trống." },
  ],

  MEMBERS: [
    { name: "Nguyễn Thế Khang",   id: "", role: "Thu ảnh lớp Cấm rẽ trái · Biển khác · Poster" },
    { name: "Nguyễn Thanh Tùng",  id: "", role: "Thu ảnh lớp Cấm dừng và đỗ xe · Biển khác · Poster" },
    { name: "Phùng Quang Minh",   id: "", role: "Thu ảnh lớp Cấm quay đầu · Biển khác · Poster" },
    { name: "Phan Huỳnh Bảo Trí", id: "", role: "Thu ảnh lớp Cấm đỗ xe · Biển khác · Poster" },
    { name: "Đặng Ngọc Bảo",      id: "", role: "Thu ảnh lớp Cấm rẽ phải · Biển khác · Poster" },
  ],

  AI_USAGE: "Dùng Claude để viết code trang web; dùng Teachable Machine để train model.",
};
