// Phần mềm chỉ biết tín hiệu của nó, tài khoản chỉ biết lệnh đã khớp. Mỗi lệnh hụt là một chỗ hai bên lệch nhau.
// Một phiên: 20 lượt, mỗi lượt một lệnh mua rồi một lệnh bán, mỗi lệnh 1 hợp đồng, khớp với xác suất p, độc lập.
import { rng } from '../../core/rng.js';
import { TEN_KHOI } from './chu.js';

export const LUOT = 20, SO_PHIEN = 100, P = 0.9, DIEM = 100_000, HAT = 1200;

// cach 'tin': gửi xong là coi như khớp. cach 'doc': đọc tài khoản trước mỗi lệnh, chỉ gửi phần còn thiếu,
// cuối phiên đọc lại và gửi tiếp tới khi tài khoản về 0.
export function chayPhien(i, p = P, cach = 'tin') {
  const r = rng(HAT + i), sau = [];
  let that = 0, hutMua = 0, hutBan = 0, gui = 0, lechMax = 0;
  for (let k = 0; k < LUOT; k++) {
    for (const dich of [1, 0]) { // dich: số hợp đồng thuật toán muốn giữ sau lệnh này
      const u = r(); // rút đủ số ngẫu nhiên dù có gửi hay không, để đổi cách làm không làm đổi thị trường
      const can = cach === 'doc' ? dich - that : dich === 1 ? 1 : -1;
      if (can) {
        gui++;
        if (u < p) that += can; else if (can > 0) hutMua++; else hutBan++;
      }
      lechMax = Math.max(lechMax, Math.abs(that - dich));
    }
    sau.push(that);
  }
  if (cach === 'doc') { while (that !== 0) { gui++; if (r() < p) that = 0; else hutBan++; } sau[LUOT - 1] = 0; }
  return { sau, cuoi: that, hutMua, hutBan, gui, lechMax };
}

export function namPhien(p, cach, n = SO_PHIEN) {
  const cuoi = Array.from({ length: n }, (_, i) => chayPhien(i, p, cach).cuoi);
  const dem = {};
  for (const c of cuoi) dem[c] = (dem[c] ?? 0) + 1;
  return { dem, lech: cuoi.filter((c) => c !== 0).length, qua: cuoi.reduce((s, c) => s + Math.abs(c), 0), tong: cuoi.reduce((s, c) => s + c, 0), max: Math.max(...cuoi.map(Math.abs)) };
}

// Xác suất đúng để một phiên kết thúc lệch: 1 − tổng (xác suất khớp k lệnh mua)².
export function xacSuatLech(p, n = LUOT) {
  let c = 1, s = 0;
  for (let k = 0; k <= n; k++) { if (k) c = (c * (n - k + 1)) / k; s += (c * p ** k * (1 - p) ** (n - k)) ** 2; }
  return 1 - s;
}

// Bốn module của hệ thống. Số tuần là giả định của bài, cho một người thạo Python chưa từng nối API.
export const HAN = 6, DOI_CHIEU = 1;
const TUAN_PY = { gia: 1, thu: 3, tin: 1, lenh: 2 }; // dùng phần mềm có sẵn thì coi như 0 tuần
export const KHOI = Object.entries(TUAN_PY).map(([id, tuan]) => ({ id, tuan, ...TEN_KHOI[id] }));
export const BAN_DAU = 'ssss'; // bốn chữ: s là phần mềm có sẵn, p là Python
export function ghep(ma) {
  const o = Object.fromEntries(KHOI.map((k, i) => [k.id, ma[i]]));
  const haiBan = o.thu !== o.tin;
  const tuan = KHOI.reduce((s, k, i) => s + (ma[i] === 'p' ? k.tuan : 0), 0) + (haiBan ? DOI_CHIEU : 0);
  const cach = o.lenh === 'p' ? 'doc' : 'tin';
  return { tuan, haiBan, cach, kip: tuan <= HAN, khop: cach === 'doc', dat: tuan <= HAN && cach === 'doc' };
}
export const MOI_BAN = Array.from({ length: 16 }, (_, i) => i.toString(2).padStart(4, '0').replace(/0/g, 's').replace(/1/g, 'p'));
