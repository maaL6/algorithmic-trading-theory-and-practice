// Cảnh bài 23: xếp băng khớp lệnh thành hàng. Hàng dài đúng bằng nhịp của người gom thì lệnh của họ dựng thành một cột.
// Bước 3 chờ thêm một giờ: cột thật còn đó, cột tình cờ thì mất.
import { buocCua, doan, em, giua } from '../../core/nhip.js';
import { bang, BANG1, BANG2, daiDong, GIO, gioCua, quet, trongDai } from './mo-phong.js';

export const GIAY = [5, 5, 5.5];
export const P0 = 55, P1 = BANG1.ke.nhip, CO1 = BANG1.ke.co;
const het1 = bang(BANG1.seed, BANG1.ke, 2 * GIO), het2 = bang(BANG2.seed, null, 2 * GIO);
export const LENH = het1.filter((x) => x.t < GIO), GOM = LENH.filter((x) => x.kl === CO1);
export const DAI1 = daiDong(gioCua(LENH, CO1), P1), DAI2 = quet(het2.filter((x) => x.t < GIO));
const haiGio = (ds, co, P, tu) => [0, GIO].map((g) => { const l = ds.filter((x) => x.kl === co && x.t >= g && x.t < g + GIO).map((x) => ({ ...x, t: x.t - g })); return { l, dem: l.filter((x) => trongDai(x.t + g, P, tu)).length }; });
export const HAI = [
  { id: 'that', P: P1, co: CO1, tu: DAI1.tu, gio: haiGio(het1, CO1, P1, DAI1.tu) },
  { id: 'nham', P: DAI2.nhip, co: DAI2.co, tu: DAI2.tu, gio: haiGio(het2, DAI2.co, DAI2.nhip, DAI2.tu) },
];
export function khung(t) {
  const [i, s] = buocCua(GIAY, t);
  return { i, toi: i ? GIO : GIO * doan(s, 0.3, 2.6), khac: i ? 0 : 1 - doan(s, 3, 3.8), P: i === 1 ? giua(P0, P1, em(doan(s, 0.5, 3.2))) : i ? P1 : P0, lo: i === 1 ? doan(s, 3.5, 4) : 0, sau: i === 2 ? GIO * doan(s, 0.9, 3.8) : 0 };
}
