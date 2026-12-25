import { num } from '../../core/format.js';
import { BTC, CHAM, DU, HAI, SO_LUOT, soLo } from './canh.js';
import { rong } from './mo-phong.js';

export const CHU = [
  `Cùng một cổ phiếu, bạn mua ở New York và bán ở London cùng một lúc. Chênh ${num(HAI.ho * 100, 1)}%, trừ phí còn lãi ${num(DU * 100, 1)}%. Cuối ngày cổ phiếu và tiền được chuyển về chỗ cũ, nên mai làm tiếp được.`,
  `Bitcoin ở Hàn Quốc đắt hơn tới ${num(BTC.ho * 100)}%. Bạn mua ở Mỹ, chuyển sang và bán được, trên giấy lãi ${num(rong(BTC) * 100, 1)}%. Nhưng tiền bị giữ lại ở đó, nên desk hết tiền ngay sau lượt đầu.`,
  `Quay lại cơ hội ${num(HAI.ho * 100, 1)}%, nhưng lệnh bán đi sau lệnh mua. Trong lúc chờ, giá vẫn chạy. Chậm ${CHAM[0] / 60} phút thì ${soLo(CHAM[0])} trong ${SO_LUOT} lượt bị lỗ, chậm 1 giờ thì tới ${soLo(CHAM[1])} lượt.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: hai nơi hai giá, tiền có quay về được không', chenh: (x) => `Chênh ${x}%`, hai: ['New York', 'London'], btc: ['Mỹ', 'Hàn Quốc'], hang: { hai: 'CP', btc: 'BTC' }, tien: 'tiền', mua: 'mua', ban: 'bán',
  sauPhi: 'Sau phí', trenGiay: 'Trên giấy', tienDau: 'Tiền của desk', ve: 'đã về', ket: 'bị kẹt', sau: (x) => `Lệnh bán đi sau ${x}`, giay: (x) => `${x} giây`, phut: (x) => `${x} phút`, truc: 'lãi mỗi lượt', lo: (x) => `${x} lượt lỗ`, tren: (x) => `trong ${x} lượt`,
};
