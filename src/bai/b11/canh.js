// Cảnh bài 11: cùng 48 tuần, thử hết 24 ý tưởng hay tìm hiểu trước rồi thử 8. Backtest như cái sàng thủng: ý tưởng dở vẫn lọt, nên đổ gì vào thì ra nấy.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { shuffled } from '../../core/rng.js';
import { coHoi, hangThat, KIEM, MAY, timHieu, trung, TUAN } from './mo-phong.js';

export const GIAY = [5, 5, 5], CACH = [24, 8], DO = 200; // DO: số ý tưởng đổ vào sàng để đếm cho dễ
// Lịch 48 tuần của một cách: tuần nào tìm hiểu, tuần nào backtest.
export const LICH = CACH.map((n) => Array.from({ length: TUAN }, (_, w) => ({ y: Math.floor(w / (TUAN / n)), thu: w % (TUAN / n) >= TUAN / n - KIEM })));
export const SANG = CACH.map((n) => {
  const tot = Math.round(DO * trung(n)), may = Math.round((DO - tot) * MAY);
  // Rải lẫn các ý tưởng tốt và các ý tưởng gặp may trong đám 200, thứ tự lọt xuống là thứ tự trong đám.
  const loai = Array(DO).fill('truot'), cho = shuffled(Array.from({ length: DO }, (_, i) => i), n);
  cho.slice(0, tot).forEach((i) => { loai[i] = 'that'; }); cho.slice(tot, tot + may).forEach((i) => { loai[i] = 'may'; });
  const thu = [...cho.slice(0, tot).sort((a, b) => a - b), ...cho.slice(tot, tot + may).sort((a, b) => a - b)]; // dưới sàng: tốt thật xếp trước
  return { n, tot, may, dat: tot + may, loai, thu, tuan: timHieu(n), coHoi: coHoi(n), that: hangThat(n) };
});
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, tuan: i ? TUAN : giua(0, TUAN, doan(s, 0.4, 4)), S: SANG[Math.max(0, i - 1)], roi: i ? em(doan(s, 0.9, 2.3)) : 0, truot: i ? doan(s, 0.9, 1.5) : 0, lo: i > 0 && s >= 3.1 };
}
