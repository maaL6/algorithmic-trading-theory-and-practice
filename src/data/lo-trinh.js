// Lộ trình học theo “Sơ đồ bài đọc” ở đầu sách, ghép với tiến độ thật của người học.
// Ở đây chỉ có phần tính, không có giao diện, nên kiểm được bằng node.
import { BAI } from './bai.js';
import { baiCua, CHUONG, DUONG } from './lessons.js';
import { questionById } from './questions.js';
import { dueCards } from '../core/srs.js';
import { trangThaiTran } from '../core/tran.js';

// Bài đứng ngay trước trên sơ đồ của sách. Bài không có ở đây thì đứng đầu một nhánh, học lúc nào trong chương cũng được.
export const TRUOC = {
  2: 1, 3: 1, 4: 1, 5: 4, 6: 4, 8: 7, 10: 9, 11: 9, 12: 11, 24: 11, 25: 11, ...Object.fromEntries(Array.from({ length: 11 }, (_, i) => [13 + i, 12])),
  28: 27, 29: 28, 30: 29, 32: 31, 33: 31, 35: 34, 36: 35, 38: 37, 39: 38, 41: 40, 42: 41, 44: 43, 45: 43, 47: 46, 48: 47,
  55: 54, 56: 55, 58: 57, 59: 58, 61: 60, 62: 61, 63: 62, 64: 63,
};
// Ba chương nhánh, và chương chính mà sách cho rẽ ra.
export const NHANH = { X: 'I', XII: 'II', XI: 'III' };
export const laNhanh = (c) => c.so in NHANH;

// Các bài của một chương, xếp thành cây: [{ id, con: [...] }].
export function cayCua(c) {
  const nut = Object.fromEntries(baiCua(c).map((id) => [id, { id, con: [] }]));
  return Object.values(nut).filter((x) => { const cha = nut[TRUOC[x.id]]; cha?.con.push(x); return !cha; });
}

// Số câu đang đến hạn ôn của từng bài hoặc trận boss.
export function canOn(cards, today) {
  const n = {};
  for (const id of dueCards(cards, today)) { const b = questionById[id]?.lesson; if (b !== undefined) n[b] = (n[b] ?? 0) + 1; }
  return n;
}

// Một bài đang ở đâu. kieu: 'xong', 'on' (đã xong nhưng có câu cần ôn), 'dang' (đang học dở) hoặc 'chua'. phan: đang ở phần thứ mấy trong bốn phần.
export function trangThaiBai(id, l = {}, on = 0) {
  if (!l.done) return l.stage > 0 ? { kieu: 'dang', phan: Math.min(l.stage, 3) + 1 } : { kieu: 'chua' };
  const cau = BAI[id].cauHoi, du = cau.length > 0 && cau.every((q) => l.answers?.[q.id]);
  return { kieu: on > 0 ? 'on' : 'xong', on, ...(du ? { dung: cau.filter((q) => l.answers[q.id].ok).length, tong: cau.length } : {}) };
}

// Mục nên học tiếp: mục đang dở trước, rồi tới mục kế tiếp theo thứ tự học, sau cùng là trận boss đã thua. Giống cách planFor xếp việc.
export function keTiep(lessons) {
  const chua = DUONG.filter((id) => !lessons[id]?.done), thua = (id) => id.startsWith('boss-') && trangThaiTran(lessons[id]) === 'thua';
  const moi = chua.filter((id) => !thua(id));
  return moi.find((id) => lessons[id]?.stage > 0) ?? moi[0] ?? chua[0] ?? null;
}

export function tienDoChuong(c, lessons) {
  const ds = baiCua(c), xong = ds.filter((id) => lessons[id]?.done).length, tran = trangThaiTran(lessons[c.boss]);
  // Vòng tiến độ tính cả trận boss, nên học hết bài mà chưa thắng boss thì vòng vẫn chưa kín.
  return { xong, tong: ds.length, tran, phan: (xong + (tran === 'thang' ? 1 : 0)) / (ds.length + 1), het: xong === ds.length && tran === 'thang' };
}

export function tienDoChung(lessons) {
  const con = DUONG.filter((id) => !lessons[id]?.done), boss = con.filter((id) => id.startsWith('boss-')).length;
  return { bai: 64 - (con.length - boss), tran: CHUONG.length - boss, conPhut: con.reduce((s, id) => s + BAI[id].phut, 0) };
}
