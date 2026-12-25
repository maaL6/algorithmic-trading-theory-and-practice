import { demMu, SU_THAT, TONG } from './mo-phong.js';
import { num } from '../../core/format.js';

export const CHU = [
  'The order slip goes in at the counter, and then nothing. After 2 seconds the program reports a timeout. From the outside, that’s all you know.',
  `Open the counter and there are three possibilities. If you just resend, you end up with two orders instead of one ${num(demMu('gui-lai').doi)} times out of ${num(TONG)}. Resending is right only ${num(SU_THAT.chua.lan)} times.`,
  'Ask by request ID first, and every counter tells you where the order is. Resend only when the answer is that there’s no such order, and you have exactly one order every time.',
];
export const NHAN = {
  ten: 'Animation: what to do after a timeout', mua: 'Buy 1', quay: 'Broker', chuongTrinh: 'Your program', im: 'Timeout', cho: (s) => `waiting ${s} s`,
  that: (id, n) => `${{ khop: 'Filled', cho: 'Waiting', chua: 'Never arrived' }[id]}, ${n} times`, lenh: (n) => (n ? `${n} ${n === 1 ? 'order' : 'orders'}` : 'no order yet'), dap: { khop: 'filled', cho: 'waiting', chua: 'not found' },
};
