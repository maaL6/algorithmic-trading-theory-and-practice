// Tìm trong từ điển. Không phân biệt hoa thường, dấu tiếng Việt, gạch nối hay khoảng trắng: “stop loss” ra stop-loss, “ky quy” ra margin.
const phang = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^\p{L}\p{N}+/&]+/gu, ' ').trim();
const lien = (s) => s.replace(/ /g, '');

// ds: [{ k, ten, nghia }]. khoa: có tìm cả theo khóa hay không (khóa là tên gọi tiếng Việt cũ viết liền không dấu).
export const chuanBi = (ds, khoa) => ds.map((x) => ({
  ...x, tim: phang(x.ten), goi: [phang(x.ten), ...x.ten.split(/[(),]/).map(phang)], khoa: khoa ? x.k.toLowerCase() : '', ca: phang(x.nghia),
}));

// Thứ tự: đúng một tên gọi hay chữ viết tắt, tên bắt đầu bằng chữ đang gõ, tên có từ bắt đầu bằng chữ đó, tên có chứa, rồi tới phần nghĩa.
// Gõ từ ba ký tự trở xuống thì chỉ tính đầu từ, nếu không “LO” sẽ ra mọi từ có chữ “lo” nằm giữa.
export function timTu(ds, go) {
  const t = phang(go), l = lien(t), ngan = l.length <= 3;
  if (!t) return ds;
  const dauTu = (s) => ` ${s}`.includes(` ${t}`), co = (s) => (ngan ? dauTu(s) : s.includes(t));
  const hang = (x) => (x.goi.includes(t) ? 0 : x.tim.startsWith(t) ? 1 : dauTu(x.tim) ? 2 : !ngan && (lien(x.tim).includes(l) || x.khoa.includes(l)) ? 3 : co(x.ca) ? 4 : 5);
  return ds.map((x) => [hang(x), x]).filter(([h]) => h < 5).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
}
