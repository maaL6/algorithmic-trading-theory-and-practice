import { num } from '../../core/format.js';
import { HAN_NGAN, LECH } from './canh.js';

export const CHU = [
  'White is the real price, and yellow is the price in the cache. While the network is up, a new price arrives every couple of seconds, so the two lines stay together.',
  `The network drops. The real price falls, but the cache keeps returning the old one without a word. The algorithm still believes it has a price, and it’s off by as much as ${num(LECH.dai, 1)} points.`,
  `With a ${HAN_NGAN}-second TTL, the old price expires right after the network drops. The algorithm knows the price is missing, asks a second source, and is off by only about ${num(LECH.ngan, 1)} points.`,
];
export const NHAN = {
  ten: 'Animation: a stale price in the cache when the network drops', khongTtl: 'No expiry', ttl: (s) => `${s}-second TTL`, lech: (x) => `Off by ${x} points`, dut: 'network down', cache: 'price in the cache', that: 'real price', hetHan: 'expired', nguonHai: 'second source',
};
