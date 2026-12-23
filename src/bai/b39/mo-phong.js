// Tài khoản nhỏ: cùng một dãy tín hiệu, ghi vào sổ giấy và gửi lệnh thật. Đơn vị là điểm chỉ số trên một hợp đồng.
// Mỗi tín hiệu có lãi gộp g ~ chuẩn(0,95; 2,5) nếu vào đúng giá lúc có tín hiệu. Cuối phiên cả hai cột cùng đóng ở giá ATC,
// nên mọi khác biệt nằm ở lúc vào lệnh. Các hệ số dưới đây là giả định của bài, màn hình nói rõ điều đó.
import { rng, normal } from '../../core/rng.js';

export const SO = 40, GOP = 0.95, LECH = 2.5, GIA_DINH = 0.15, PHUT = 240;
export const GIAY = GOP - GIA_DINH; // sổ giấy trừ sẵn 0,15 điểm hao mỗi lệnh, còn lãi trung bình 0,8
export const NHO = 1, LON = 100, HE_SO = 100_000;
const CHAY = 1, NUA_KHOANG = 0.1;   // tín hiệu quán tính: giá đi tiếp tối đa 1 điểm theo hướng tín hiệu; nửa khoảng mua bán 0,1 điểm

export const truotKyVong = (tre) => CHAY * (1 - Math.exp(-tre / 5)) + NUA_KHOANG;
export const themVon = (q) => 0.1 * Math.max(0, (q - 20) / 20); // lệnh to ăn sâu hơn vào sổ lệnh
export const xacSuatKhop = (g, q = 1) => Math.min(0.98, Math.max(0.05, 0.69 - 0.05 * g)) * (q > 20 ? 0.5 : 1);

// Một đợt SO phiên, mỗi phiên một tín hiệu. may: { tre, loai: 'tt' | 'gh', canh }.
// canh: có bộ canh tự khởi động lại thì mỗi lần sập mất 2 phút, không có thì chừng một giờ mới có người thấy.
export function chayDot(may, seed, q = NHO) {
  const r = rng(seed), lenh = [];
  let tat = 0;
  for (let i = 0; i < SO; i++) {
    // Rút đủ số ngẫu nhiên theo cùng thứ tự, để đổi cài đặt máy không làm đổi thị trường.
    const g = GOP + LECH * normal(r), z = normal(r), k = r(), sap = r() < 0.12, luc = r() * PHUT, bat = r() * (PHUT - 60), dai = 40 + 40 * r(), zt = normal(r);
    const mat = sap ? (may.canh ? 2 : dai) : 0;
    tat += mat;
    const giay = g - GIA_DINH, tre = may.tre * (1 + 0.12 * zt);
    if (sap && luc >= bat && luc < bat + mat) { lenh.push({ giay, that: null, vi: 'sap' }); continue; }
    if (may.loai === 'gh') { lenh.push(k < xacSuatKhop(g, q) ? { giay, that: g, tre } : { giay, that: null, vi: 'khong-khop' }); continue; }
    lenh.push({ giay, that: g - truotKyVong(may.tre) - 0.094 * Math.sqrt(may.tre) * z - themVon(q), tre });
  }
  return { lenh, song: 1 - tat / (SO * PHUT) };
}
const tb = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);
export function doDot({ lenh, song }) {
  const khop = lenh.filter((x) => x.that !== null);
  return {
    so: khop.length, song,
    giay: tb(lenh.map((x) => x.giay)),         // sổ giấy cùng kỳ, đủ mọi tín hiệu
    that: tb(khop.map((x) => x.that)),         // trung bình trên lệnh khớp được, con số hay được khoe
    moiTin: tb(lenh.map((x) => x.that ?? 0)),  // trung bình trên mỗi tín hiệu, tín hiệu lỡ tính là 0
    hao: tb(khop.map((x) => x.giay - x.that)), // giá khớp xấu hơn sổ giấy bao nhiêu
    tre: tb(khop.map((x) => x.tre)), khop: khop.length / lenh.length,
  };
}

// Đợt 1 là đợt trong lời mở đầu: hạt giống chọn để gặp quãng thuận, thật lãi 0,9 điểm mỗi lệnh dù máy chậm 4 giây.
export const MAY_DAU = { tre: 4, loai: 'tt', canh: false };
const hat = (i) => (i === 0 ? 2037 : 8000 + i);
export const dotCua = (ds, i) => { const x = chayDot(i ? ds[i - 1] : MAY_DAU, hat(i)); return { ...x, ...doDot(x), may: i ? ds[i - 1] : MAY_DAU, i }; };
export const giayKhop = (d) => d.that + d.hao; // sổ giấy của đúng những lệnh đã khớp

// Bốn dòng của phiếu đo. Trễ, giá khớp, thời gian sống là ngưỡng của sách (tr. 148); tỷ lệ khớp 90% là ngưỡng của bài.
export const NGUONG = { tre: 2, hao: 0.3, khop: 0.9, song: 0.99, so: 30 };
export const cham = (d) => ({ tre: d.tre < NGUONG.tre, hao: d.so >= NGUONG.so && d.hao <= NGUONG.hao, khop: d.khop >= NGUONG.khop, song: d.song >= NGUONG.song });
export const dat = (d) => Object.values(cham(d)).every(Boolean);

// Về lâu dài: trung bình mỗi tín hiệu trên n đợt, và số đợt 40 tín hiệu bị lỗ.
export function lauDai(may, q = NHO, n = 1000) {
  let s = 0, lo = 0, hao = 0, khop = 0, gk = 0, nk = 0, gl = 0, nl = 0;
  for (let i = 1; i <= n; i++) {
    const x = chayDot(may, 70000 + i, q), d = doDot(x);
    s += d.moiTin; hao += d.hao; khop += d.khop; if (d.moiTin < 0) lo++;
    for (const l of x.lenh) { if (l.that !== null) { gk += l.giay; nk++; } else if (l.vi === 'khong-khop') { gl += l.giay; nl++; } }
  }
  return { moiTin: s / n, lo: lo / n, hao: hao / n, khop: khop / n, giayKhop: gk / nk, giayLo: nl ? gl / nl : 0 };
}
export const SO_NAM = 300; // số tín hiệu tính tiền cho tài khoản chính
export const tien = (diem) => diem * SO_NAM * LON * HE_SO;
