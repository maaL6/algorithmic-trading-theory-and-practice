import { num } from '../../core/format.js';
import { HAO, KHACH2, LAI_CAO, TIEN_BOT } from './canh.js';

const [moi, cu] = KHACH2, sau = (k, n) => num(Math.abs(k.moi * n), Math.abs(k.moi * n) < 10 ? 1 : 0);
export const CHU = [
  `Each square is one trade, sized by the money it makes or loses. In six months by hand, the beginner makes ${moi.tay} trades and loses ${sau(moi, moi.tay)} million VND to costs. The 12-year investor makes ${cu.tay} trades and earns ${sau(cu, cu.tay)} million on average.`,
  `Hand it to a bot and only the number of trades goes up. The beginner now has ${num(moi.bot)} trades, all still red, and loses ${sau(moi, moi.bot)} million. The 12-year investor catches all ${cu.bot} signals and earns ${sau(cu, cu.bot)} million.`,
  `With one VN30 contract, a round trip costs ${num(HAO, 2)} points. With no edge, more trades lose more money. With ${num(LAI_CAO)} points of profit before costs, more trades earn more, up to ${num(TIEN_BOT(LAI_CAO))} million. A bot multiplies whatever the client already has.`,
];
export const NHAN = {
  ten: 'Animation: a bot multiplies what the client already has', khach: { moi: 'Beginner', '12-nam': '12-year investor' }, moiLenh: { moi: `−${num(-moi.moi * 1e6)} a trade`, '12-nam': `+${num(cu.moi)} million a trade` },
  trieu: (x) => `${x} million`, lenh: (n) => `${n} trades`, lai: (x) => `Profit per round trip before costs: ${x} pts`, truc: 'Round trips per session',
};
