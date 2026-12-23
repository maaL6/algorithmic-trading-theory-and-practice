import { rng } from '../../core/rng.js';
import { binomTail } from '../../core/stats.js';

// ----- Phần 1: dòng tin 13 giờ 07 -----
export const VON = 1000;   // triệu đồng cổ phiếu lúc đầu
export const PHI = 0.12;   // % cho một vòng bán rồi mua lại, mỗi chiều một nửa
// Đường giá mô phỏng: đáy −0,9% và hồi hết là theo sách và báo chí, các mốc giữa là giả định.
export const GIA = [[0, 0], [1, -0.3], [2, -0.6], [3, -0.9], [5, -0.6], [7, -0.3], [10, 0]];
export const PHUT = [
  { gio: '13:08', g: -0.3 },
  { gio: '13:09', g: -0.6 },
  { gio: '13:10', g: -0.9 },
  { gio: '13:12', g: -0.6 },
  { gio: '13:17', g: 0 },
];
// Nếu tin là thật: tới lúc nguồn thứ hai xác nhận giá đã rơi 1,5%, cuối cùng rơi 3%. Hai mức này là giả định dạy học.
export const XAC_NHAN = 1.5, THAT = 3;
export const SAU_PHIEU = { ban: 0, nua: 0.5, cho: 1, mua: 1.5 };

// hd: 'g' giữ nguyên, 'd' đổi (đang giữ thì bán hết, đang đứng ngoài thì mua lại đủ 1 phần). Tính bằng triệu đồng, đã trừ phí.
// Phiếu khớp ở phút đầu, ba quyết định sau khớp ở ba phút kế tiếp. Hết chuyện thì đưa số cổ phiếu về lại như ban đầu, nên bán rồi vẫn phải mua lại.
export function chay(phieu, hd = '') {
  let giu = 1, tien = 0, phi = 0;
  const doi = (moi, g) => { tien += (giu - moi) * g; phi += Math.abs(giu - moi) * PHI / 2; giu = moi; };
  doi(SAU_PHIEU[phieu], PHUT[0].g);
  const giuSau = [giu];
  [...hd].forEach((h, i) => { if (h === 'd') doi(giu > 0 ? 0 : 1, PHUT[i + 1].g); giuSau.push(giu); });
  const xong = hd.length === PHUT.length - 2, g = PHUT[hd.length + 1].g;
  if (xong) doi(1, 0);
  return { giu: giuSau.at(-1), lai: (tien + (xong ? 1 : giu) * g - phi) * VON / 100, xong };
}

// Bốn cách trên phiếu, đặt vào hai thế giới: tin giả và tin thật. Triệu đồng.
export function haiTheGioi(phieu) {
  const u = SAU_PHIEU[phieu], ban = (1 - u) * -0.3, phi = Math.abs(1 - u) * PHI;
  return { gia: (ban - phi) * VON / 100, that: ((phieu === 'cho' ? -XAC_NHAN - PHI : ban - u * THAT - phi)) * VON / 100 };
}

// Số tiền mất trung bình mỗi lần có tin, theo xác suất tin thật q (0–1) và mức đã rơi lúc bot khớp e (%).
export const matKhi = (q, e) => ({
  ban: (e + PHI) * VON / 100,
  cho: q * (XAC_NHAN + PHI) * VON / 100,
  giu: q * THAT * VON / 100,
});
export const E_BOT = [0.3, 0.6, 0.9];
export const hoa = (e) => (e + PHI) / (XAC_NHAN + PHI);
// Chấm mức người học chốt: 'som' là chưa đáng bán, 'muon' là đã đáng bán từ hơn 3 điểm trước đó.
export const chamMuc = (q, e) => (q < hoa(e) ? 'som' : q > hoa(e) + 0.03 ? 'muon' : 'dung');

// ----- Phần 2: mô hình đúng 17 trên 20 -----
export const PHIEN = 20, KHOE = 17;
export const SEED = 1; // chọn để quán quân đúng 17 phiên. Tỷ lệ gặp chuyện này ghi ngay trên màn hình.
// N mô hình tung đồng xu. Lấy mô hình đúng nhiều nhất, rồi cho nó đoán tiếp 20 phiên mới.
export function thi(seed, N) {
  const r = rng(seed * 101 + 7), tung = () => Array.from({ length: PHIEN }, () => r() < 0.5), dem = (d) => d.filter(Boolean).length;
  let nhat = -1, day = null;
  for (let i = 0; i < N; i++) { const d = tung(), k = dem(d); if (k > nhat) { nhat = k; day = d; } }
  const sau = tung();
  return { dung: nhat, day, sau, dungSau: dem(sau) };
}
export const SO_MO = [1, 20, 100, 1000, 5000];
export const coIt = (N) => 1 - (1 - binomTail(PHIEN, KHOE, 0.5)) ** N;
export const LAP = { so: 300, dat: 222, sau: 10.1 }; // 300 cuộc thi, mỗi cuộc 1.000 đồng xu
