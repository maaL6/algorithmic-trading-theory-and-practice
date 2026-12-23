// Trading profile của bốn thuật toán chờ duyệt. Đơn vị: triệu đồng trên 100 triệu vốn.
import { normal, rng, shuffled } from '../../core/rng.js';
import { normCdf } from '../../core/stats.js';
import { TEN } from './chu.js';

// Hình 14, tr. 135 (bản tiếng Anh tr. 128): đọc bằng cách dò nét vẽ trên ảnh trang, mỗi điểm sai khoảng 0,1, có điểm tới 0,3 khi dò lại bằng cách khác.
// Sách tiếng Việt không ghi đơn vị của trục đứng, sách tiếng Anh ghi “Return Percentage”. Bài coi 1 là 1% vốn, tức 1 triệu trên 100 triệu.
const H14_TRONG = [0, 0.3, 0.4, 0.7, 1.0, 1.0, 1.1, 0.8, 1.6, 1.7, 1.8, 2.1, 2.1, 2.6, 3.0, 2.5, 2.6, 3.0, 3.2, 3.7, 4.2, 4.7, 5.6, 5.5, 5.9, 6.0, 5.6, 6.0, 5.8, 5.7, 5.7, 5.7, 6.4, 6.9, 7.7, 8.4, 8.2, 8.1, 7.4, 7.4, 8.0, 7.8, 7.3, 7.5, 8.0, 9.0, 9.6, 9.5, 9.4, 10.0, 10.4, 10.2, 10.5, 11.0, 11.4, 11.5, 11.2, 11.4, 11.5, 11.9];
const H14_NGOAI = [0, -2.4, -2.3, -3.9, -2.6, 0.9, 1.6, 2.4, 3.0, 2.4, 1.3, 1.5, 0.6, 0.6, -0.6, -0.2, -2.0, 0, 0.8, 1.3, 1.7, 1.3, 1.3, -2.8, -4.0, -5.9, -4.8, -2.4, -2.0, -1.8, 1.0, 1.8, 1.0, 1.5, -0.7, 1.6, 0.8, 2.7, 4.1, 7.3, 7.2, 6.9, 10.2, 9.5, 11.7, 13.0, 12.2, 10.1, 8.6, 9.7, 8.9, 9.9, 8.0, 7.0, 6.3, 9.6, 10.0, 7.9, 9.4, 11.8];

const tron = (x) => Math.round(x * 10) / 10;
export const NGAY = 60, SD = 0.6;
// Một giai đoạn: nhãn trạng thái (1 xu hướng, 0 đi ngang) và lãi từng ngày. doan: [{ n, xu, mu: [đi ngang, xu hướng] }]
export function giaiDoan(seed, doan) {
  const r = rng(seed), nhan = [], lai = [];
  doan.forEach(({ n, xu, mu }, k) => {
    for (const g of shuffled(Array.from({ length: n }, (_, i) => (i < xu ? 1 : 0)), seed + 31 * k)) { nhan.push(g); lai.push(tron(mu[g] + SD * normal(r))); }
  });
  return { nhan, lai, duong: duongCua(lai) };
}
export const duongCua = (lai) => { let s = 0; return [0, ...lai.map((x) => (s = tron(s + x)))]; };
export const sutCua = (duong) => { let dinh = duong[0], m = 0; for (const x of duong) { dinh = Math.max(dinh, x); m = Math.max(m, dinh - x); } return tron(m); };
export const hieu = (duong) => duong.slice(1).map((x, i) => tron(x - duong[i]));
export const daoDong = (lai) => { const m = lai.reduce((a, b) => a + b, 0) / lai.length; return Math.sqrt(lai.reduce((s, x) => s + (x - m) ** 2, 0) / lai.length); };
export const tangNhan = (g) => [1, 0].map((k) => { const x = g.lai.filter((_, i) => g.nhan[i] === k); return { ngay: x.length, tb: x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0 }; });

const tuDuong = (duong) => ({ duong, lai: hieu(duong), nhan: null });
const deu = (n, xu, mu) => [{ n, xu, mu }];

const XU = [-0.1, 0.35];
// Seed của trong mẫu, ngoài mẫu, 60 phiên trên giấy. Hai số đầu do người soạn chọn cho hồ sơ rõ nét;
// số thứ ba lấy ván đứng giữa khi gieo lại 1.000 lần, để không kể ván quá may hay quá rủi.
const SEED = { h2: [3, 1148, 5088], h3: [38, 76, 5017], h4: [82, 47, 5157] };
export const LUAT = {
  h2: { trong: deu(60, 39, XU), ngoai: deu(60, 22, XU), toi: deu(60, 34, XU) },
  h3: { trong: deu(60, 34, [0.18, 0.18]), ngoai: deu(60, 32, [0, 0]), toi: deu(60, 32, [0, 0]) },
  h4: { trong: deu(60, 32, [0.2, 0.2]), ngoai: [{ n: 40, xu: 21, mu: [0.36, 0.36] }, { n: 20, xu: 11, mu: [-0.12, -0.12] }], toi: deu(60, 32, [-0.12, -0.12]) },
};
export const SO_THU = 20;
export const haiMuoi = (seed) => Array.from({ length: SO_THU }, (_, k) => giaiDoan(seed * 1000 + k, LUAT.h3.ngoai));
export const totNhat = (ds) => ds.reduce((m, x) => (x.duong.at(-1) > m.duong.at(-1) ? x : m));

const mot = (h) => ({ trong: giaiDoan(SEED[h][0], LUAT[h].trong), ngoai: h === 'h3' ? totNhat(haiMuoi(SEED.h3[1])) : giaiDoan(SEED[h][1], LUAT[h].ngoai), toi: giaiDoan(SEED[h][2], LUAT[h].toi) });
export const SEED_THU = SEED.h3[1];
export const HO_SO = [
  { id: 'h1', ten: TEN.h1, trong: tuDuong(H14_TRONG), ngoai: tuDuong(H14_NGOAI), toi: null, dung: 'chan', khoa: ['sut', 'dao', 've'] },
  { id: 'h2', ten: TEN.h2, ...mot('h2'), dung: 'qua', khoa: ['kieu'], loToi: 24, loXau: 199 },
  { id: 'h3', ten: TEN.h3, ...mot('h3'), dung: 'chan', khoa: ['ket'], loToi: 481 },
  { id: 'h4', ten: TEN.h4, ...mot('h4'), dung: 'chan', khoa: ['sut', 've'], loToi: 936 },
];
export const cuoi = (g) => g.duong.at(-1);
export const tySut = (h) => sutCua(h.ngoai.duong) / sutCua(h.trong.duong);
export const BOI = [1, 1.5, 3];
// Mỗi ngưỡng ở BOI chặn bao nhiêu trong 1.000 cặp hồ sơ gieo lại, đếm bằng demChan. Bốn hồ sơ trên bàn là bốn hồ sơ chọn sẵn,
// không được để người học tưởng ngưỡng 1,5 lần lúc nào cũng tách được thuật toán tốt với thuật toán hỏng.
export const CHAN_LAI = { h2: [771, 526, 131], h4: [799, 605, 201] };
// Đếm ở `loToi`: gieo lại 60 phiên trên giấy 1.000 lần, bao nhiêu lần kết thúc dưới 0.
export const demLo = (id) => { let n = 0; for (let c = 1; c <= 1000; c++) n += cuoi(giaiDoan(5000 + c, LUAT[id].toi)) < 0; return n; };

// Hồ sơ 2 với 60 phiên tới vẫn ít xu hướng như đoạn ngoài mẫu.
export const demLoXau = () => { let n = 0; for (let c = 1; c <= 1000; c++) n += cuoi(giaiDoan(5000 + c, LUAT.h2.ngoai)) < 0; return n; };
// Một cặp hồ sơ là một ván. Gieo lại 1.000 cặp cùng kiểu với hồ sơ 2 và hồ sơ 4 thì mỗi ngưỡng ở BOI chặn bao nhiêu cặp?
export const demChan = (id) => {
  const n = BOI.map(() => 0);
  for (let c = 1; c <= 1000; c++) {
    const t = tySut({ trong: giaiDoan(20000 + c, LUAT[id].trong), ngoai: giaiDoan(60000 + c, LUAT[id].ngoai) });
    BOI.forEach((b, i) => { n[i] += t > b; });
  }
  return n;
};

// Thuật toán vô giá trị có Sharpe thật bằng 0. Đo trên `nam` năm thì Sharpe đo được lệch quanh 0 chừng 1/√nam.
export const pMot = (nam) => 1 - normCdf(Math.sqrt(nam));
export const pKet = (k, nam) => 1 - (1 - pMot(nam)) ** k;
