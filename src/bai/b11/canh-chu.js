import { pct } from '../../core/format.js';
import { CACH, DO, SANG } from './canh.js';
import { KIEM, MAY, TUAN } from './mo-phong.js';

const [a, b] = SANG;
export const CHU = [
  `Cùng ${TUAN} tuần, mỗi lần backtest mất ${KIEM} tuần. Thử hết ${CACH[0]} ý tưởng thì không còn tuần nào để tìm hiểu. Tìm hiểu mỗi ý tưởng ${b.tuan} tuần trước thì chỉ thử được ${CACH[1]}.`,
  `Cứ ${DO} ý tưởng chưa tìm hiểu thì có ${a.tot} ý tưởng tốt. Backtest để lọt ${pct(MAY)} số ý tưởng dở nhờ may, nên ${a.dat} ý tưởng đạt mà chỉ ${a.tot} là tốt thật. Nhìn kết quả backtest thì không phân biệt được.`,
  `Tìm hiểu trước ${b.tuan} tuần thì ${DO} ý tưởng có ${b.tot} ý tưởng tốt. Vẫn cách backtest đó mà ${pct(b.that)} số ý tưởng đạt là tốt thật. Tính cả năm, thử ${b.n} ý tưởng có ${pct(b.coHoi)} cơ hội tìm được ít nhất một ý tưởng tốt, còn thử ${a.n} chỉ có ${pct(a.coHoi)}.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: tìm hiểu trước hay thử hết', lich: (n) => `${n} tuần của bạn`, tuan: (x) => `tuần ${x}`, xong: (n) => `Thử xong ${n} ý tưởng`, tim: (n) => (n ? `tìm hiểu ${n} tuần` : 'không tìm hiểu'), timHieu: 'tìm hiểu', backtest: 'backtest',
  doVao: (n, w) => (w ? `${n} ý tưởng, tìm hiểu trước ${w} tuần` : `${n} ý tưởng, không tìm hiểu trước`), dat: (n) => `${n} đạt`, phan: (x) => `${x} tốt thật`, that: (a, b) => `${a} tốt thật (trắng), ${b} nhờ may (xám)`,
};
