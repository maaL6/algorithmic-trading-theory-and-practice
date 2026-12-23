// Một thuật toán mỗi phiên mua bán đúng một vòng hợp đồng VN30. Mọi thứ tính bằng điểm, rồi mới đổi ra phần trăm.
import { normal, rng } from '../../core/rng.js';

export const PHIEN = 250, DIEM = 1400, DONG = 100_000, KY_QUY = 0.2; // ký quỹ 20% là ví dụ ở tr. 41
export const HOP_DONG = DIEM * DONG, COC = HOP_DONG * KY_QUY;       // 140 triệu và 28 triệu đồng
export const PHI_TY_LE = 0.0012, TRUOT = 0.7;                        // tr. 111 và tr. 112
export const PHI = PHI_TY_LE * DIEM * KY_QUY;                        // 0,336 điểm
export const LAI_NAM = 0.25, LAI_VONG = (LAI_NAM * DIEM * KY_QUY) / PHIEN; // 0,28 điểm mỗi vòng
export const SO_BO = 300;
export const MOI_BAC = 30, BAC = 0.1;                                // giả định: mỗi bậc 0,1 điểm có 30 hợp đồng đang chờ
export const TRE = 2, TAN = 5;                                       // giả định: lệnh tới trễ 2 giây; lợi thế còn e^(-t/5)
export const RUNG = 1.1;                                             // giả định: mỗi phút giá rung cỡ 1,1 điểm
const GIU = 6;                                                       // giữ lệnh 6 phút
// Lãi ảo thấp nhất và cao nhất của hai lỗi trên 200 năm ngẫu nhiên khác, bai.test.js tính lại.
export const NHIEU_NAM = { nhin: [1.38, 1.66], khop: [0.31, 0.63] };

// Một vòng nhìn từ phía người vào lệnh: lai là khi khớp ở giá mở cửa của nến kế tiếp,
// day là phần lời thêm nếu được mua đúng đáy nến tín hiệu và bán đúng đỉnh nến thoát.
function motVong(r) {
  let lai = LAI_VONG;
  for (let k = 0; k < GIU - 1; k++) lai += RUNG * normal(r);
  // Đáy của một phút khi đã biết giá đầu và giá cuối: công thức chuẩn của chuyển động Brown.
  const cuoiToiDay = (c) => c - (c - Math.sqrt(c * c - 2 * RUNG * RUNG * Math.log(1 - r()))) / 2;
  const cVao = RUNG * normal(r), vao = cuoiToiDay(cVao);
  const cRa = RUNG * normal(r), ra = cuoiToiDay(-cRa);
  return { lai: lai + cRa, day: vao + ra };
}
const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length;
let nho = null;
export function duLieu(hat = 32) {
  if (nho?.hat === hat) return nho;
  const bo = Array.from({ length: SO_BO }, (_, k) => { const r = rng(hat * 1009 + k * 31); const v = Array.from({ length: PHIEN }, () => motVong(r)); return { lai: v.map((x) => x.lai), day: v.map((x) => x.day) }; });
  // Bộ ghi trước khi chạy là bộ số 0, dời cho lãi trước chi phí đúng 25% một năm như ví dụ của sách.
  const d = LAI_VONG - tb(bo[0].lai);
  bo[0].lai = bo[0].lai.map((x) => x + d);
  const m = bo.map((b) => tb(b.lai)), nhat = m.indexOf(Math.max(...m));
  nho = { hat, truoc: bo[0], nhat: bo[nhat] };
  return nho;
}

// Mua q hợp đồng bằng lệnh thị trường: giá trung bình xấu hơn giá tốt nhất bao nhiêu điểm.
export function quetSo(q) {
  let con = q, s = 0;
  for (let b = 0; con > 0; b++) { const lay = Math.min(con, MOI_BAC); s += lay * b * BAC; con -= lay; }
  return s / q;
}
export const treMat = () => LAI_VONG * (1 - Math.exp(-TRE / TAN));

// Các khoản của một vòng, tính bằng điểm. c.nhin, c.khop: còn lỗi hay không. c.phi, c.truot, c.thanh, c.toc: đã tính vào chưa.
export function motVongTB(c) {
  const d = duLieu(), b = c.khop ? d.nhat : d.truoc;
  const k = [{ id: 'goc', v: LAI_VONG }];
  if (c.khop) k.push({ id: 'khop', v: tb(d.nhat.lai) - LAI_VONG });
  if (c.nhin) k.push({ id: 'nhin', v: tb(b.day) });
  if (c.phi) k.push({ id: 'phi', v: -PHI });
  if (c.truot) k.push({ id: 'truot', v: -TRUOT });
  if (c.thanh) k.push({ id: 'thanh', v: -2 * quetSo(c.q) });
  if (c.toc) k.push({ id: 'toc', v: -treMat() });
  return { khoan: k, con: k.reduce((s, x) => s + x.v, 0) };
}
// Tài khoản theo % vốn ban đầu, cộng đơn giản, hết tiền thì dừng. mau: vốn bỏ ra cho mỗi hợp đồng.
export function taiKhoan(c, mau = COC) {
  const d = duLieu(), b = c.khop ? d.nhat : d.truoc, out = [100];
  const tru = (c.phi ? PHI : 0) + (c.truot ? TRUOT : 0) + (c.thanh ? 2 * quetSo(c.q) : 0) + (c.toc ? treMat() : 0);
  for (let t = 0; t < PHIEN; t++) {
    const x = b.lai[t] + (c.nhin ? b.day[t] : 0) - tru, v = out[t];
    out.push(v <= 0 ? 0 : Math.max(0, v + ((x * DONG) / mau) * 100));
  }
  return out;
}
export const namTheo = (diem, mau = COC) => (diem * PHIEN * DONG) / mau;

// Báo cáo thứ hai của trợ lý: đã trừ phí và trượt giá, còn bốn lỗi kia để nguyên.
export const BAO_CAO_2 = { phi: true, truot: true, nhin: true, khop: true, thanh: false, toc: false, q: 100 };
export const LOI = ['khop', 'thanh', 'nhin', 'toc'];
export const suaLoi = (c, id) => ({ ...c, [id]: id === 'thanh' || id === 'toc' });
export const LAI_AO = Object.fromEntries(LOI.map((id) => [id, 0]));
for (const id of LOI) LAI_AO[id] = namTheo(motVongTB(BAO_CAO_2).con - motVongTB(suaLoi(BAO_CAO_2, id)).con);
