import { num, signed } from '../../core/format.js';
import { BAO, CHAM, GIA_DAT, THAT, XUYEN } from './canh.js';
import { CHO } from './mo-phong.js';

const dong = (b) => Math.round(Math.abs(b) * CHO.vang.buoc);
export const CHU = [
  `The price touches ${num(GIA_DAT)} VND once and turns back up. By the touch rule, the report says you bought and are now up ${num(CHAM.lai)} VND a share.`,
  `Open the order book and there are ${num(CHAM.o.truoc)} lots waiting ahead of you. While the price is there, only ${num(CHAM.o.taiX)} lots trade. ${num(CHAM.o.truoc - CHAM.o.taiX)} lots are still ahead of you, so you haven’t bought anything.`,
  `On another order, the price falls below ${num(GIA_DAT)}. The whole queue fills, you included, and you’re down ${num(-XUYEN.lai)} VND. Over 1,000 orders, phantom fills average a gain of ${num(dong(BAO.laiMa))} VND and real fills a loss of ${num(dong(THAT.lai))}.`,
];
export const NHAN = {
  ten: 'Animation: does a touch fill your limit order', gia: 'Price after each update, VND', hang: 'Queue at your price, 10 lots a box', ban: 'you', dong: 'the report ignores the queue',
  baoCao: 'Report says', thucTe: 'Reality', mua: 'bought', daMua: (x) => `bought, ${x} VND`, con: (n) => `${n} lots ahead of you`,
};
