import { num, pct } from '../../core/format.js';
import { BAO, khopTu, lai } from './canh.js';
import { DOI, HO_SO, NGUONG_KHOP, TUAN } from './mo-phong.js';

const trieu = (x) => `${num(Math.abs(x), 1)} triệu`;
export const CHU = [
  `Mỗi ô là một tín hiệu, ô trắng là lệnh khớp được. ${DOI - 1} tuần đầu fill rate là ${pct(khopTu(0, DOI - 1))}, không thấp hơn mức ${pct(HO_SO.khop)} của backtest, và tài khoản lãi ${trieu(lai(DOI - 1))}.`,
  `Từ tuần ${DOI}, thị trường khác đi. Hai tuần ${BAO - 1} và ${BAO} gộp lại chỉ khớp ${pct(khopTu(BAO - 2, BAO))}, dưới ngưỡng ${pct(NGUONG_KHOP)} nên cảnh báo bật lên. Lúc đó tài khoản vẫn lãi ${trieu(lai(BAO))}.`,
  `Tới tuần ${TUAN}, lãi lỗ mới xuống tới −${trieu(lai(TUAN))}. Tuần nào cũng có khoảng ${HO_SO.tinHieu} tín hiệu để đếm nên fill rate cho thấy sớm. Còn lãi lỗ tùy vài lệnh thắng thua, phải cộng nhiều tuần mới rõ.`,
];
export const NHAN = { ten: 'Cảnh minh hoạ: fill rate đổi trước, lãi lỗ báo muộn', khop: 'Fill rate hai tuần gần nhất', chuGiai: 'mỗi ô là một tín hiệu, ô trắng đã khớp', bao: 'cảnh báo', lai: 'Lãi lỗ cộng dồn, triệu đồng', tuan: 'tuần' };
