import { num, pct } from '../../core/format.js';
import { CAN, DUOC, HOA, LENH, LIEN, MAT, P, thang, TRAM } from './canh.js';
import { BOT, DAU } from './mo-phong.js';

export const CHU = [
  `Take-profit chỉ cách ${BOT.loi} điểm, còn stop-loss cách tới ${BOT.lo} điểm. Giá lên xuống ngẫu nhiên nên chạm mức gần trước ở ${pct(P)} số lệnh, đúng như ${LENH.filter(thang).length} trên ${DAU} lệnh này. Thắng liền ${DAU} lệnh cũng có tới ${pct(LIEN)} khả năng.`,
  `Trừ phí xong, mỗi lệnh thắng chỉ được ${num(DUOC, 2)} điểm. Phải thắng ${CAN} lệnh mới gom được ${num(CAN * DUOC, 1)} điểm, rồi một lệnh thua mất ${num(MAT, 1)} điểm là hết sạch.`,
  `Cộng đủ 100 lệnh: ${TRAM.thang} lệnh thắng không bù nổi ${TRAM.thua} lệnh thua, thiếu ${num(TRAM.phi)} điểm, đúng bằng tiền phí. Với hai mức này, bot phải thắng ${pct(HOA, 1)} số lệnh mới hòa vốn.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: take-profit gần, stop-loss xa', gia: (n) => `Giá trong ${n} lệnh, tính bằng điểm`, thang: (n) => `${n} lệnh thắng`, thua: (n) => `${n} lệnh thua`, tp: 'take-profit', sl: 'stop-loss',
  congDon: 'Lãi cộng dồn sau phí, điểm', lenhThang: (n) => `${n} lệnh thắng`, motThua: '1 lệnh thua', tram: 'Lãi lỗ của 100 lệnh, điểm', lenhThua: (n) => `${n} lệnh thua`, thieu: 'còn thiếu',
};
