import { SAU, TRUOC } from './canh.js';
import { HAN } from './mo-phong.js';

const n = SAU.khoi.filter((k) => k.loai === 'lai').length;
export const CHU = [
  `Until the algorithm is clear, you build every other part on a guess. It only becomes clear in week ${HAN}, and ${n} of the 4 finished parts don’t fit it.`,
  `You rebuild those ${n} parts to fit the algorithm, which takes ${SAU.lamLai} more weeks. The system is ready in week ${SAU.tong}, ${SAU.tong - HAN} weeks past the deadline.`,
  `Define the algorithm first, and you know what each part has to look like before you build it. The same five jobs are done in week ${TRUOC.tong}, with nothing to redo.`,
];
export const NHAN = {
  ten: 'Animation: why the algorithm comes first', sau: 'The algorithm comes last', truoc: 'The algorithm comes first', tt: 'Algorithm', chuaRo: 'Algorithm still vague',
  phan: { kho: 'Database', api: 'API', gia: 'Prices', so: 'Order log' }, lai: 'redone', lichSau: 'Algorithm last', lichTruoc: 'Algorithm first', tuan: (n) => `week ${n}`, han: (n) => `${n}-week deadline`,
};
