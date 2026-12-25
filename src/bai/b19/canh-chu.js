import { num, pct } from '../../core/format.js';
import { DOT, SO_DOT, VAO } from './canh.js';

const [som, baocao, congbo] = DOT;
export const CHU = [
  `Giá Biển đã tăng dần từ trước khi quỹ mua, vì ai cũng đoán được quỹ sắp mua gì. Vào lúc còn 25 phiên thì giá còn tăng ${num(VAO[0].con, 1)}%, sau báo cáo chỉ còn ${num(VAO[1].con, 1)}%, sau công bố còn ${num(VAO[2].con, 1)}%.`,
  `Mua sớm thì ${SO_DOT} đợt sai mã ${som.sai} đợt. Nhưng lúc đó giá chưa chạy, nên sai cũng chỉ mất tiền phí, còn đúng thì lãi ${pct(som.dung, 1)}. Tính trung bình là lãi ${pct(som.tb, 1)} mỗi đợt.`,
  `Chờ báo cáo thì chỉ sai ${baocao.sai} đợt, nhưng đúng mã cũng lãi ít hơn và sai thì mất ${num(-baocao.lo * 100, 1)}%. Chờ công bố thì không sai đợt nào mà chỉ còn lãi ${pct(congbo.tb, 1)}. Chắc hơn thì phải mua đắt hơn.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: mua trước quỹ sớm hay muộn', gia: 'Giá Biển tăng so với lúc đầu, %', quy: 'quỹ mua', phien: 'Còn mấy phiên tới lúc quỹ mua',
  tb: (x) => `trung bình ${x}`, dung: (x) => `đúng mã ${x}`, sai: (x) => `sai mã ${x}`,
  cach: { som: 'Mua sớm', baocao: 'Chờ báo cáo', congbo: 'Chờ công bố' },
};
