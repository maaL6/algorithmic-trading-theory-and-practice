import { num, pct } from '../../core/format.js';
import { GIA, kqXao, LAN, MA } from './canh.js';
import { DEM, LECH, PHIEN, SO_XAO } from './mo-phong.js';

const p = (x) => pct(x, 1);
export const CHU = [
  `${GIA.length} mã này hoàn toàn ngẫu nhiên, phiên nào cũng rút số mới. Vậy mà sau ${PHIEN} phiên, ${DEM.up} mã đã tăng hơn ${pct(LECH)} và ${DEM.down} mã giảm hơn ${pct(LECH)}. Giá đi xa chưa chứng tỏ có pattern.`,
  `Đây là giá thật của ${MA} và luật “hôm nay giá tăng thì mua, giữ sang phiên sau”, lãi ${p(LAN[0].lai)}. Xáo các phiên như xáo bài thì pattern không còn, vậy mà luật vẫn lãi ${p(LAN[1].lai)} rồi ${p(LAN[2].lai)}.`,
  `Xáo ${num(SO_XAO)} lần thì ${kqXao().hon} lần cho kết quả bằng hoặc cao hơn giá thật. Thống kê thường đòi dưới ${SO_XAO * 0.05} lần, nên khoản lãi ${p(LAN[0].lai)} này chưa phân biệt được với may rủi.`,
];
export const NHAN = {
  ten: 'Cảnh minh hoạ: xáo thứ tự phiên để thử một luật', tram: (n, k) => `${n} mã ngẫu nhiên, phiên ${k}`, tang: (n) => `${n} mã tăng`, giam: (n) => `${n} mã giảm`,
  that: `Giá thật của ${MA}`, lan: (n) => `Xáo lần ${n}`, luat: (x) => `luật lãi ${x}`, giu: 'Thanh sáng là phiên luật đang giữ cổ phiếu',
  daXao: (n) => `Đã xáo ${n} lần`, hon: (n) => `${n} lần`, bangHoacHon: 'bằng hoặc hơn', giaThat: (x) => `giá thật ${x}`,
};
