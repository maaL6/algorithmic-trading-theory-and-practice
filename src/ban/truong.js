import { QD, TEN_BUOC } from './chu.js';
// Hồ sơ bàn: mỗi quyết định người học ghi lại, bài nào ghi, và nó rơi vào bước nào của sơ đồ.
// Bài học chỉ cần đặt <GhiBan k=“phi” />; phương án, lời dẫn và kiểm tra dữ liệu đều nằm ở đây.
// tac: true là quyết định làm thay đổi kết quả chạy bàn. Đổi nó thì phải chạy lại từ bước “tu”.
const so = (a, b) => (x) => typeof x === 'number' && x >= a && x <= b;
const nguyen = (a, b) => (x) => Number.isInteger(x) && x >= a && x <= b;

// Chữ của từng quyết định nằm ở chu.js (chu.en.js), khóa phương án trùng với v.
export const TRUONG = {
  mucTuDong: { bai: 5, buoc: 1, v: ['het', 'duyet'] },
  chotVong: { bai: 3, buoc: 1, v: [5, 20] },
  chotLo: { bai: 3, buoc: 1, v: [0.02, 0.03, 0.05] },
  cachDat: { bai: 8, buoc: 1, tu: 8, tac: true, v: ['mot-lan', 'chia', 'cho'] },
  boNeu: { bai: 11, buoc: 1, v: ['phi', 'ngoai-mau', 'sut'] },
  giaThuyet: { bai: 12, buoc: 1, tu: 4, tac: true, v: ['quan-tinh', 'hoi-quy', 'luoi'] },
  aiTra: { bai: 25, buoc: 1, v: ['cham', 'qua-da', 'chua-biet'] },
  loi: { bai: 27, buoc: 3, tu: 4, tac: true, hop: nguyen(0, 6) },
  duPhong: { bai: 28, buoc: 2, v: ['co', 'dung'] },
  doTre: { bai: 30, buoc: 2, tu: 8, tac: true, v: [0.5, 2, 5] },
  phi: { bai: 32, buoc: 4, tu: 4, tac: true, v: [0, 0.25, 0.95, 1.5] },
  chinh: { bai: 34, buoc: 5, tu: 5, tac: true, v: ['vung', 'dinh', 'thu', 'muoi'],
    hop: (v) => ['vung', 'dinh', 'thu', 'muoi'].includes(v) || (/^o-\d{1,2}-\d$/.test(v) && +v.split('-')[1] < 25 && +v.split('-')[2] < 7) },
  boiDung: { bai: 38, buoc: 7, tu: 7, tac: true, khoa: 7, v: [1, 1.5, 2] },
  cachDungLai: { bai: 40, buoc: 9, v: ['rut', 'kep'] },
  doiChuan: { bai: 43, buoc: 9, v: ['phi-rui-ro', 'vnindex'] },
  leverage: { bai: 45, buoc: 9, tu: 9, tac: true, v: [1, 1.09, 2.17], hop: (x) => typeof x === 'number' && x > 0 && x <= 5 },
  vungBeta: { bai: 47, buoc: 9, v: ['hep', 'rong'] },
  luatNghiNgo: { bai: 51, buoc: 9, v: ['so', 'tay'] },
};
for (const [k, f] of Object.entries(TRUONG)) {
  const c = QD[k];
  Object.assign(f, { k, ten: c.ten, hoi: c.hoi });
  if (f.v) f.options = f.v.map((v) => ({ v, ten: c.o[v][0], y: c.o[v][1] }));
  f.hop ??= (v) => f.options.some((o) => o.v === v);
  f.hien = c.hien ?? ((v) => f.options.find((o) => o.v === v)?.ten ?? c.khac ?? '');
}

export const BUOC_CHAY = [4, 5, 6, 7, 8, 9];
export { TEN_BUOC };
// Quyết định phải có trước khi chạy một bước.
export const CAN = { 4: ['giaThuyet', 'phi'], 5: ['giaThuyet', 'phi', 'chinh'], 6: ['giaThuyet', 'phi', 'chinh'], 7: ['giaThuyet', 'phi', 'chinh', 'boiDung'], 8: ['giaThuyet', 'phi', 'chinh', 'boiDung', 'cachDat'], 9: ['giaThuyet', 'phi', 'chinh', 'boiDung', 'cachDat', 'leverage'] };
// Hồ sơ cũ có thể đã chạy bước 9 mà chưa chọn leverage, khi đó coi như 1 lần.
const CAN_LUU = (n) => CAN[n].filter((k) => k !== 'leverage');

// moKet: số lần đã mở phần ngoài mẫu, đếm riêng cho từng giả thuyết vì mỗi giả thuyết có một thị trường riêng.
// oDau: vừa bấm quay về bước 1, đang xem lại các quyết định trước khi chạy lại bước 4.
export const deskMoi = () => ({ name: '', leverage: null, minutes: 10, toi: 0, moKet: {}, lanTruoc: [] });

// Một dòng lịch sử: các quyết định của lần thử đó và vài con số chính, để so được lần này với lần kia.
// b5, b6: lãi mỗi năm ở bước 5 và bước 6. b9: kết quả bước 9, dung: phiên bị dừng nếu có.
export const GHI_LAN = ['giaThuyet', 'loi', 'doTre', 'cachDat', 'phi', 'chinh', 'boiDung', 'leverage'];
const SO_LAN = { b5: so(-1, 1000), b6: so(-1, 1000), b9: so(-1, 1000), dung: nguyen(1, 250) };
export function ghiLan(desk, hong = null, buoc = {}) {
  const x = { giaThuyet: desk.giaThuyet, chinh: desk.chinh ?? null, hong: hong ?? desk.toi, ...(hong ? {} : { doi: true }) };
  for (const k of GHI_LAN) if (desk[k] !== undefined && desk[k] !== null) x[k] = desk[k];
  const kq = { b5: buoc[5]?.nam, b6: buoc[6]?.nam, b9: buoc[9]?.ret, dung: buoc[9]?.dungTai };
  for (const [k, v] of Object.entries(kq)) if (v !== undefined && v !== null) x[k] = Math.round(v * 1e4) / 1e4;
  return x;
}
const docLan = (x) => {
  const y = { giaThuyet: x.giaThuyet, chinh: x.chinh ?? null, hong: x.hong, ...(x.doi === true ? { doi: true } : {}) };
  for (const k of GHI_LAN) if (x[k] !== undefined && x[k] !== null && TRUONG[k].hop(x[k])) y[k] = x[k];
  for (const [k, hop] of Object.entries(SO_LAN)) if (hop(x[k])) y[k] = x[k];
  return y;
};
const themLan = (desk, x) => [...(desk.lanTruoc ?? []), x].slice(-20);
// Bước mà desk đang chờ: bước không đạt, bước 1 khi vừa quay về hoặc chưa có giả thuyết, còn lại là bước kế tiếp. Chạy hết bước 9 thì vẫn là 9.
export const buocCho = (desk, hong = null) => hong ?? (desk.oDau || !desk.giaThuyet ? 1 : Math.min(9, Math.max(4, desk.toi + 1)));

// Đọc lại hồ sơ đã lưu: trường nào hỏng thì bỏ riêng trường đó.
export function donDesk(d, MINUTES) {
  const s = deskMoi();
  let bo = 0;
  if (typeof d.name === 'string') s.name = d.name.slice(0, 40);
  if (MINUTES.includes(d.minutes)) s.minutes = d.minutes;
  for (const [k, f] of Object.entries(TRUONG)) {
    if (d[k] === undefined || d[k] === null) continue;
    if (f.hop(d[k])) s[k] = d[k]; else bo++;
  }
  if (d.toi === 0 || BUOC_CHAY.includes(d.toi)) s.toi = d.toi;
  if (s.toi && !CAN_LUU(s.toi).every((k) => s[k] !== undefined && s[k] !== null)) { s.toi = 0; bo++; }
  // Bản lưu cũ chỉ có một con số chung cho mọi giả thuyết: tính nó cho giả thuyết đang dùng.
  if (nguyen(1, 999)(d.moKet) && s.giaThuyet) s.moKet = { [s.giaThuyet]: d.moKet };
  else if (d.moKet && typeof d.moKet === 'object') for (const gt of TRUONG.giaThuyet.v) if (nguyen(1, 999)(d.moKet[gt])) s.moKet[gt] = d.moKet[gt];
  if (Array.isArray(d.lanTruoc)) {
    s.lanTruoc = d.lanTruoc.filter((x) => x && TRUONG.giaThuyet.hop(x.giaThuyet) && BUOC_CHAY.includes(x.hong) && (x.chinh == null || TRUONG.chinh.hop(x.chinh))).slice(-20).map(docLan);
    bo += d.lanTruoc.length - s.lanTruoc.length;
  }
  if (d.oDau === true && !s.toi && s.lanTruoc.length) s.oDau = true;
  return { desk: s, bo };
}

// Đổi một quyết định có tác động thì các bước từ “tu” trở đi phải chạy lại.
// Đã mở két ngoài mẫu mà quay lại chỉnh thì số lần mở vẫn giữ: dữ liệu đó không còn là dữ liệu chưa thấy.
// hong, buoc: bước thuật toán đang gãy nếu có và kết quả từng bước, để lịch sử ghi đúng lần thử vừa bỏ.
export function doiTruong(desk, k, v, hong = null, buoc = {}) {
  const f = TRUONG[k];
  const next = { ...desk, [k]: v };
  if (f.tac && desk[k] !== v && desk.toi >= f.tu) next.toi = f.tu - 1 >= 4 ? f.tu - 1 : 0;
  // Đã chạy bước 7 thì ngưỡng dừng bị khóa. Đổi một quyết định phía trước là làm lại từ đầu: phải ký ngưỡng mới,
  // và lần thử cũ được ghi vào lịch sử, nếu không thì đổi qua đổi lại là lách được khóa.
  const moKhoa = desk.toi >= 7 && next.toi < 7;
  if (moKhoa) delete next.boiDung;
  if (moKhoa || (desk.toi === 9 && next.toi < 9) || (hong && next.toi < hong)) {
    next.lanTruoc = themLan(desk, ghiLan(desk, hong, buoc));
    if (k !== 'leverage') next.leverage = null; // lần thử mới thì phải chọn lại leverage, không mang im lặng từ lần trước sang
  }
  return next;
}
export const daKhoa = (desk, k) => TRUONG[k].khoa !== undefined && desk.toi >= TRUONG[k].khoa;
export const thieu = (desk, n) => CAN[n].filter((k) => desk[k] === undefined || desk[k] === null);
// boThem: quyết định gây ra chỗ gãy, phải chọn lại chứ không giữ nguyên. hong null là quay về sau khi đã chạy xong bước 9.
export function quayVe(desk, hong, boThem = [], buoc = {}) {
  const { chinh, boiDung, ...giu } = desk;
  for (const k of boThem) delete giu[k];
  return { ...giu, leverage: null, toi: 0, oDau: true, lanTruoc: themLan(desk, ghiLan(desk, hong, buoc)) };
}
// Người ở phía bên kia (bài 25) hợp với giả thuyết nào. Chọn lệch nhau thì desk nhắc.
const HOP_AI = { cham: ['quan-tinh'], 'qua-da': ['hoi-quy', 'luoi'] };
export const lechAi = (desk) => !!(desk.giaThuyet && HOP_AI[desk.aiTra] && !HOP_AI[desk.aiTra].includes(desk.giaThuyet));
export { so, nguyen };
