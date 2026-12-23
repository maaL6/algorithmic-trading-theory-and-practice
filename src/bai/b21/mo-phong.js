// Lưới trung lập trên hợp đồng VN30. Tính bằng điểm; một điểm là 100.000 đồng mỗi hợp đồng.
import { normal, rng } from '../../core/rng.js';
import { mean } from '../../core/stats.js';
import { VIEC } from './chu.js';

export const GIUA = 1700, BUOC = 10, MUC = 10, PHI = 0.43, DIEM_DONG = 100_000;
export const MOI_VONG = BUOC - PHI;
export const THANG_QUA = 10;                    // số vòng đã chốt lời trong tháng qua
export const DA_CHOT = THANG_QUA * MOI_VONG;
export const DUONG = [2, 3, 2, 3, 4, 5, 4, 5, 6, 7, 8, 7, 8, 9, 10, 11, 12]; // giá đang ở bậc nào, sau từng nhịp
export const DINH = DUONG.indexOf(MUC);          // nhịp đầu tiên giá chạm bậc cao nhất
export const NGUONG_CAT = 100;                  // mức lỗ viết sẵn ở phương án cắt lỗ, tính bằng điểm

// Lỗ treo khi giá đi thẳng lên bậc n, mỗi bậc bán 1 hợp đồng.
export const loThang = (n, buoc = BUOC) => (buoc * n * (n - 1)) / 2;

// Đi theo DUONG. luat: 'giu' | 'them' (bậc 3 trở lên bán 2) | 'cat' | 'tat'. dongTai: nhịp người học bấm đóng hết.
export function choi(luat, dongTai = Infinity) {
  const mo = new Map([[1, 1], [2, 1]]);         // bậc bán → số hợp đồng
  const buoc = [];
  let chot = DA_CHOT, tatTai = null;
  DUONG.forEach((g, t) => {
    let viec = '';
    if (tatTai === null && t > 0) {
      const truoc = DUONG[t - 1];
      if (g > truoc && g <= MUC) { const sl = luat === 'them' && g >= 3 ? 2 : 1; mo.set(g, sl); viec = VIEC.ban(sl, g); }
      else if (g < truoc && mo.has(truoc)) { const sl = mo.get(truoc); chot += sl * MOI_VONG; mo.delete(truoc); viec = VIEC.mua(truoc); }
      else viec = VIEC.het;
    }
    const treo = () => -[...mo].reduce((a, [k, sl]) => a + sl * (g - k) * BUOC, 0);
    const lenh = [...mo].map(([k, sl]) => ({ k, sl, lo: sl * (g - k) * BUOC })), hd = lenh.reduce((a, x) => a + x.sl, 0);
    const lo = treo();
    if (tatTai === null && ((luat === 'tat' && t === 0) || t === dongTai || (luat === 'cat' && -lo >= NGUONG_CAT))) {
      chot += lo - hd * PHI; mo.clear(); tatTai = t; viec = VIEC.dong(hd);
      buoc.push({ t, g, viec, lenh: [], hd: 0, chot, treo: 0, tong: chot, dong: { lenh, lo, hd } });
      return;
    }
    if (tatTai !== null && t > tatTai) viec = VIEC.dung;
    buoc.push({ t, g, viec, lenh, hd, chot, treo: lo, tong: chot + lo });
  });
  return { buoc, tatTai, cuoi: buoc[buoc.length - 1] };
}

// Việc 2: 300 tháng đi ngang và 300 tháng một chiều, cùng một lưới, khác mức cắt lỗ.
export const SO_THANG = 300, NHIP = 600;
export const CAT = [0, 300, 100, 30];          // 0 là không cắt lỗ
export function duongThang(kieu, r) {
  const chieu = kieu === 'chieu' ? (r() < 0.5 ? -0.3 : 0.3) : 0, a = new Float64Array(NHIP + 1);
  let x = 0;
  for (let i = 1; i <= NHIP; i++) { x += kieu === 'ngang' ? -0.03 * x + 4 * normal(r) : chieu + 2.5 * normal(r); a[i] = x; }
  return a;
}
export function chayThang(d, cat) {
  const mo = new Uint8Array(2 * MUC + 1);       // chỉ số k + MUC; k > 0 là lệnh bán, k < 0 là lệnh mua
  let chot = 0, vong = 0, x = 0;
  const treo = () => { let s = 0; for (let k = -MUC; k <= MUC; k++) if (mo[k + MUC]) s -= k > 0 ? x - k * BUOC : k * BUOC - x; return s; };
  for (let i = 1; i < d.length; i++) {
    x = d[i];
    for (let k = 1; k <= MUC; k++) for (const s of [1, -1]) {
      const y = s * x, o = s * k + MUC;
      if (!mo[o] && y >= k * BUOC) mo[o] = 1;
      else if (mo[o] && y <= (k - 1) * BUOC) { mo[o] = 0; chot += MOI_VONG; vong++; }
    }
    if (cat && -treo() >= cat) return { tong: chot + treo() - mo.reduce((a, b) => a + b, 0) * PHI, vong, tat: i };
  }
  return { tong: chot + treo() - mo.reduce((a, b) => a + b, 0) * PHI, vong, tat: null };
}
const nho = new Map();
export function thu(kieu, cat) {
  const khoa = `${kieu}/${cat}`;
  if (!nho.has(khoa)) {
    const r = rng(kieu === 'ngang' ? 2101 : 2102), a = Array.from({ length: SO_THANG }, () => chayThang(duongThang(kieu, r), cat));
    const t = a.map((x) => x.tong);
    nho.set(khoa, { tb: mean(t), lo: t.filter((x) => x < 0).length, te: Math.min(...t), tat: a.filter((x) => x.tat !== null).length, vong: mean(a.map((x) => x.vong)) });
  }
  return nho.get(khoa);
}
// Trong 100 tháng, có bao nhiêu tháng một chiều thì lưới hết lãi.
export const hoaVon = (cat) => { const n = thu('ngang', cat).tb, c = thu('chieu', cat).tb; return n <= 0 ? 0 : c >= 0 ? 1 : n / (n - c); };
export const tronThang = (cat, chieu) => ((10 - chieu) * thu('ngang', cat).tb + chieu * thu('chieu', cat).tb) / 10;

// Lưới của bàn người học (src/sim/ban.js, tham số mặc định), trung vị 60 thị trường mô phỏng, lãi mỗi năm. Test tính lại.
export const LUOI_BAN = { ngang: 0.16, xuHuong: -0.31, soLan: 60 };
