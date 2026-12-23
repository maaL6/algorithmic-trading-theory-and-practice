// Bảng 16 phút của một hợp đồng VN30, dựng tay để có đủ sáu loại lỗi hay gặp. Giá mô phỏng.
import { normal, rng } from '../../core/rng.js';
import { mean } from '../../core/stats.js';
import { CHU_LOI, CHU_LUAT } from './chu.js';

export const THAM_CHIEU = 1200, TRAN = 1284, SAN = 1116; // ±7%
export const LUOT = 6;       // số lần đối chiếu với nguồn thứ hai
export const PHI = 1;        // điểm, cho mỗi lần vào rồi ra
export const LECH_VAO = 6;   // giá lệch trung bình ba dòng trước quá 6 điểm thì vào lệnh

// Nguồn thứ hai: đủ 16 phút, đúng hết. Phút 0 là 9:00.
export const NGUON_HAI = [
  [1201.5, 820], [1202.3, 760], [1203.0, 905], [1201.9, 772], [1201.2, 690], [1200.4, 640], [1200.9, 710], [1202.1, 735],
  [1202.9, 655], [1202.6, 702], [1188.6, 4300], [1186.8, 3900], [1184.1, 3650], [1181.5, 3700], [1179.8, 3580], [1180.2, 2100],
];
const UTC = 7 - 7 * 60; // 09:07 ghi nhầm thành 02:07
// Bảng nhận được. that: phút thật của dòng đó.
export const BANG = [
  { id: 0, phut: UTC, gia: 1202.1, kl: 735, that: 7 },
  { id: 1, phut: 0, gia: 1201.5, kl: 820, that: 0 }, { id: 2, phut: 1, gia: 1202.3, kl: 760, that: 1 },
  { id: 3, phut: 2, gia: 1203.0, kl: 905, that: 2 }, { id: 4, phut: 2, gia: 1203.0, kl: 905, that: 2 },
  { id: 5, phut: 4, gia: 1201.2, kl: 690, that: 4 }, { id: 6, phut: 5, gia: 1130.4, kl: 640, that: 5 },
  { id: 7, phut: 6, gia: 1200.9, kl: 710, that: 6 }, { id: 8, phut: 8, gia: 1292.0, kl: 655, that: 8 },
  { id: 9, phut: 9, gia: 1202.6, kl: 702, that: 9 }, { id: 10, phut: 10, gia: 1188.6, kl: 4300, that: 10 },
  { id: 11, phut: 11, gia: 1186.8, kl: 3900, that: 11 }, { id: 12, phut: 12, gia: 1186.8, kl: 3650, that: 12 },
  { id: 13, phut: 13, gia: 1186.8, kl: 3700, that: 13 }, { id: 14, phut: 14, gia: 1186.8, kl: 3580, that: 14 },
  { id: 15, phut: 15, gia: 1180.2, kl: 2100, that: 15 },
];
export const SO_DONG = BANG.length;
export const gio = (p) => { const t = 540 + p; return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
export const TRUNG = [3, 4], BANG_GIA = [12, 13, 14], CU_GIAM = [10, 11];

// Nguồn thứ hai nói gì về một dòng: 'khop', 'mot-dong' (dòng trùng), 'gio' (sai giờ), 'gia' (sai giá).
export function noiHai(id) {
  const d = BANG[id];
  if (d.phut < 0) return 'gio';
  if (TRUNG.includes(id)) return 'mot-dong';
  return NGUON_HAI[d.that][0] === d.gia ? 'khop' : 'gia';
}

// Bảng sau khi xử lý. xu: { id: 'xoa' | 'sua' }, them: các phút xin thêm.
export function bangSau(xu = {}, them = []) {
  const dong = BANG.filter((d) => xu[d.id] !== 'xoa').map((d) => (xu[d.id] === 'sua' ? { ...d, phut: d.that, gia: NGUON_HAI[d.that][0], kl: NGUON_HAI[d.that][1], sua: true } : d));
  for (const p of them) dong.push({ id: 100 + p, phut: p, gia: NGUON_HAI[p][0], kl: NGUON_HAI[p][1], that: p, moi: true });
  return dong.sort((a, b) => a.phut - b.phut || a.id - b.id);
}

// Mean reversion: giá thấp hơn trung bình ba dòng trước quá 6 điểm thì mua, cao hơn quá 6 thì bán, đóng ở dòng kế.
// Momentum làm ngược lại từng lệnh một.
export function chay(gia, kieu) {
  let tong = 0, lenh = 0;
  for (let i = 3; i < gia.length - 1; i++) {
    const m = (gia[i - 1] + gia[i - 2] + gia[i - 3]) / 3;
    const huong = (gia[i] < m - LECH_VAO ? 1 : gia[i] > m + LECH_VAO ? -1 : 0) * (kieu === 'quan-tinh' ? -1 : 1);
    if (!huong) continue;
    tong += huong * (gia[i + 1] - gia[i]) - PHI; lenh++;
  }
  return { tong, lenh };
}
export const haiKetQua = (dong) => { const g = dong.map((d) => d.gia); return { dong: g.length, hoiQuy: chay(g, 'hoi-quy').tong, quanTinh: chay(g, 'quan-tinh').tong, lenh: chay(g, 'hoi-quy').lenh }; };

const trungVi = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return (s[Math.floor((n - 1) / 2)] + s[Math.ceil((n - 1) / 2)]) / 2; };
export const doLech = (a, bot = 0) => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - bot)); };
const luat = (k, la) => ({ ten: CHU_LUAT[k][0], y: CHU_LUAT[k][1], la });
export const LUAT_MAY = {
  bien: luat('bien', (g) => g.map((x) => x > TRAN || x < SAN)),
  sd: luat('sd', (g) => { const m = mean(g), s = doLech(g); return g.map((x) => Math.abs(x - m) > 3 * s); }),
  tv: luat('tv', (g) => { const m = trungVi(g); return g.map((x) => Math.abs(x - m) > 10); }),
};
const GIA_THO = BANG.map((d) => d.gia);
export const mayTo = (luat) => { const la = LUAT_MAY[luat].la(GIA_THO); return BANG.filter((_, i) => la[i]).map((d) => d.id); };
export const mayLoc = (luat) => { const x = mayTo(luat); return BANG.filter((d) => !x.includes(d.id)); };
export const BANG_DUNG = NGUON_HAI.map(([gia, kl], phut) => ({ phut, gia, kl }));

export const LOI = ['gio', 'trung', 'thieu', 'go', 'tran', 'bang'].map((id) => ({ id, ten: CHU_LOI[id][0], y: CHU_LOI[id][1] }));

export const matPhut7 = (xu = {}, them = []) => xu[0] === 'xoa' && !them.includes(7);
// Chấm bảng: lỗi nào còn sót, dòng thật nào bị xóa oan.
export function cham(xu = {}, them = []) {
  const con = (id) => xu[id] === undefined, xoa = (id) => xu[id] === 'xoa';
  const sot = [];
  // Dòng 02:07 có giá đúng, chỉ sai giờ. Xóa nó thì bảng thiếu phút 09:07, trừ khi đã lấy lại phút đó từ nguồn hai.
  if (con(0) || matPhut7(xu, them)) sot.push('gio');
  if (!TRUNG.some(xoa)) sot.push('trung');
  if (!them.includes(3)) sot.push('thieu');
  if (con(6)) sot.push('go');
  if (con(8)) sot.push('tran');
  if (BANG_GIA.some(con)) sot.push('bang');
  // Xóa một dòng thật rồi xin lại đúng phút ấy từ nguồn hai thì không mất gì.
  const oan = BANG.filter((d) => xoa(d.id) && !them.includes(d.that) && ![0, 6, 8, ...BANG_GIA].includes(d.id) && !(TRUNG.includes(d.id) && !TRUNG.every(xoa)) && d.id !== 4).map((d) => d.id);
  return { sot, oan, n: Math.min(6, sot.length + oan.length) };
}

// Bảng ngẫu nhiên: 16 phút, một cú giật thật, rồi cấy đủ sáu lỗi vào chỗ ngẫu nhiên.
export function bangNgauNhien(seed, N = 16) {
  const r = rng(seed), sach = [1200 + 2 * normal(r)], giat = 5 + Math.floor(r() * (N - 9)), phia = r() < 0.5 ? -1 : 1;
  for (let i = 1; i < N; i++) sach.push(sach[i - 1] + normal(r) + (i === giat ? phia * (9 + 5 * r()) : 0));
  const cho = Array.from({ length: N }, (_, i) => i).filter((i) => i > 0 && i < N - 1 && i !== giat);
  const lay = () => cho.splice(Math.floor(r() * cho.length), 1)[0];
  const [go, tran, trung, thieu, utc] = [lay(), lay(), lay(), lay(), lay()];
  const dau = () => (r() < 0.5 ? -1 : 1);
  const t = sach.map((gia, i) => ({ i, gia }));
  t[go].gia += dau() * (50 + 30 * r());
  t[tran].gia += dau() * (88 + 10 * r());
  const ket = Math.floor(r() * (N - 4));
  for (let k = 1; k <= 3; k++) if (ket + k !== go && ket + k !== tran) t[ket + k].gia = t[ket].gia;
  const ban = t.filter((d) => d.i !== thieu && d.i !== utc), o = ban.findIndex((d) => d.i === trung);
  ban.splice(o, 0, ban[o]);
  return { sach, ban: [t[utc], ...ban].map((d) => d.gia) };
}
export function demNhieuBang(n) {
  const d = { banHoiQuyHon: 0, sachHoiQuyHon: 0, banLaiTren20: 0, sachLaiTren20: 0 };
  for (let s = 1; s <= n; s++) {
    const { sach, ban } = bangNgauNhien(s);
    const b = chay(ban, 'hoi-quy').tong, k = chay(sach, 'hoi-quy').tong;
    if (b > chay(ban, 'quan-tinh').tong) d.banHoiQuyHon++;
    if (k > chay(sach, 'quan-tinh').tong) d.sachHoiQuyHon++;
    if (b > 20) d.banLaiTren20++;
    if (k > 20) d.sachLaiTren20++;
  }
  return d;
}
export const SO_BANG = 1000;
