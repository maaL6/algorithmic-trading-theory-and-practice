import { MAY, SO_GUI } from './mo-phong.js';

const n = MAY.length;
export const CHU = [
  `While you’re at your desk, whatever these ${n} products come up with can end up as an order on the exchange. From the outside, they all look like “trading robots.”`,
  `Step away and the difference shows. ${n - SO_GUI} of them stop and wait for you. The other ${SO_GUI} go straight to the exchange, whether you’re there or not.`,
  'So ignore the names and the ads. Ask who decides and who places the order, and you’ll know which products keep trading real money while you’re out.',
];
export const NHAN = {
  ten: 'Animation: which products keep sending orders while you’re out', may: 'Software', ban: 'You', vang: 'away', san: 'Exchange', dem: (a, b) => `${a} of ${b} reached the exchange`,
  nhom: { nn: 'You decide, you place the order', dl: 'You set it up, it places the order', mn: 'It proposes, you approve', mm: 'It decides, it places the order' },
};
