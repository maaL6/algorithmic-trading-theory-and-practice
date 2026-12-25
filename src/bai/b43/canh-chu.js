import { num, pct } from '../../core/format.js';
import { BC, LC, LD, NGUOI, NHU, SHARPE } from './canh.js';
import { HO_SO } from './mo-phong.js';

const { B, C, D } = HO_SO;
export const CHU = [
  `Chỉ nhìn mức lãi thì A và B như nhau, còn C đứng đầu. Trải thêm theo độ dao động thì bốn hồ sơ tách hẳn ra. Tia càng dốc thì Sharpe càng cao: B được ${num(SHARPE.B, 2)}, C chỉ ${num(SHARPE.C, 2)}, A còn ${num(SHARPE.A, 2)}.`,
  `Cho B vay để vào lệnh lớn hơn. Leverage ${num(LD)} lần thì B thành đúng D, lãi ${pct(D.lai)}. Tới ${num(LC, 2)} lần thì B cũng lãi ${pct(C.lai)} như C, mà độ dao động chỉ ${pct(BC.sd)} so với ${pct(C.sd)}.`,
  `Cho ${num(NGUOI)} người tung đồng xu để vào lệnh. ${NHU.C} người thắng từ ${C.thang}/${C.lenh} lệnh trở lên như C, nên C có thể chỉ gặp may. Chỉ ${NHU.B} người thắng được từ ${B.thang}/${B.lenh} lệnh như B.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: lãi, rủi ro và may mắn của bốn hồ sơ', lai: 'Return mỗi năm', dao: 'Độ dao động mỗi năm', haiHoSo: 'A và B', doc: 'số cạnh tên là Sharpe', vay: (x) => `leverage ${x} lần`, bLai: (a, b) => `B lãi ${a}, dao động ${b}`,
  nguoi: (n) => `${n} người`, nhu: (a, b, k) => `thắng từ ${a}/${b} lệnh trở lên, như hồ sơ ${k}`, motO: 'Mỗi ô là một người tung đồng xu',
};
