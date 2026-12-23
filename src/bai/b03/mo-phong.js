// Thuật toán giao dịch hợp đồng tương lai, chạy từ 9 giờ. Tới một giây không báo trước, nó bị lặp lệnh:
// mỗi giây mua 3 hợp đồng ở giá cao rồi nửa giây sau bán ở giá thấp. Mọi con số là giả định của bài.
import { normal, rng, shuffled } from '../../core/rng.js';

export const VON = 100e6, HD = 3, DONG_DIEM = 100_000;
export const CHENH = 0.3, PHI = 0.4; // điểm mỗi vòng: chênh giữa giá chờ bán và giá chờ mua, cộng thuế phí
export const MAT_VONG = Math.round((CHENH + PHI) * HD * DONG_DIEM); // 210.000 đồng một vòng
export const TOI_DA = 60; // giây, để mô phỏng không chạy mãi khi không ai bấm
export const COC = 25e6; // tiền cọc một hợp đồng, cùng mức với bài 1: 20% của 1.250 điểm × 100.000 đồng

// Bấm dừng giữa một vòng thì vẫn phải bán nốt 3 hợp đồng, nên vòng đang dở tính là một vòng.
export const vongSau = (giay) => Math.floor(giay) + 1;
// Tiền đã mất sau mỗi vòng. Vốn vơi thì tiền cọc chỉ đủ mua 2 rồi 1 hợp đồng; không đủ cho 1 thì lệnh bị từ chối, máy đứng lại.
const MAT = [0];
for (let n; (n = Math.min(HD, Math.floor((VON - MAT.at(-1)) / COC))) > 0;) MAT.push(MAT.at(-1) + (MAT_VONG / HD) * n);
export const matSau = (giay) => MAT[Math.min(MAT.length - 1, vongSau(giay))];
export const GIAY_HET = MAT.length - 1; // giây máy tự đứng lại vì hết tiền cọc
export const MAT_HET = MAT.at(-1);

const lam = (x) => Math.round(x * 10) / 10;

// Một buổi sáng: hong là giây máy bắt đầu hỏng (10 tới 19), sk là mọi dòng nhật ký theo thời gian.
export function kichBan(luot) {
  const r = rng(luot * 101 + 7), hong = 10 + Math.floor(r() * 10), sk = [];
  const kq = shuffled([0.6, -0.5, 0.9, -0.8, 0.4, -0.3], luot);
  let gia = lam(1250 + r() * 4), t = 1, ca = 0;
  const nhich = () => { gia = lam(gia + (Math.floor(r() * 5) - 2) * 0.1); return gia; };
  while (t < hong) {
    if (ca < 2 && t + 4 < hong) {
      sk.push({ t, viec: 'cho', gia: nhich() });
      const mua = nhich(), giuT = 2 + Math.floor(r() * 2), kt = t + 1 + giuT, ban = lam(mua + kq[ca] + PHI);
      sk.push({ t: t + 1, viec: 'mua', gia: mua });
      for (let k = t + 2; k < kt; k++) sk.push({ t: k, viec: 'giu', gia: lam(mua + ((ban - mua) * (k - t - 1)) / giuT) });
      sk.push({ t: kt, viec: 'ban', gia: ban, tien: Math.round(kq[ca] * HD * DONG_DIEM) });
      gia = ban; t = kt + 1; ca++;
    } else { sk.push({ t, viec: 'cho', gia: nhich() }); t++; }
  }
  for (let k = 0; k < 120; k++) {
    const mua = nhich();
    sk.push({ t: hong + k, viec: 'mua', gia: mua, loi: true }, { t: hong + k + 0.5, viec: 'ban', gia: lam(mua - CHENH), tien: -MAT_VONG, loi: true });
  }
  return { luot, hong, sk };
}

// Nhật ký tới giây t. tay: dừng lúc còn giữ hàng thì thêm dòng bán nốt.
export function nhatKy(kb, t, tay = false) {
  const ds = kb.sk.filter((x) => x.t <= t);
  const cuoi = ds[ds.length - 1];
  const giu = !!cuoi && (cuoi.viec === 'mua' || cuoi.viec === 'giu');
  if (tay && giu) {
    const mua = ds.findLast((x) => x.viec === 'mua');
    const ban = cuoi.loi ? lam(mua.gia - CHENH) : cuoi.gia;
    ds.push({ t, viec: 'not', gia: ban, tien: Math.round((lam(ban - mua.gia) - PHI) * HD * DONG_DIEM), loi: cuoi.loi });
  }
  return { ds, giu: tay ? false : giu, tien: ds.reduce((s, x) => s + (x.tien ?? 0), 0) };
}

// Hai chốt. vong: khóa khi sắp gửi lệnh mua làm vượt quá n lệnh trong 60 giây gần nhất (lệnh đóng vẫn cho đi).
// lo: khóa khi lỗ trong ngày chạm mức này. Bỏ trống là không đặt.
export function khoa(kb, { vong = 0, lo = 0 }) {
  const gio = [];
  let tien = 0;
  for (const x of kb.sk) {
    if (x.viec === 'mua') {
      if (vong && gio.filter((g) => g > x.t - 60).length + 1 > vong) return { t: x.t, vi: 'vong', tien };
      gio.push(x.t);
    } else if (x.viec === 'ban') {
      gio.push(x.t); tien += x.tien;
      if (lo && tien <= -lo * VON) return { t: x.t, vi: 'lo', tien };
    }
  }
  return null;
}
// Phần mất kể từ lúc hỏng, sau khi chốt khóa. Không có chốt nào thì mất tới lúc hết tiền cọc.
// lenhTruoc: số lệnh máy đã gửi lúc còn chạy đúng, chốt đếm lệnh tính cả những lệnh này.
export const lenhTruoc = (kb) => kb.sk.filter((x) => !x.loi && (x.viec === 'mua' || x.viec === 'ban')).length;
export const matKhiKhoa = (kb, k) => (k === null ? MAT_HET : kb.sk.filter((x) => x.loi && x.viec === 'ban' && x.t <= k.t).length * MAT_VONG);

// Ngày giá đứng hình: máy ôm 3 hợp đồng, tưởng giá vẫn cũ, trong khi giá thật rơi 40 điểm.
export const ROI = 40;
export const matDungHinh = (lo) => Math.min(ROI * HD * DONG_DIEM, lo ? lo * VON : Infinity);

// Ngày thường: máy làm từng vòng một, lãi lỗ mỗi vòng quanh 0,01 điểm. Mỗi ngày có 10 phút dồn dập,
// lúc đó nó vào ra nhanh hơn hẳn. Cả ngày khoảng 50 vòng.
const NGAY = 2000;
let ngayThuong = null;
function dung() {
  const r = rng(303), cho = (tb) => -tb * Math.log(1 - r());
  return Array.from({ length: NGAY }, () => {
    const don = r() * 230, lenh = [];
    let t = 0, tien = 0, day = 0, vong = 0;
    for (;;) {
      const nhanh = t >= don && t < don + 10;
      const vao = t + cho(nhanh ? 0.3 : 5), ra = vao + (nhanh ? 0.2 + 0.6 * r() : 0.5 + 1.5 * r());
      if (!nhanh && t < don && vao > don) { t = don; continue; }
      if (ra > 240) break;
      lenh.push(vao, ra); t = ra; vong++;
      tien += (0.01 + 1.05 * normal(r)) * HD * DONG_DIEM;
      day = Math.min(day, tien);
    }
    let dong = 0;
    for (let i = 0, j = 0; i < lenh.length; i++) { while (lenh[j] <= lenh[i] - 1) j++; dong = Math.max(dong, i - j + 1); }
    return { dong, day, vong };
  });
}
export const vongMotNgay = () => { ngayThuong ??= dung(); return ngayThuong.reduce((s, d) => s + d.vong, 0) / NGAY; };
// Số ngày thường bị khóa nhầm trong một năm 250 phiên.
export function khoaNham({ vong = 0, lo = 0 }) {
  ngayThuong ??= dung();
  return (ngayThuong.filter((d) => (vong && d.dong > vong) || (lo && d.day <= -lo * VON)).length / NGAY) * 250;
}
