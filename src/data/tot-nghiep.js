// Bài cuối khóa. Phần một: tự viết lại từng bước rồi tự chấm theo ba ý. Phần hai: bốn thị trường lạ (src/sim/thi.js).
import { chayThi, CUA_THI, DE, deCua, duGiaThuyet, nenChay, NHO_MAY, quaNgoai, quaTrong, SO_LAI, tachCach } from '../sim/thi.js';
import { GIA_THUYET } from '../sim/ban.js';
import { TRUONG } from '../ban/truong.js';
import { CACH, PHE, VIET } from './tot-nghiep-chu.js';
import { num, pct, signedPct } from '../core/format.js';

export { CACH, VIET };

export const TOI_THIEU = 60; // số ký tự tối thiểu trước khi được xem ý chính

const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
export const thiMoi = () => ({ viet: {}, de: {} });
export function donThi(t) {
  const s = thiMoi();
  let bo = 0;
  if (!isObj(t)) return { thi: s, bo: t === undefined ? 0 : 1 };
  for (const [n, v] of Object.entries(isObj(t.viet) ? t.viet : {})) {
    if (!Object.hasOwn(VIET, n) || !isObj(v) || typeof v.chu !== 'string') { bo++; continue; }
    s.viet[n] = { chu: v.chu.slice(0, 2000), ...(Array.isArray(v.y) && v.y.length === 3 && v.y.every((x) => typeof x === 'boolean') ? { y: v.y } : {}) };
  }
  for (const [k, d] of Object.entries(isObj(t.de) ? t.de : {})) {
    const hop = isObj(d) && DE[k]?.kieu && TRUONG.giaThuyet.hop(d.gt) && ['vung', 'dinh', 'thu', 'muoi'].includes(d.chinh) && Array.isArray(d.do) && d.do.length <= 12 && d.do.every((x) => typeof x === 'string' && /^(quan-tinh|hoi-quy|luoi)\/(vung|dinh|thu|muoi)$/.test(x));
    if (!hop) { bo++; continue; }
    // Chưa chạy cách này trong mẫu thì không thể đã mở hay đã quyết. Bỏ mà chưa mở thì phải thử đủ ba giả thuyết.
    const daDo = d.do.includes(`${d.gt}/${d.chinh}`), mo = daDo && d.mo === true;
    const quyet = mo ? ['chay', 'bo'].includes(d.quyet) : daDo && d.quyet === 'bo' && duGiaThuyet(d.do);
    // lan: lần làm lại thứ mấy. Bản lưu cũ không có, nghĩa là đề gốc.
    const lan = Number.isInteger(d.lan) && d.lan >= 1 && d.lan <= SO_LAI ? { lan: d.lan } : {};
    s.de[k] = { ...lan, gt: d.gt, chinh: d.chinh, do: d.do, mo, ...(quyet ? { quyet: d.quyet, dung: d.dung === true } : {}) };
  }
  return { thi: s, bo };
}

export const CAN_DE = 3;
export function diemThi(thi) {
  const viet = Object.keys(VIET).filter((n) => (thi.viet[n]?.y ?? []).filter(Boolean).length >= 2).length;
  const dung = DE.map((_, k) => thi.de[k]).filter((d) => d?.quyet && d.dung);
  // Phải có ít nhất một nơi cho chạy: nếu không thì cứ bỏ hết cả bốn nơi cũng đủ điểm.
  const chay = dung.some((d) => d.quyet === 'chay');
  return { viet, de: dung.length, chay, xong: viet === 9 && dung.length >= CAN_DE && chay };
}

const thuong = (s) => s[0].toLowerCase() + s.slice(1);
export const tenCach = (khoa) => { const [gt, c] = tachCach(khoa); return `${GIA_THUYET[gt].ten}, ${thuong(CACH[c])}`; };

// Lời phê sau khi quyết. Mọi con số lấy từ kết quả vừa chạy; test/cuoi-khoa.test.js đọc lại cả 48 cách.
const laiLo = (x) => (x < 0 ? PHE.lo(pct(-x, 1)) : PHE.lai(pct(x, 1)));
export function loiPhe(k, d, dung) {
  const de = deCua(k, d.lan), thu = (gt, c) => chayThi(k, gt, c, de), r = thu(d.gt, d.chinh), khong = de.kieu === 'khong', nam = r.that.nam, bo = d.quyet === 'bo';
  const noi = khong ? PHE.khong : PHE.hop(thuong(GIA_THUYET[de.kieu].ten), de.kieu === 'hoi-quy');
  const cau = (...c) => c.filter(Boolean).join(' ');
  if (!d.mo) return dung ? cau(PHE.boDung, noi) : cau(PHE.boSom(tenCach(d.do.find((x) => quaTrong(thu(...tachCach(x)))))), noi);
  if (!quaTrong(r)) return cau(PHE.chuaDat(r.trong.ret <= 0 && laiLo(r.trong.nam), r.trong.lenh < CUA_THI.lenh && num(r.trong.lenh)), noi);
  if (!quaNgoai(r)) {
    const con = r.ngoai.nam < 0 ? PHE.ngoaiLo(laiLo(r.ngoai.nam)) : PHE.ngoaiGiam(signedPct(r.ngoai.nam, 1), signedPct(r.trong.nam, 1));
    const sau = khong ? nam > 0 && PHE.mayMan(pct(nam, 1), bo) : nam > 0 && (bo && nenChay(thu(d.gt, 'vung')) ? PHE.phong(laiLo(nam), d.chinh === 'dinh') : PHE.vanLai(pct(nam, 1), bo));
    return cau(con + (bo ? PHE.nenBo : PHE.vanChay), noi, sau);
  }
  if (bo) return cau(PHE.boDat, noi, nam < 0 && PHE.tranhLo(pct(-nam, 1)));
  if (khong) return cau(PHE.dungMaLo, noi, PHE.nhoMay(NHO_MAY.thiTruong, NHO_MAY.lot));
  return cau(PHE.quaCa, noi);
}
