import { num } from '../../core/format.js';
import { HAY, KQ, LENH } from './canh.js';
import { HEN, SO_LOC, SO_PHIEN, thuaLien } from './mo-phong.js';

const n = (x) => num(x, 1), con = SO_PHIEN - HEN, lien = thuaLien(LENH.slice(0, HEN));
export const CHU = [
  `Mỗi cột là lãi lỗ một phiên paper trading. Sau ${HEN} phiên, thuật toán đang ${KQ.dau < 0 ? 'lỗ' : 'lãi'} ${n(Math.abs(KQ.dau))} triệu và vừa thua ${lien} lệnh liên tiếp. Lúc này ai cũng muốn sửa luật.`,
  `Thử ${SO_LOC} bộ lọc trên chính ${HEN} phiên đó, mỗi bộ bỏ bớt vài lệnh ngẫu nhiên. Bộ thứ ${HAY + 1} tình cờ bỏ trúng nhiều lệnh thua, nên khoản lỗ ${n(-KQ.dau)} triệu biến thành lãi ${n(KQ.dauLoc)} triệu.`,
  `Chạy tiếp ${con} phiên mới thì bộ lọc hết khéo: có lọc thì lãi ${n(KQ.sauLoc)} triệu, không lọc thì lãi ${n(KQ.sau)} triệu. Nó chỉ làm đẹp những phiên đã thấy, nên muốn sửa luật thì phải đếm lại từ phiên 1.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: thêm bộ lọc giữa chừng', dau: [`${HEN} phiên đầu`, `Dò ${SO_LOC} bộ lọc trên các phiên đã thấy`, `Bộ lọc đó gặp ${con} phiên mới`], chuaChay: 'chưa chạy', tong: 'Lãi lỗ cộng dồn', trieu: (x) => `${x} triệu`, thua: `thua ${lien} lệnh liên tiếp`,
  moiDai: 'Mỗi hàng là một bộ lọc, ô trống là lệnh bị bỏ', daThay: (x) => `${x} phiên đã thấy`, moi: (x) => `${x} phiên mới`, khong: 'không lọc', co: 'có lọc',
};
