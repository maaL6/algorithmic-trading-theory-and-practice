import { num, pct } from '../../core/format.js';
import { DAY, DINH, DUOI, GO, MDD, SUT_GIA } from './canh.js';
import { GIA, HINH18, maxDrawdown } from './mo-phong.js';

const m = maxDrawdown(HINH18), sau = m.from + 4; // đỉnh thứ hai của Hình 18
export const CHU = [
  `Giá mua là ${num(GIA[0])}, nhưng lúc lên tới ${num(DINH)} thì ${num(DINH)} đã là tiền của bạn. Rơi xuống ${num(DAY)} là mất ${num(DINH - DAY)} trên ${num(DINH)}, tức là ${pct(SUT_GIA, 2)}. Drawdown luôn chia cho đỉnh.`,
  `Đường chấm là đỉnh cao nhất tính tới lúc đó. Tháng 4 vốn nảy lên nhưng chưa vượt đỉnh cũ, nên vẫn là một drawdown, sâu nhất ${pct(MDD, 2)}. Lần rơi từ ${num(HINH18[sau])} xuống ${num(HINH18[sau + 1])} chỉ mất ${pct(DUOI[sau + 1], 1)}.`,
  `Muốn về lại đỉnh, bạn chỉ còn phần vốn màu trắng để gỡ. Mất ${pct(MDD, 2)} thì phải lãi ${pct(GO[0].lai, 2)}, mất ${pct(GO[1].mat)} thì phải lãi ${pct(GO[1].lai)}, còn mất ${pct(GO[2].mat)} thì phải lãi tới ${pct(GO[2].lai)}.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: đo drawdown từ đỉnh xuống đáy', gia: 'Giá, nghìn đồng', phep: (a, b) => `mất ${a} trên ${b}`,
  von: 'Vốn tám tháng, triệu đồng', duoi: 'Thấp hơn đỉnh', thang: 'tháng', go: 'Vốn còn lại và phần phải gỡ', mat: (x) => `mất ${x}`, lai: (x) => `lãi ${x}`,
};
