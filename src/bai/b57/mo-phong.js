// Bảng thô lúc 11:00, tỷ đồng. Chín mã bịa ra, số mô phỏng: ngày này chọn cho dễ thấy hai con số trái dấu.
// ro: 'trong' là trong rổ VN30, 'ngoai' là ngoài rổ, 'roi' là vừa rời rổ. Chữ hiện ra nằm ở index.jsx và index.en.jsx.
export const MA = [
  { id: 'a', ten: 'A', ro: 'trong', mua: 210, ban: 290 },
  { id: 'h', ten: 'H', ro: 'ngoai', mua: 420, ban: 30 },
  { id: 'c', ten: 'C', ro: 'trong', mua: 60, ban: 175 },
  { id: 'b', ten: 'B', ro: 'trong', mua: 150, ban: 95 },
  { id: 'g', ten: 'G', ro: 'roi', mua: 165, ban: 35 },
  { id: 'd', ten: 'D', ro: 'trong', mua: 120, ban: 130 },
  { id: 'f', ten: 'F', ro: 'trong', mua: 40, ban: 110 },
  { id: 'k', ten: 'K', ro: 'ngoai', mua: 25, ban: 45 },
  { id: 'e', ten: 'E', ro: 'trong', mua: 85, ban: 45 },
];
export const ID_MA = MA.map((m) => m.id);
export const DUNG = MA.filter((m) => m.ro === 'trong').map((m) => m.id);
const ma = Object.fromEntries(MA.map((m) => [m.id, m]));
export const rong = (id) => ma[id].mua - ma[id].ban;
export const cong = (ds) => ds.reduce((s, id) => s + rong(id), 0);

export const NGUONG = 100; // tỷ đồng
export const lenh = (x) => (x > NGUONG ? 'mua' : x < -NGUONG ? 'ban' : 'ngoai');

const cung = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
// Con số vừa đưa cho máy sai ở đâu: lỗi nặng nhất trước.
export function loi(ds) {
  if (cung(ds, DUNG)) return 'dung';
  if (ds.includes('h')) return 'h';
  if (ds.includes('g')) return 'g';
  if (ds.includes('k')) return 'k';
  return 'thieu';
}
export const thieu = (ds) => DUNG.filter((id) => !ds.includes(id)).map((id) => ma[id].ten);

// Số hợp đồng khối ngoại giữ ngày 9/9/2022, tr. 228. Tháng hết hạn suy từ quy ước bốn kỳ hạn.
export const KY_HAN = [
  { id: 'm1', ten: 'VN30F1M', han: '9/2022', giu: 8465 },
  { id: 'm2', ten: 'VN30F2M', han: '10/2022', giu: 5494 },
  { id: 'q1', ten: 'VN30F1Q', han: '12/2022', giu: 447 },
  { id: 'q2', ten: 'VN30F2Q', han: '3/2023', giu: 106 },
];
export const ID_KH = KY_HAN.map((k) => k.id);
export const congKH = (ds) => KY_HAN.filter((k) => ds.includes(k.id)).reduce((s, k) => s + k.giu, 0);
export const TONG_KH = congKH(ID_KH);

// Nếu tiền ròng trong rổ và ngoài rổ đi độc lập nhau, độ lớn theo tỷ lệ (1 − s) và s,
// thì con số cả sàn trái dấu với con số trong rổ ở phần buổi sáng này.
export const traiDau = (s) => Math.atan(s / (1 - s)) / Math.PI;
export const PHAN = [0.2, 0.4, 0.6];
export const HAT = 9, SO_BUOI = 20; // seed chọn cho 20 buổi gần tỷ lệ về lâu dài
export function buoiSang(rand, normal, s, n = SO_BUOI) {
  return Array.from({ length: n }, () => { const trong = (1 - s) * normal(rand), ngoai = s * normal(rand); return trong * (trong + ngoai) < 0; });
}
