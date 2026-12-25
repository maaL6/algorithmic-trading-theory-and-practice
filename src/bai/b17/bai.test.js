import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chayPhien, DICH, HAT, KHONG_CHAN, motVong, MUC, PHI, PHIEN, PHIEU, SO_PHIEN, trungBinh } from './mo-phong.js';
import { HIEN_NAY } from '../../data/hien-nay.js';
import ND from './noi-dung.js';

const gan = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} khác ${b}`);
const N = KHONG_CHAN;

test('b17: phí một vòng khớp số liệu hiện nay', () => {
  assert.equal(HIEN_NAY['tong-phi-phai-sinh-mot-vong'].so, PHI);
  gan(motVong(0.1), -0.23, 1e-9); gan(motVong(0.6), 0.77, 1e-9); gan(motVong(2), 3.57, 1e-9);
});

test('b17: tỷ lệ khớp trong mô phỏng đúng bằng A × e^(−k × d)', () => {
  for (const [l, d] of [['em', 0.1], ['em', 0.6], ['dong', 1]]) {
    const c = PHIEN[l], lyThuyet = 2 * 240 * c.A * Math.exp(-c.k * d), t = trungBinh(l, d, N);
    gan(t.khop, lyThuyet, lyThuyet * 0.03);
    gan(t.ho, lyThuyet * (d - PHI / 2) - (t.om * PHI) / 2, 0.5);
  }
});

test('b17: phiên êm, chỉ phiếu 0,1 điểm bị lỗ, vùng tốt nhất quanh 0,5–0,6', () => {
  const t = Object.fromEntries(Object.entries(PHIEU).map(([k, d]) => [k, trungBinh('em', d, N)]));
  assert.ok(t.sat.tong < 0 && t.vua.tong > 0 && t.xa.tong > 0 && t.ratxa.tong > 0);
  assert.ok(t.sat.khop > t.vua.khop && t.vua.khop > t.xa.khop && t.xa.khop > t.ratxa.khop);
  const tot = MUC.reduce((a, d) => (trungBinh('em', d, N).tong > trungBinh('em', a, N).tong ? d : a));
  assert.ok(tot === 0.5 || tot === 0.6, `tốt nhất ở ${tot}`);
  assert.ok(PHI / (2 * PHIEU.vua) > 2 / 3, 'hơn hai phần ba khoảng hở là phí');
  // Mức 2 điểm: phần lớn phiên không khớp lần nào.
  let trong = 0;
  for (let i = 0; i < SO_PHIEN; i++) if (chayPhien('em', 2, N, 1000 + i).khop === 0) trong++;
  assert.ok(trong > SO_PHIEN / 2, `${trong}`);
});

test('b17: phiên giật mạnh lãi nhất ở khoảng 1–1,5 và 0,1 thì lỗ; khung trục y đủ chứa', () => {
  // Lãi kỳ vọng tỷ lệ với e^(−k × d) × (2d − phí), lớn nhất ở d = phí ÷ 2 + 1 ÷ k.
  gan(PHI / 2 + 1 / PHIEN.em.k, 0.55, 0.01); gan(PHI / 2 + 1 / PHIEN.dong.k, 1.215, 0.01);
  const v = MUC.map((d) => trungBinh('dong', d, N).tong), tot = MUC[v.indexOf(Math.max(...v))];
  assert.ok(tot >= 1 && tot <= 1.5, `tốt nhất ở ${tot}`);
  assert.ok(v[0] < 0 && Math.min(...v) > -40 && Math.max(...v) < 80);
});

test('b17: phiên một chiều, mức chào nào cũng lỗ và trần càng thấp càng lỗ ít', () => {
  for (const d of MUC) assert.ok([N, 10, 3].every((t) => trungBinh('chieu', d, t).tong < 0), `mức ${d}`);
  // Chỉ những mức đạt chỉ tiêu mới sang được phiên này.
  const duoc = MUC.filter((d) => trungBinh('em', d, N).tong >= DICH);
  assert.deepEqual(duoc, [0.4, 0.5, 0.6, 0.7, 0.8]);
  for (const d of duoc) {
    const [a, b, c] = [N, 10, 3].map((t) => trungBinh('chieu', d, t).tong);
    assert.ok(a < b && b < c && c > 0.5 * b && a < 1.3 * b, `mức ${d}: ${a} ${b} ${c}`);
  }
  assert.equal(PHIEN.chieu.mua / PHIEN.chieu.ban, 4); // bốn khách mua một khách bán
  const x = chayPhien('chieu', 0.6, N, HAT.chieu, true);
  assert.ok(x.om < 0 && x.gia > 0 && x.ban > x.mua);
  gan(x.dau.ho[240] + x.dau.treo[240], x.tong, 1e-9);
});

test('b17: phiên đem ra xem cùng dấu với trung bình ở bốn mức phiếu', () => {
  for (const d of [0.1, 0.3, 0.6]) assert.equal(Math.sign(chayPhien('em', d, N, HAT.em).tong), Math.sign(trungBinh('em', d, N).tong));
  for (const t of [N, 10, 3]) assert.ok(chayPhien('chieu', 0.6, t, HAT.chieu).tong < 0);
});

test('b17: số trong câu vận dụng', () => {
  gan(80 * (0.3 - 0.43), -10.4, 1e-9);
  gan(80 * 0.3, 24, 1e-9); gan(80 * 0.43, 34.4, 1e-9);
  assert.equal(25_050 - 24_950, 100);
});

test('b17: ván chơi lưu lại được và rác bị từ chối', () => {
  assert.ok(ND.kiemVan({ em: [1, 5, 10], giu: 5, chieu: [999, 3] }) && ND.kiemVan({ em: [20] }));
  for (const x of [{ em: [] }, { em: [0] }, { em: [1], giu: 0.5 }, { chieu: [7] }]) assert.ok(!ND.kiemVan(x));
});

test('b17: cảnh lấy đúng khoảng cách, phí và phiên một chiều của mô phỏng', async () => {
  const C = await import('./canh.js'), [a, b, c] = C.GIAY, s = C.so();
  gan(C.khung(a).con, motVong(0.6), 1e-9); gan(C.khung(a + b).con, motVong(0.1), 1e-9); assert.equal(C.khung(a + b + c).phut, 240);
  gan(s.xa.tong, trungBinh('em', 0.6, N).tong, 1e-9); gan(s.sat.tong, trungBinh('em', 0.1, N).tong, 1e-9);
  assert.equal(s.chieu.om, -30); gan(s.chieu.dau.ho[240] + s.chieu.dau.treo[240], s.chieu.tong, 1e-9);
});
