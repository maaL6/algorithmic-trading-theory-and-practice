// Còn gì phải học. Xong bài cuối khóa chưa phải là xong khóa học: còn các bài, các trận boss và thuật toán của chính mình ở trang Desk.
import { DUONG } from '../data/lessons.js';

export function conLai({ lessons, desk }) {
  const thieu = DUONG.filter((id) => !lessons[id]?.done), boss = thieu.filter((id) => id.startsWith('boss-')).length;
  const chayDu = desk.toi === 9 || desk.lanTruoc.some((x) => x.hong === 9); // đã từng đi tới bước 9, dù kết quả ra sao
  return { bai: thieu.length - boss, boss, desk: !chayDu, het: !thieu.length && chayDu };
}
