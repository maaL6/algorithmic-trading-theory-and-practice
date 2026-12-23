// Bài cuối khóa: bốn thị trường lạ. Có thị trường nuôi được một hay hai giả thuyết, có thị trường không có gì.
// Người học dò trong mẫu bao nhiêu tùy ý, mở phần cất riêng đúng một lần, rồi quyết chạy thật hay bỏ.
import { EN } from '../core/lang.js';
import { banDoNhiet, chayBan, datThiTruong, KIEU, oDinh, oVung } from './ban.js';

const THI_TRUONG = EN ? 'Market' : 'Thị trường';
export const KHONG = { vol: 0.0115, trend: 0, giu: 0, lech: 0, ve: 0 };
export const DE = [
  { ten: `${THI_TRUONG} A`, kieu: 'quan-tinh', hat: 909 },
  { ten: `${THI_TRUONG} B`, kieu: 'khong', hat: 1113 },
  { ten: `${THI_TRUONG} C`, kieu: 'hoi-quy', hat: 911 },
  { ten: `${THI_TRUONG} D`, kieu: 'khong', hat: 1103 },
];

// Quyết sai ở một đề thì phần cất riêng của đề đó đã bị lộ, nên làm lại là sang thị trường khác: ô k, lần lan (0 là đề gốc).
// Hai ô A, B chỉ gặp momentum hoặc không có gì; hai ô C, D chỉ gặp mean reversion hoặc không có gì mà grid qua cửa nhờ may.
// Nhờ vậy làm lại bao nhiêu lần, bấm mãi một kiểu cũng không đủ điểm. Hạt nào cũng được test/cuoi-khoa.test.js đo lại theo tiêu chuẩn của đề gốc.
const HAT_LAI = {
  'quan-tinh': [2001, 2009, 2014, 2016, 2018, 2019, 2021, 2026, 2028, 2029, 2042, 2043],
  khong: [3985, 2828, 4126, 4129, 3385, 3479, 2489, 3749, 4856, 4309, 2353, 2699],
  'hoi-quy': [2001, 2003, 2004, 2006, 2010, 2011, 2012, 2016, 2030, 2046, 2050, 2058],
  may: [2003, 2020, 2075, 2195, 2200, 2231, 2240, 2251, 2259, 2299, 2344, 2351],
};
const DAO = [1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0]; // 1: ô này đổi sang loại của ô bên cạnh
export const SO_LAI = DAO.length;
export function deCua(k, lan = 0) {
  if (!lan) return DE[k];
  const loai = (k < 2 ? ['quan-tinh', 'khong'] : ['hoi-quy', 'may'])[(k % 2) ^ DAO[lan - 1]];
  return { ten: DE[k].ten, kieu: loai === 'may' ? 'khong' : loai, hat: HAT_LAI[loai][lan - 1] };
}
export const kieuCua = (de) => (de.kieu === 'khong' ? KHONG : KIEU[de.kieu]);

// Cả ba đoạn trong mẫu, ngoài mẫu và một năm chạy thật, không dừng giữa chừng để so được hết.
const nho = new Map();
export function chayThi(k, gt, chinh, de = DE[k]) {
  const khoa = `${de.kieu}/${de.hat}/${gt}/${chinh}`;
  if (!nho.has(khoa)) {
    const seed = `thi-${de.kieu}-${de.hat}`;
    datThiTruong(seed, gt, de.hat, kieuCua(de));
    const q = { giaThuyet: gt, giuLai: -99, boiDung: 99, boCua: true };
    let i = null, j = null;
    if (chinh === 'vung' || chinh === 'dinh') [i, j] = (chinh === 'vung' ? oVung : oDinh)(banDoNhiet(seed, q));
    const { buoc } = chayBan(seed, { ...q, nhom: chinh === 'muoi' ? 10 : chinh === 'thu' ? 5 : 1, i, j }, 9);
    nho.set(khoa, { trong: buoc[5], ngoai: buoc[6], that: buoc[9] });
  }
  return nho.get(khoa);
}

// Tiêu chí của khóa học: trong mẫu có lãi, đủ 300 lệnh (sách tr. 19); mở phần cất riêng thì lãi mỗi năm giữ được ít nhất một nửa (mốc của web).
export const CUA_THI = { lenh: 300, giu: 0.5 };
export const quaTrong = (r) => r.trong.ret > 0 && r.trong.lenh >= CUA_THI.lenh;
export const quaNgoai = (r) => r.ngoai.nam > 0 && r.ngoai.nam >= r.trong.nam * CUA_THI.giu;
export const nenChay = (r) => quaTrong(r) && quaNgoai(r);

export const tachCach = (khoa) => khoa.split('/');
export const duGiaThuyet = (ds) => new Set(ds.map((x) => tachCach(x)[0])).size === 3;
// Chấm theo quy trình, không theo lãi lỗ năm sau. Mở một cách đã trượt trong mẫu là sai, dù sau đó quyết gì.
// Bỏ mà chưa mở chỉ đúng khi đã thử đủ ba giả thuyết và không cách nào đã thử đạt trong mẫu.
export function chamDe(k, d) {
  const de = deCua(k, d.lan);
  if (!d.mo) return d.quyet === 'bo' && duGiaThuyet(d.do) && !d.do.some((x) => quaTrong(chayThi(k, ...tachCach(x), de)));
  const r = chayThi(k, d.gt, d.chinh, de);
  return quaTrong(r) && (d.quyet === 'chay') === quaNgoai(r);
}

// Trên 200 thị trường không có lợi thế (hạt 901–1100), lưới với một cặp giữa vùng tốt vẫn qua cả hai cửa bấy nhiêu lần.
export const NHO_MAY = { thiTruong: 200, tu: 901, lot: 52 };
