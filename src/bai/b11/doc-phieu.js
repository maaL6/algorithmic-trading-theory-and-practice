// Phần 3 của bài: máy đọc bản mô tả giả thuyết, bắt chữ không đo được và đòi con số.
// Luật đọc chữ phụ thuộc ngôn ngữ nên bản tiếng Anh có bộ luật riêng ở doc-phieu.en.js. Hai file xuất ra cùng các tên.
export const TEN_HIEU = { mot: 'Hôm nay tăng hơn 1%', hai: 'Hôm nay tăng hơn 2%', dinh: 'Đóng cửa cao hơn cả 20 phiên trước', lien: 'Tăng ba phiên liền' };

const MO_HO = ['tốt', 'mạnh', 'yếu', 'sớm', 'muộn', 'đẹp', 'xấu', 'ổn', 'nhiều', 'lớn', 'nhỏ', 'cao', 'thấp', 'nhanh', 'chậm', 'lâu', 'rẻ', 'đắt', 'khá', 'hay', 'hấp dẫn', 'hợp lý', 'như ý', 'thuận lợi', 'một chút', 'phù hợp', 'đầy đủ', 'bất thường'];
const O_KHONG_DOI_SO = ['tốt', 'mạnh', 'ổn', 'đẹp', 'xấu', 'hấp dẫn', 'hợp lý', 'như ý', 'thuận lợi', 'phù hợp'];
const chuan = (s) => ` ${s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}%.,<>≥≤]+/gu, ' ').replace(/[.,](?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim()} `;
// Có chữ đứng trước hoặc sau làm rõ nghĩa thì không còn mơ hồ: “cao hơn”, “thấp nhất”, “mức cao của 20 phiên”.
const RO = /^ (hơn|nhất|bằng)( |$)|^( nhất)?( của| trong)?( \d+| hai| ba| bốn| năm| mười) (phiên|ngày|tuần|tháng|năm|phút|giờ|nến) /;
// “Hay” thường là “hoặc” (lãi 6% hay lỗ 3%) hoặc “thường” (người mới hay bán vội). Chỉ bắt khi nó là lời khen.
const khen = (t, i) => i + 5 >= t.length || / (rất|này|khá|quá|thật|cũng|cực)$/.test(t.slice(0, i));
export function chuMoHo(s, ds = MO_HO) {
  const t = chuan(s);
  return ds.filter((w) => { let i = -1; while ((i = t.indexOf(` ${w} `, i + 1)) >= 0) if (w === 'hay' ? khen(t, i) : !RO.test(t.slice(i + w.length + 1))) return true; return false; });
}
const SO = '\\d[\\d.,]*%?', CHU_SO = `(${SO}|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)`, KY = '(phiên|ngày|tuần|tháng|quý|năm|phút|giờ|nến|cây nến|lệnh|lần)';
const re = (x, c) => new RegExp(x, c);
// Tên như VN30F1M có chữ số nhưng không phải một ngưỡng. Bỏ đi trước khi đếm số.
const boMa = (t) => t.replace(/ vn\s?30\w*| vn100\w*| f1m/g, ' mã');
const soLuong = (t) => (t.match(/\d+([.,]\d+)*/g) ?? []).length;
const SO_SANH = /( (hơn|nhất|vượt|quá|trên|dưới|đạt|chạm|bằng|cắt) )|[<>≥≤]/;
const NGUONG = re(` (tăng|giảm|lệch|cách|lãi|lời|lỗ|sụt|mất|thua|âm|từ|còn) (\\S+ ){0,3}?${SO} `); // “tăng 1%”, “lỗ 10% vốn”
const CHUOI = re(` ${CHU_SO} ${KY} (liền|liên tiếp|liên tục|tăng|giảm|lỗ|thua) `); // “ba phiên liền”
const MOC = / (hơn|vượt|dưới|trên|bằng|cắt) (\S+ ){0,4}?(phiên trước|hôm qua|hôm trước|ngày trước|tuần trước|giá mở cửa) /; // “cao hơn phiên trước”
const doDuoc = (t) => (soLuong(t) > 0 && SO_SANH.test(t)) || NGUONG.test(t) || CHUOI.test(t) || MOC.test(t);
// Phần “mua 1 hợp đồng”, “mỗi mã 10% vốn” là cỡ lệnh, không được tính là điều kiện vào.
const boCo = (t) => t.replace(re(` (mua|bán|long|short|mỗi mã|mỗi lần|mỗi lệnh|vào|dùng|bằng) (\\S+ ){0,2}?${CHU_SO} (hợp đồng|cổ phiếu|vốn|triệu) `, 'g'), ' $1 ');
const PHAN_TRAM = re(` (tăng|giảm) ((hơn|quá|trên|dưới|ít nhất|từ) )?\\d[\\d.,]*% `);
const LUC = / (phiên|hôm|ngày|phút|giờ|tuần|tháng|năm|mở cửa|đóng cửa|trung bình|tham chiếu|s?ma\d*|đỉnh|đáy) /;
const THOI_GIAN = re(` (sau|giữ|đủ|quá) (tối đa |đúng )?${CHU_SO} ${KY} | (lúc|trước) \\d| cuối (phiên|ngày|tuần) `);
const HOI = { tốt: 'Bao nhiêu thì gọi là tốt?', mạnh: 'Mạnh là mấy phần trăm?', nhiều: 'Nhiều là bao nhiêu?', ổn: 'Lỗ bao nhiêu thì gọi là không ổn?', 'như ý': 'Con số nào thì gọi là như ý?', 'đầy đủ': 'Đầy đủ là gồm những cột nào, trong mấy năm?', hay: 'Bạn nói rõ ai chịu thiệt và vì sao.' };

// Lý do không phải lúc nào cũng đi với chữ “vì”: “họ sợ mất thêm”, “nhà đầu tư hoảng loạn bán tháo”.
const LY_DO = / (vì|do|tại|nên|phải|bị|để|sợ|hoảng|vội|chậm|thiếu|buộc|tham|tưởng|nhầm|chưa|không kịp) /;

export const O_PHIEU = [
  { id: 'duLieu', ten: 'Dữ liệu bạn đang có', goc: 'Dữ liệu thị trường đầy đủ', mau: 'Giá đóng cửa và khối lượng mỗi phiên của 100 cổ phiếu, 5 năm',
    doi: (t) => [!/ (giá|khối lượng|báo cáo|lợi nhuận|doanh thu|volume|order book|sổ\slệnh|tick|ohlcv) /.test(t) && 'Bạn chưa nói có những số liệu gì: giá, khối lượng, hay báo cáo tài chính?',
      !re(` ${CHU_SO} (năm|tháng|tuần|phiên|ngày) | (từ|kể từ) (\\S+ ){0,3}?(19|20)\\d\\d `).test(t) && 'Bạn chưa nói dữ liệu dài bao lâu, ví dụ “3 năm”.'] },
  { id: 'vao', ten: 'Khi nào vào lệnh, vào bao nhiêu', goc: 'Thị trường tốt thì mua VN30F', mau: 'Khối lượng vượt 3 lần trung bình 20 phiên và giá tăng trên 2% so với phiên trước thì mua, mỗi mã 10% vốn',
    doi: (t) => { const dk = boCo(t); return [!doDuoc(dk) ? 'Cần một điều kiện đo được, ví dụ “đóng cửa tăng hơn 1% so với phiên trước”.' : PHAN_TRAM.test(dk) && !LUC.test(dk) && 'Tăng giảm so với lúc nào: so với giá mở cửa, hay so với phiên trước?',
      !/ (mua|bán|long|short) /.test(t) && 'Bạn chưa nói mua hay bán.', !/ (hợp đồng|cổ phiếu|vốn|triệu) /.test(t) && 'Bạn chưa nói mỗi lần vào bao nhiêu: mấy hợp đồng, hay bao nhiêu phần vốn?']; } },
  { id: 'ra', ten: 'Khi nào thoát, cả lúc lãi lẫn lúc lỗ', goc: 'Lời nhiều thì bán, thấy không ổn thì thoát', mau: 'Bán khi lãi 6%, khi lỗ 3%, hoặc sau 10 phiên',
    doi: (t) => [!THOI_GIAN.test(t) && soLuong(t) < (/ (đều|cùng|mỗi bên|cả hai) /.test(t) ? 1 : 2) && 'Cần một con số cho lúc lãi và một con số cho lúc lỗ, hoặc một thời điểm thoát, ví dụ “sau 5 phiên”.'] },
  { id: 'aiTra', ten: 'Ai chịu thiệt để bạn có lãi, và vì sao', goc: 'Vì chiến lược này hay', mau: 'Người bán vội để chốt lời khi tin vừa ra, vì họ chưa kịp đọc hết tin', nhe: true,
    doi: (t) => [!/ (người|những ai|nhỏ lẻ|bên bán|bên mua|quỹ|nhà đầu tư|khối ngoại|công ty|tổ chức|tự doanh|đội lái|họ) /.test(t) && 'Bạn chưa nói ai đang ở phía bên kia.', !LY_DO.test(t) && 'Máy chưa thấy lý do họ chịu thiệt. Nếu bạn đã nêu rồi thì viết lại câu có chữ “vì” để máy nhận ra.', t.trim().split(' ').length < 7 && 'Bạn viết dài hơn một chút, cho đủ cả người và lý do.'] },
  { id: 'boNeu', ten: 'Tôi sẽ bỏ ý tưởng này nếu', goc: 'Kết quả không như ý', mau: 'Sau 300 lệnh, trừ phí rồi mà mỗi lệnh lãi trung bình dưới 0,3%',
    doi: (t) => [!doDuoc(t) && !(soLuong(t) > 0 && / (vẫn|còn|đang) (chưa )?(lỗ|âm|lãi) | hết lãi /.test(t)) && 'Cần một ngưỡng bằng số, ví dụ “lỗ quá 10% vốn”.'] },
];
// “Tin tốt”, “tin xấu” trong ô “Ai chịu thiệt” là chuyện có thật chứ không phải lời khen chê.
const boTin = (s) => chuan(s).replace(/ tin (tốt|xấu)(?= )/g, ' tin');
// Luật của từng ô. soi() là thứ người học thấy: thêm chuyện ô trống và chép nguyên câu mẫu.
export function soiLuat(id, chu) {
  const o = O_PHIEU.find((x) => x.id === id);
  const ra = (o.nhe ? chuMoHo(boTin(chu), [...O_KHONG_DOI_SO, 'hay']) : chuMoHo(chu)).map((w) => `“${w}” không đo được. ${HOI[w] ?? 'Bạn thay bằng một con số.'}`);
  return [...ra, ...o.doi(boMa(chuan(chu))).filter(Boolean)];
}
export function soi(id, chu) {
  if (!chu.trim()) return ['Ô này còn trống.'];
  if (chuan(chu) === chuan(O_PHIEU.find((x) => x.id === id).mau)) return ['Đây là câu mẫu của một ý tưởng khác. Bạn hãy viết cho ý tưởng đang có ở đây.'];
  return soiLuat(id, chu);
}
