import { num, pct } from '../../core/format.js';
import { DUA2, KIP, KIP_NHAT, NHAT, NHAT_NHI } from './canh.js';
import { CAN, MA } from './mo-phong.js';

const a = MA[NHAT_NHI], b = MA[KIP_NHAT];
export const CHU = [
  `Four sources race with the same message. Three arrive within ${CAN} milliseconds, but this time ${a} stalls and takes ${num(DUA2[NHAT_NHI] / 1000, 1)} seconds.`,
  `Over the whole day, ${a} comes first most often, on ${pct(NHAT[NHAT_NHI])} of messages. Judging by this table alone, everyone would pick ${a}.`,
  `Now ask how many messages arrive within ${CAN} milliseconds. ${a} manages ${pct(KIP[NHAT_NHI])}, behind ${b} at ${pct(KIP[KIP_NHAT])}. Counting wins doesn’t show how late a source is when it loses.`,
];
export const NHAN = { ten: 'Animation: four data sources racing', motTin: 'One message', nhat: 'Share of wins', kip: (h) => `Share within ${h} milliseconds`, ms: (x) => `${x} milliseconds`, han: (h) => `limit ${h}` };
