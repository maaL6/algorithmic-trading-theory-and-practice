// Bàn của bạn: một thuật toán đi qua cả 9 bước trên cùng một thị trường mô phỏng.
// Mọi quyết định trong bài học (giả thuyết, dữ liệu, chi phí, tham số, tiêu chí dừng, cách đặt lệnh, đòn bẩy)
// đều đi vào hàm chayBan, nên hậu quả ở bước sau là tính ra, không phải viết sẵn.
import { rng, normal } from '../core/rng.js';
import { maxDrawdown, sharpe } from '../core/stats.js';
import { DAT, GT, TIEU_CHI } from '../ban/chu.js';

export const YEAR = 250;
export const DIEM = 1200; // mức chỉ số dùng để đổi điểm sang phần trăm
export const DOAN = { warm: 30, inEnd: 1080, outEnd: 1530, paperEnd: 1593, smallEnd: 1635, liveEnd: 1885 };
export const NS = Array.from({ length: 25 }, (_, i) => i + 4); // N từ 4 tới 28 phiên
export const NGUONG = [0.001, 0.0025, 0.005, 0.0075, 0.01, 0.0125, 0.015];
export const NHOM = [1, 2, 5, 10]; // số cặp tham số: một cặp, theo êm/động, theo thứ, theo cả hai
export const DAU = { i: 8, j: 2 }; // phỏng đoán đầu tiên, chưa tối ưu: N = 12, ngưỡng 0,5%

// Hao phí thật mỗi vòng mua rồi bán, tính bằng điểm chỉ số. 0,25 là phí và thuế, 0,7 là trượt giá theo sách tr. 112.
export const PHI_THAT = 0.25, TRUOT_THAT = 0.7;

// Lợi suất ngày = xu hướng ẩn đổi chậm + nhiễu + phần giá lệch tạm thời rồi tự về.
// Xu hướng nuôi quán tính giá, phần lệch tạm thời nuôi hồi quy và lưới. Cùng một chỉ báo mà hai giả thuyết đi
// ngược chiều nhau, nên không thị trường nào nuôi được cả hai: mỗi giả thuyết có một thị trường riêng,
// và màn hình phải nói rõ điều đó.
export const KIEU = {
  'quan-tinh': { vol: 0.0105, trend: 0.0032, giu: 0.95, lech: 0, ve: 0 },
  'hoi-quy': { vol: 0.0080, trend: 0.0004, giu: 0.95, lech: 0.0095, ve: 0.75 },
  luoi: { vol: 0.0070, trend: 0.0004, giu: 0.95, lech: 0.0090, ve: 0.85 },
};
export function thiTruongBan(seed, { days = DOAN.liveEnd, vol, trend, giu, lech, ve }) {
  const r = rng(seed);
  const prices = new Float64Array(days), returns = new Float64Array(days);
  let nen = DIEM, mu = 0, y = 0;
  prices[0] = nen;
  const soc = trend * Math.sqrt(1 - giu ** 2);
  for (let t = 1; t < days; t++) {
    mu = giu * mu + soc * normal(r);
    nen *= 1 + mu + vol * normal(r);
    y = ve * y + lech * normal(r);
    prices[t] = nen * Math.exp(y);
    returns[t] = prices[t] / prices[t - 1] - 1;
  }
  return { seed, prices, returns };
}

// Vị thế của phiên t chỉ dùng giá tới phiên t − 1. Giá trị từ −1 (bán hết cỡ) tới 1 (mua hết cỡ).
const BAC = 3;
export const GIA_THUYET = {
  'quan-tinh': { ...GT['quan-tinh'], bai: 14, qua: 'phien', viThe: (g, a) => (g > a ? 1 : g < -a ? -1 : 0) },
  'hoi-quy': { ...GT['hoi-quy'], bai: 15, qua: 'phien', viThe: (g, a) => (g > a ? -1 : g < -a ? 1 : 0) },
  luoi: { ...GT.luoi, bai: 21, qua: 'dem', viThe: (g, a) => Math.max(-BAC, Math.min(BAC, -Math.trunc(g / a))) / BAC },
};

export function viThe(prices, N, a, f) {
  const out = new Float64Array(prices.length);
  let sum = 0;
  for (let t = 0; t < prices.length; t++) {
    if (t >= N) { out[t] = f(prices[t - 1] / (sum / N) - 1, a); sum -= prices[t - N]; }
    sum += prices[t];
  }
  return out;
}
export const moiViThe = (prices, gt) => NS.map((N) => NGUONG.map((a) => viThe(prices, N, a, GIA_THUYET[gt].viThe)));

// Chi phí một phiên: đóng trong ngày thì mất trọn một vòng; giữ qua đêm thì chỉ mất phần thay đổi vị thế.
const phiPhien = (qua, p, truoc, c) => (qua === 'phien' ? Math.abs(p) * c : (Math.abs(p - truoc) * c) / 2);

export function chay(returns, pos, qua, c, from, to, { donBay = 1, dungKhi = Infinity } = {}) {
  const equity = [1], daily = [];
  let lenh = 0, dinh = 1, dungTai = null, chay = null;
  for (let t = from; t < to; t++) {
    const truoc = t > from ? pos[t - 1] : 0;
    let x = 0;
    if (dungTai === null && chay === null) {
      x = donBay * (pos[t] * returns[t] - phiPhien(qua, pos[t], truoc, c));
      if (qua === 'phien' ? pos[t] !== 0 : pos[t] !== truoc) lenh++;
    }
    const v = Math.max(0.001, equity[equity.length - 1] * (1 + x));
    daily.push(x); equity.push(v);
    dinh = Math.max(dinh, v);
    if (dungTai === null && 1 - v / dinh > dungKhi) dungTai = t - from + 1;
    if (chay === null && v < 0.1) chay = t - from + 1;
  }
  const ret = equity[equity.length - 1] - 1;
  return { equity, daily, lenh, ret, nam: (1 + ret) ** (YEAR / daily.length) - 1, mdd: maxDrawdown(equity).mdd, sharpe: sharpe(daily), dungTai, chay };
}

// Nhóm của từng phiên khi dùng nhiều cặp tham số: theo thứ trong tuần, theo mười phiên trước êm hay động.
function nhomPhien(returns, k) {
  const g = new Uint8Array(returns.length);
  if (k === 1) return g;
  const abs = Array.from(returns, Math.abs);
  const tb = abs.slice(1, DOAN.inEnd).reduce((a, b) => a + b, 0) / (DOAN.inEnd - 1);
  let s = 0;
  for (let t = 0; t < returns.length; t++) {
    const dong = t >= 10 && s / 10 > tb ? 1 : 0;
    g[t] = k === 2 ? dong : k === 5 ? t % 5 : (t % 5) + 5 * dong;
    s += abs[t]; if (t >= 10) s -= abs[t - 10];
  }
  return g;
}

// Các ô được dùng sau tối ưu. Một cặp thì là đúng ô người học chọn; nhiều cặp thì mỗi nhóm tự lấy ô lãi nhất của mình.
function chonO(returns, all, qua, c, { nhom, i, j }) {
  if (nhom === 1) return [[i, j]];
  const g = nhomPhien(returns, nhom);
  const best = Array.from({ length: nhom }, () => ({ s: -Infinity, o: null }));
  all.forEach((row, i) => row.forEach((p, j) => {
    const s = new Float64Array(nhom);
    for (let t = DOAN.warm; t < DOAN.inEnd; t++) s[g[t]] += p[t] * returns[t] - phiPhien(qua, p[t], p[t - 1], c);
    for (let k = 0; k < nhom; k++) if (s[k] > best[k].s) best[k] = { s: s[k], o: [i, j] };
  }));
  return best.map((b) => b.o);
}
function viTheTheoO(returns, all, o) {
  if (o.length === 1) return all[o[0][0]][o[0][1]];
  const g = nhomPhien(returns, o.length);
  return Float64Array.from(returns, (_, t) => all[o[g[t]][0]][o[g[t]][1]][t]);
}

// Dữ liệu còn lỗi: vài giá đóng cửa bị gõ lệch khoảng 5–8% ở phần trong mẫu.
export function giaCoLoi(prices, loi, seed = 27) {
  const r = rng(seed), out = Float64Array.from(prices), o = [];
  for (let k = 0; k < loi; k++) {
    const t = DOAN.warm + 20 + Math.floor(r() * (DOAN.inEnd - DOAN.warm - 40));
    out[t] = prices[t] * (r() < 0.5 ? 0.925 + 0.02 * r() : 1.055 + 0.02 * r());
    o.push(t);
  }
  const returns = new Float64Array(out.length);
  for (let t = 1; t < out.length; t++) returns[t] = out[t] / out[t - 1] - 1;
  return { prices: out, returns, o };
}

// Quyết định mặc định khi người học chưa tới bài tương ứng.
export const MAC_DINH = { giaThuyet: null, doTre: 0.5, loi: 0, phi: PHI_THAT + TRUOT_THAT, nhom: 1, i: null, j: null, giuLai: 0.5, boiDung: 1.5, cachDat: 'chia', donBay: 1 };

// he: hệ số nhân với mức slippage của sách. cho: lệnh nằm chờ, có thể không khớp.
export const CACH_DAT = {
  'mot-lan': { ...DAT['mot-lan'], he: 1.35 },
  chia: { ...DAT.chia, he: 1 },
  cho: { ...DAT.cho, he: 0.55, cho: true },
};

// Ba luật của desk quyết định theo giá hôm qua và giữ vị thế ít nhất hết phiên, nên giá tới chậm vài giây gần như không tốn gì.
export function haoPhiThat({ doTre, cachDat }) {
  const tre = doTre <= 1 ? 0 : doTre <= 3 ? 0.02 : 0.05;
  return { phi: PHI_THAT, truot: TRUOT_THAT * CACH_DAT[cachDat].he + tre, tre };
}

// Limit order chờ ở giá tốt: nếu trong 5 phút đầu phiên giá đã chạy hẳn theo hướng tín hiệu thì lệnh bị bỏ lại.
// Đoạn 5 phút đó lấy theo cầu Brown từ lợi suất cả phiên, nên phiên nào đi xa theo hướng tín hiệu thì càng dễ lỡ.
// Mốc lech: phân vị 75% của phân phối chuẩn, nên khoảng một phần tư số lệnh không khớp. Mỗi phiên một số ngẫu nhiên theo seed.
export const LENH_CHO = { phut: 5, phien: 240, lech: 0.6745 };
export function khopCho(muon, returns, qua, seed, from, to) {
  const pos = Float64Array.from(muon), tin = [], r = rng(seed + 41);
  const w = Math.sqrt(LENH_CHO.phut / LENH_CHO.phien), w2 = Math.sqrt(1 - w * w);
  let v = 0; for (let t = 1; t < DOAN.inEnd; t++) v += returns[t] ** 2;
  const sd = Math.sqrt(v / (DOAN.inEnd - 1));
  for (let t = DOAN.paperEnd; t < to; t++) {
    const dau = w * (returns[t] / sd) + w2 * normal(r);
    if (t < from) continue;
    const giu = qua === 'phien' || t === from ? 0 : pos[t - 1], huong = Math.sign(muon[t] - giu);
    if (!huong) continue;
    const khop = huong * dau <= LENH_CHO.lech;
    if (!khop) pos[t] = giu;
    tin.push({ t: t - from + 1, khop, diem: huong * returns[t] * DIEM });
  }
  return { pos, tin };
}

// Tiêu chí qua cửa. Đặt trước, áp như nhau cho mọi giả thuyết.
export const CUA = {
  4: { chu: TIEU_CHI[4], ok: (m) => m.ret > 0 && m.lenh >= 300 },
  5: { chu: TIEU_CHI[5], ok: (m, s) => m.sharpe >= s[4].sharpe - 1e-9 },
  6: { chu: TIEU_CHI[6], ok: (m, s, d) => m.nam > 0 && m.nam >= s[5].nam * d.giuLai },
  7: { chu: TIEU_CHI[7], ok: (m) => m.dungTai === null },
  8: { chu: TIEU_CHI[8], ok: (m, s, d) => m.dungTai === null && m.phiThat - d.phi <= 0.3 + 1e-9 },
};

// Paper trading lỗ mà chưa chạm ngưỡng dừng: đi tiếp được, nhưng chưa phải là đạt. Sơ đồ và hồ sơ desk đọc m.chuaRo để không ghi dấu ✓.
const chuaRo = (n, m) => n === 7 && m.dat && m.ret <= 0;

const nho = new Map();
export function thiTruongCua(seed, gt) {
  const k = `${gt}/${seed}`;
  if (!nho.has(k)) nho.set(k, thiTruongBan(seed, KIEU[gt]));
  return nho.get(k);
}
// Đặt sẵn một thị trường khác cho một seed, dùng ở bài cuối khóa.
export function datThiTruong(seed, gt, hat, kieu) {
  if (!nho.has(`${gt}/${seed}`)) nho.set(`${gt}/${seed}`, thiTruongBan(hat, kieu));
}

// Chạy bàn tới bước "toi" (4–9). Trả từng bước, bước hỏng nếu có, và phần lãi do lỗi dữ liệu.
export function chayBan(seed, quyet, toi = 9) {
  const d = { ...MAC_DINH, ...quyet };
  const gt = GIA_THUYET[d.giaThuyet];
  if (!gt || toi < 4) return { buoc: {}, hong: null };
  const tt = thiTruongCua(seed, d.giaThuyet), D = DOAN;
  const sach = moiViThe(tt.prices, d.giaThuyet);
  const ban = d.loi > 0 ? giaCoLoi(tt.prices, d.loi) : tt;
  const all = d.loi > 0 ? moiViThe(ban.prices, d.giaThuyet) : sach;
  const cGia = d.phi / DIEM;
  const hp = haoPhiThat(d), phiThat = hp.phi + hp.truot, cThat = phiThat / DIEM;
  const buoc = {};
  let hong = null;
  // o: các ô (i, j) của bảng 25 × 7 đang dùng ở bước đó, một ô cho mỗi nhóm.
  const them = (n, m, o) => { m.dat = CUA[n] && !d.boCua ? CUA[n].ok(m, buoc, d) : true; m.o = o; if (chuaRo(n, m)) m.chuaRo = true; buoc[n] = m; if (!m.dat) hong = n; return m.dat; };

  const b4 = chay(ban.returns, all[DAU.i][DAU.j], gt.qua, cGia, D.warm, D.inEnd);
  if (d.loi > 0) b4.laiAo = b4.ret - chay(tt.returns, sach[DAU.i][DAU.j], gt.qua, cGia, D.warm, D.inEnd).ret;
  if (!them(4, b4, [[DAU.i, DAU.j]]) || toi < 5) return { buoc, hong };

  const o = chonO(ban.returns, all, gt.qua, cGia, { nhom: d.nhom, i: d.i ?? DAU.i, j: d.j ?? DAU.j });
  // Từ bước 6, giá sạch nhưng cặp tham số vẫn là cặp đã chọn trên dữ liệu cũ.
  const pos = viTheTheoO(tt.returns, sach, o);
  const b5 = chay(ban.returns, viTheTheoO(ban.returns, all, o), gt.qua, cGia, D.warm, D.inEnd);
  if (d.loi > 0) b5.namSach = chay(tt.returns, pos, gt.qua, cGia, D.warm, D.inEnd).nam;
  if (!them(5, b5, o) || toi < 6) return { buoc, hong };
  if (!them(6, chay(tt.returns, pos, gt.qua, cGia, D.inEnd, D.outEnd), o) || toi < 7) return { buoc, hong };
  const nguong = Math.min(0.95, d.boiDung * buoc[5].mdd);
  if (!them(7, { ...chay(tt.returns, pos, gt.qua, cGia, D.outEnd, D.paperEnd, { dungKhi: nguong }), nguong }, o) || toi < 8) return { buoc, hong };
  // Bước 8 và 9 trừ chi phí thật. Lệnh chờ thì có lệnh lỡ: ghi lại để đo fill rate và xem đã lỡ những gì.
  const that = (tu, den, vay) => {
    const cho = CACH_DAT[d.cachDat].cho && khopCho(pos, tt.returns, gt.qua, seed, tu, den);
    const m = { ...chay(tt.returns, cho ? cho.pos : pos, gt.qua, cThat, tu, den, { donBay: vay, dungKhi: nguong }), nguong, phiThat, tre: hp.tre };
    const tin = cho ? cho.tin.filter((x) => x.t <= (m.dungTai ?? Infinity)) : null, tb = (k) => { const x = tin.filter((y) => y.khop === k); return x.reduce((a, y) => a + y.diem, 0) / x.length; };
    return { ...m, tin: tin ? tin.length : m.lenh, khop: tin ? tin.filter((x) => x.khop).length : m.lenh, ...(tin ? { diemKhop: tb(true), diemLo: tb(false) } : {}) };
  };
  if (!them(8, that(D.paperEnd, D.smallEnd, 1), o) || toi < 9) return { buoc, hong };
  // Ngưỡng dừng đã chốt tính trên vốn, không nới theo leverage: vay càng nhiều càng dễ chạm. khongVay: cùng năm đó nếu không dùng leverage.
  const b9 = that(D.smallEnd, D.liveEnd, d.donBay);
  if (d.donBay !== 1) b9.khongVay = that(D.smallEnd, D.liveEnd, 1);
  them(9, b9, o);
  return { buoc, hong };
}

// Bản đồ nhiệt 25 × 7 của phần trong mẫu, cho bước 5.
export function banDoNhiet(seed, quyet) {
  const d = { ...MAC_DINH, ...quyet }, gt = GIA_THUYET[d.giaThuyet], tt = thiTruongCua(seed, d.giaThuyet);
  const ban = d.loi > 0 ? giaCoLoi(tt.prices, d.loi) : tt;
  return moiViThe(ban.prices, d.giaThuyet).map((row) => row.map((p) => {
    const m = chay(ban.returns, p, gt.qua, d.phi / DIEM, DOAN.warm, DOAN.inEnd);
    return { sharpe: m.sharpe, nam: m.nam, mdd: m.mdd, lenh: m.lenh };
  }));
}

export const oDinh = (o) => { let at = [0, 0]; o.forEach((r, i) => r.forEach((x, j) => { if (x.sharpe > o[at[0]][at[1]].sharpe) at = [i, j]; })); return at; };
// Trung bình của ô và các ô quanh nó (hai bậc N, một bậc ngưỡng): đo xem ô đó có đứng một mình không.
export const quanhO = (o, i, j) => { let s = 0, n = 0; for (let a = -2; a <= 2; a++) for (let b = -1; b <= 1; b++) { const x = o[i + a]?.[j + b]; if (x) { s += x.sharpe; n++; } } return s / n; };
export const oVung = (o) => { let at = null, best = -Infinity; for (let i = 2; i < o.length - 2; i++) for (let j = 1; j < o[0].length - 1; j++) { const v = quanhO(o, i, j); if (v > best) { best = v; at = [i, j]; } } return at; };

// Thị trường chọn sẵn cho từng giả thuyết (web nói rõ điều này trên màn hình).
export const HAT = { 'quan-tinh': 304, 'hoi-quy': 213, luoi: 143 };

// Bảng 25 × 7 của đúng desk này, tính một lần cho mỗi giả thuyết, số lỗi dữ liệu và mức chi phí.
const banDo = new Map();
export function banDoCua(gt, { loi, phi } = {}) {
  const q = { giaThuyet: gt, loi: loi ?? 0, phi: phi ?? MAC_DINH.phi }, khoa = `${gt}/${q.loi}/${q.phi}`;
  if (!banDo.has(khoa)) banDo.set(khoa, banDoNhiet(HAT[gt], q));
  return banDo.get(khoa);
}
// Cách chỉnh tham số người học chọn ở bước 5, đổi thành ô (i, j) và số nhóm.
export function doiCachChinh(gt, chinh, quyet) {
  if (!chinh) return { nhom: 1, i: null, j: null };
  if (chinh === 'thu') return { nhom: 5, i: null, j: null };
  if (chinh === 'muoi') return { nhom: 10, i: null, j: null };
  const o = chinh.match(/^o-(\d+)-(\d+)$/);
  if (o) return { nhom: 1, i: +o[1], j: +o[2] };
  const [i, j] = (chinh === 'dinh' ? oDinh : oVung)(banDoCua(gt, quyet));
  return { nhom: 1, i, j };
}

// Từ hồ sơ bàn (state.desk) sang kết quả từng bước.
export function chayHoSo(desk, toi = desk.toi ?? 0) {
  const gt = desk.giaThuyet;
  if (!GIA_THUYET[gt]) return { buoc: {}, hong: null };
  const q = { giaThuyet: gt };
  for (const k of ['doTre', 'loi', 'phi', 'boiDung', 'cachDat']) if (desk[k] !== null && desk[k] !== undefined) q[k] = desk[k];
  if (desk.leverage) q.donBay = desk.leverage;
  return chayBan(HAT[gt], { ...q, ...doiCachChinh(gt, desk.chinh, q) }, toi);
}

// Sau bước 9: chạy lại đúng chặng đường đó, mỗi lần chỉ đổi một quyết định. Mỗi quyết định trả về phương án làm kết quả
// đổi nhiều nhất, xếp từ ảnh hưởng nhiều tới ít. Phương án làm desk dừng trước bước 9 thì xếp trên cùng.
const DOI_THU = { chinh: ['vung', 'dinh', 'thu', 'muoi'], phi: [0, 0.25, 0.95, 1.5], loi: [0], doTre: [0.5, 2, 5], cachDat: ['mot-lan', 'chia', 'cho'], boiDung: [1, 1.5, 2], leverage: [1, 1.09, 2.17] };
export function thuDoi(desk) {
  const goc = chayHoSo(desk, 9).buoc[9].ret, dang = { doTre: MAC_DINH.doTre, leverage: 1 };
  const nang = (x) => (x.hong ? 100 - x.hong : Math.abs(x.ret - goc));
  // Dữ liệu đã sạch thì không thử làm nó bẩn lại.
  return Object.entries(DOI_THU).filter(([k]) => k !== 'loi' || desk.loi > 0).map(([k, ds]) => ds.filter((v) => v !== (desk[k] ?? dang[k])).map((v) => {
    const { hong, buoc } = chayHoSo({ ...desk, [k]: v }, 9);
    return { k, v, hong, ret: buoc[9]?.ret, dungTai: buoc[9]?.dungTai };
  }).sort((a, b) => nang(b) - nang(a))[0]).sort((a, b) => nang(b) - nang(a));
}

// Cùng thuật toán, cùng phí, thả vào n thị trường không có lợi thế nào. Trả về lãi mỗi năm, xếp từ thấp tới cao.
// Mỗi thị trường cũng được dò tham số trên chính nó theo đúng cách của bàn. Nếu chỉ chạy một cặp cố định thì phép so
// thiên vị cho bàn: cặp của bàn đã được chọn trên chính đoạn giá đem so. Ô tự chọn trên bản đồ thì coi như lấy đỉnh.
export function thaNgauNhien(desk, n = 200, dau = 5000) {
  const gt = desk.giaThuyet, G = GIA_THUYET[gt], c = (desk.phi ?? MAC_DINH.phi) / DIEM, vol = KIEU[gt].vol, out = [];
  const nhom = { thu: 5, muoi: 10 }[desk.chinh] ?? 1, chon = desk.chinh === 'vung' ? oVung : oDinh;
  const lam = (ret, p) => chay(ret, p, G.qua, c, DOAN.warm, DOAN.inEnd);
  for (let s = 1; s <= n; s++) {
    const tt = thiTruongBan(dau + s, { vol, trend: 0, giu: 0, lech: 0, ve: 0, days: DOAN.inEnd }), all = moiViThe(tt.prices, gt);
    let i = DAU.i, j = DAU.j;
    if (nhom === 1 && desk.chinh) [i, j] = chon(all.map((row) => row.map((p) => lam(tt.returns, p))));
    out.push(lam(tt.returns, viTheTheoO(tt.returns, all, chonO(tt.returns, all, G.qua, c, { nhom, i, j }))).nam);
  }
  return out.sort((x, y) => x - y);
}

// Tỷ lệ trên 200 thị trường cùng kiểu (seed 1–200): bao nhiêu bàn gãy ở bước 6 trong số bàn tới được bước 6.
// test/ban.test.js đếm lại toàn bộ bằng test/dem-ty-le.mjs.
export const TY_LE = {
  thiTruong: 200,
  'quan-tinh': { hong4: 11, vung: { toi6: 183, hong6: 64 }, dinh: { toi6: 189, hong6: 75 }, thu: { toi6: 189, hong6: 100 }, muoi: { toi6: 189, hong6: 129 } },
  'hoi-quy': { hong4: 8, vung: { toi6: 187, hong6: 66 }, dinh: { toi6: 192, hong6: 84 }, thu: { toi6: 192, hong6: 141 }, muoi: { toi6: 192, hong6: 159 } },
  luoi: { hong4: 1, vung: { toi6: 192, hong6: 49 }, dinh: { toi6: 199, hong6: 62 }, thu: { toi6: 199, hong6: 108 }, muoi: { toi6: 199, hong6: 150 } },
};
