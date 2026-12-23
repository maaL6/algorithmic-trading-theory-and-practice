import { test } from 'node:test';
import assert from 'node:assert/strict';
import ND from './noi-dung.js';
import { BA, GIO, GOI, NGUON, XOA, doi } from './du-lieu.js';
import { num } from '../../core/format.js';

const DIEM = 0.1; // triệu đồng mỗi điểm một hợp đồng
const vong = (id) => ND.vong.find((v) => v.id === id);
const mat = (v, id) => -vong(v).options.find((o) => o.id === id).von;
const khop = (v, id, tinh, e = 0.5) => assert.ok(Math.abs(mat(v, id) - tinh) <= e, `${v}/${id}: ghi ${mat(v, id)}, tính ra ${tinh}`);

test('boss03: tiền mua dữ liệu', () => {
  const [g1, g2, g3, g4] = GOI;
  assert.ok(g3.bc && g3.kn && !(g1.bc || g1.kn) && !g2.kn, 'chỉ G3 và G4 đủ cho hai điều kiện mua');
  khop('x03-goi-du-lieu', 'g1', g1.gia, 0); khop('x03-goi-du-lieu', 'g2', g2.gia + 4, 0); khop('x03-goi-du-lieu', 'g3', g3.gia, 0); khop('x03-goi-du-lieu', 'g4', g4.gia, 0);
  assert.equal(g4.gia - g3.gia, 12);
  const [cu, nhanh, hai] = NGUON;
  khop('x03-tieu-ba-trieu', 'thu-hai', hai.gia, 0); khop('x03-tieu-ba-trieu', 'nhanh', nhanh.gia + 6, 0); khop('x03-tieu-ba-trieu', 'khong', 6, 0); khop('x03-tieu-ba-trieu', 'ca-hai', nhanh.gia + hai.gia, 0);
  assert.ok(Math.abs(cu.tre - nhanh.tre - 0.75) < 1e-9);
});

test('boss03: ba ngày bị xóa và biên độ của HNX', () => {
  const p = XOA.map(doi);
  assert.deepEqual(p.map((x) => x.toFixed(1)), ['-9.4', '8.1', '-99.9']);
  assert.ok(p.every((x) => Math.abs(x) > 7) && Math.abs(p[0]) < 10 && p[1] < 10 && p[2] < -10);
  for (const x of p) assert.ok(vong('x03-loc-bay-phan-tram').text.includes(num(x, 1)), num(x, 1));
  khop('x03-loc-bay-phan-tram', 'giu', 100 * (1 - 0.955 ** 2));
});

test('boss03: ba nguồn giá', () => {
  assert.ok(BA.every(([, a, b]) => a === b && (a === null || a === 1248.2)));
  assert.deepEqual(BA.filter(([, a]) => a === null).map(([p]) => p), ['10:07', '10:09']);
  assert.ok(BA.every(([, , , c], i) => i === 0 || c < BA[i - 1][3]));
  const cuoi = BA.at(-1)[3];
  assert.equal(((2 * 1248.2 + cuoi) / 3).toFixed(1), '1246.7');
  khop('x03-hai-ban-sao', 'c', (1248.2 - 1243) * 4 * DIEM, 0.1); khop('x03-hai-ban-sao', 'a-b', 35 * 4 * DIEM, 1e-9); khop('x03-hai-ban-sao', 'cho', 35 * 4 * DIEM, 1e-9); khop('x03-hai-ban-sao', 'tb', 15 * 4 * DIEM, 1e-9);
});

test('boss03: các khoản mất còn lại, và làm đúng hết thì thắng', () => {
  assert.equal(GIO.length, 5);
  khop('x03-khoi-dong-lai', 'mua', 20 * 6 * DIEM, 1e-9); khop('x03-khoi-dong-lai', 'ban', 10 * 3 * DIEM, 1e-9); khop('x03-khoi-dong-lai', 'gui-het', 20 * 4 * DIEM, 1e-9);
  khop('x03-bi-tu-choi', 'cho', 5 * 2 * DIEM, 1e-9); khop('x03-bi-tu-choi', 'goi-lai', 50 * 2 * DIEM, 1e-9); khop('x03-bi-tu-choi', 'khoa-hai', 65 * 2 * DIEM, 1e-9);
  khop('x03-o-dia-day', 'bao-cao', 1 + 3, 0);
  assert.equal(ND.vong.reduce((s, v) => s + v.options.find((o) => o.right).von, ND.von.dau), 94);
});
