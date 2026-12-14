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
    { name: "Phiên bản 1", change: "Ảnh tải từ mạng chưa lọc. AI đoán gần như mọi thứ là 'Biển khác' (nên cột Vật lạ cao nhưng biển thật gần như sai hết).", normal: 6, other: 10, strange: 90 },
    { name: "Phiên bản 2", change: "Lọc bỏ ảnh sai lớp (biển X lẫn vào Cấm đỗ, mũi tên phải lẫn vào Rẽ trái), mỗi lớp 150 ảnh; thêm ảnh nền trống vào lớp Khác.", normal: 80, other: 70, strange: 75 },
    { name: "Phiên bản 3", change: "Thêm ảnh biển báo thật nhóm chụp ngoài đường vào cả 5 lớp.", normal: 84, other: 74, strange: 75 },
  ],

  // Ô "AI sai khi nào?" – ghi ví dụ thật
  MISTAKES: [
    { what: "Biển cấm rẽ phải", got: "Cấm rẽ trái (100%)", why: "Hai biển chỉ khác hướng mũi tên; AI chưa học chắc hướng trái/phải." },
    { what: "Biển cấm vượt (hai xe ô tô, không thuộc 5 biển)", got: "Cấm quay đầu (98%)", why: "Cùng vòng đỏ, hình đen ở giữa; lớp Khác còn ít ảnh biển tròn loại này." },
    { what: "Biển cấm đỗ bị treo ngược", got: "Cấm dừng và đỗ xe (80%)", why: "Lúc train không có ảnh biển bị xoay ngược." },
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
