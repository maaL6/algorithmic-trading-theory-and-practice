import { num, pct, signedPct } from '../../core/format.js';
import { AN_GIAN, TANG } from './canh.js';
import { LAI_AO, PHIEN } from './mo-phong.js';

export const CHU = [
  `Báo cáo thứ hai của trợ lý đã trừ đủ phí và slippage mà sau ${num(PHIEN)} phiên vẫn lãi ${pct(TANG[0].nam)}. Đường đẹp như vậy thì phải hỏi lãi đến từ đâu.`,
  `Hết phút mới có tín hiệu, vậy mà code lại mua ở đáy của chính phút đó. Lúc thoát cũng vậy, bán đúng đỉnh. Mỗi round trip lời thêm ${num(AN_GIAN, 2)} điểm không có thật, cộng cả năm là ${pct(LAI_AO.nhin)} tiền margin.`,
  `Chỉ bỏ lỗi đó là lãi ${pct(TANG[0].nam)} đã thành lỗ ${pct(-TANG[1].nam)}. Bỏ nốt ba lỗi còn lại thì lỗ ${pct(-TANG[4].nam)}. Mỗi lỗi chỉ sai một chút, nhưng round trip nào cũng sai nên cộng dồn thành rất lớn.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: bóc từng lỗi khỏi một backtest đẹp', taiKhoan: 'Tài khoản, bắt đầu từ 100', daTru: ['đã trừ thuế và phí', 'đã trừ slippage'],
  motVong: 'Một round trip trong báo cáo', phutVao: 'phút tín hiệu', phutRa: 'phút thoát', muaDay: 'mua ở đây', banDinh: 'bán ở đây', diem: (x) => `${x} điểm`,
  moiVong: 'Lời ảo mỗi round trip', anGian: `${num(AN_GIAN, 2)} điểm`, caNam: 'Cả năm, theo margin', laiAo: signedPct(LAI_AO.nhin),
  loi: { nhin: 'Mua ở đáy, bán ở đỉnh', khop: 'Chọn bộ tham số đẹp nhất', thanh: 'Bỏ qua order book', toc: 'Coi như lệnh tới ngay' },
};
