import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHO, CON, DIEM_PC, IDS, lai, laiNam, loiTheThat, nhieuVan, sut, tienCuaBan, TRONG, truotThem, van } from './mo-phong.js';
import { SEED } from './seed.js';
import { STEPS } from '../../data/steps.js';
import ND from './noi-dung.js';

const near = (a, b, tol, m = '') => assert.ok(Math.abs(a - b) <= tol, `${m} ${a} lệch ${b}`);
const v = van(SEED);

test('Bài 6: ván chọn sẵn, mỗi con hiện đúng tính nết ở đúng cửa', () => {
  const hs = Object.fromEntries(IDS.map((id) => [id, laiNam(v[id].hoSo)]));
  assert.ok(hs.tho > hs.rong && hs.rong > hs.seu && hs.seu > hs.rua && hs.rua > 0, 'hồ sơ đẹp dần ngược với sự thật');
  assert.ok(laiNam(v.tho.trong) < 0, 'Thỏ lỗ ở cửa 4 sau khi trừ phí');
  const ben = (id) => v[id].canh.filter((_, i) => i !== 4);
  assert.ok(ben('rong').reduce((s, x) => s + x, 0) / 8 < 0.1 && Math.min(...ben('rong')) < 0, 'Rồng đứng một mình');
  assert.ok(Math.min(...ben('rua')) > 0.6 * v.rua.canh[4] && Math.min(...ben('seu')) > 0.6 * v.seu.canh[4], 'Rùa và Sếu nằm trong vùng đều');
  assert.ok(laiNam(v.rong.ngoai) < 0 && laiNam(v.seu.ngoai) > 0 && laiNam(v.rua.ngoai) > 0, 'cửa 6 lộ Rồng');
  assert.ok(lai(v.seu.giay) > 0 && lai(v.seu.nho) < 0, 'Sếu chỉ lộ ở cửa 8'); assert.ok(lai(v.rua.nho) > 0);
  assert.ok(lai(v.rua.that) > 0); for (const id of ['tho', 'rong', 'seu']) assert.ok(lai(v[id].that) < 0, id);
});

test('Bài 6: số ghi trong hồ sơ và lời giải khớp mô hình', () => {
  near(CON.seu.that - CON.seu.gia, 0.7, 1e-9); near(truotThem('seu'), 0.7 * 3 * DIEM_PC, 1e-12);
  assert.equal(CON.tho.lenh, 8); for (const id of IDS) assert.ok(CON[id].lenh * TRONG >= 300, 'đủ 300 lệnh trong mẫu');
  for (const id of ['tho', 'rong', 'seu']) assert.ok(loiTheThat(id) <= 0, id); assert.ok(loiTheThat('rua') > 0);
  near(0.01 * Math.sqrt(42), 0.065, 0.001); // nhiễu của hai tháng, khoảng 6%
  assert.ok(sut(v.tho.trong) > 0);
});

test('Bài 6: tiền của bạn: chờ thì đứng yên, giao thì cộng đúng lãi lỗ', () => {
  const dung = tienCuaBan(v, [], CHO); assert.ok(dung.every(([, y]) => y === 100)); assert.equal(dung.length, 335);
  const rua = tienCuaBan(v, ['rua'], CHO); assert.equal(rua[CHO][1], 100); near(rua.at(-1)[1], 100 * (1 + lai(v.rua.that)), 1e-6);
  const nho = tienCuaBan(v, [], CHO, ['seu']); near(nho.at(-1)[1], 100 + 10 * lai(v.seu.nho), 1e-6);
  const chia = tienCuaBan(v, IDS, 0).at(-1)[1], rieng = IDS.map((id) => tienCuaBan(v, [id], 0).at(-1)[1]);
  near(chia, rieng.reduce((s, x) => s + x, 0) / 4, 1e-6);
  for (const m of [0, 42, 84]) for (let b = 0; b < 16; b++) for (const [, y] of tienCuaBan(v, IDS.filter((_, i) => b & (1 << i)), m, IDS)) assert.ok(y >= 50 && y <= 160, `ra ngoài khung hình: ${y}`);
  assert.ok(rieng[3] > 100 && rieng.slice(0, 3).every((x) => x < 100));
});

test('Bài 6: bảng 2.000 ván', () => {
  const k = nhieuVan();
  near(k.rong.c6, 0.15, 0.02); near(k.rong.c8, 0.033, 0.01); near(k.rua.c8, 0.38, 0.03); near(k.rua.loNam, 0.073, 0.02);
  near(k.dep, nhieuVan(20000, 5).dep, 0.012); assert.ok(k.dep > 0.03 && k.dep < 0.15);
  const k2 = nhieuVan(2000, 77); for (const id of IDS) near(k2[id].c8, k[id].c8, 0.04, id);
  assert.ok(k.rua.c8 > k.seu.c8 && k.seu.c8 > k.rong.c8 && k.rong.c8 > k.tho.c8);
});

test('Bài 6: bản đồ đủ chín bước, năm cửa là 4 tới 8 (Hình 02, tr. 17)', () => {
  assert.equal(STEPS.length, 9); assert.deepEqual(STEPS.filter((s) => s.gate).map((s) => s.n), [4, 5, 6, 7, 8]);
  assert.equal(300 / 2 / 12, 12.5); near(5 * 0.7, 3.5, 1e-9);
});

test('Bài 6: hàm kiểm', () => {
  assert.ok(ND.kiemVan({ cua: 6, qd: { 4: { tho: false, rua: true }, 5: {} }, nhay: 6, daNhay: [6] }));
  assert.ok(!ND.kiemVan({ cua: 3 })); assert.ok(!ND.kiemVan({ qd: { 3: {} } })); assert.ok(!ND.kiemVan({ qd: { 4: { tho: 1 } } }));
  assert.ok(ND.kiemPhieu('chia') && !ND.kiemPhieu('ca'));
});

test('Bài 6: cảnh giải thích: mỗi thuật toán dừng ở bước đầu tiên có số đo âm, cuối cảnh là vốn của mô phỏng', async () => {
  const { CUOI, DUNG, GIAY, khung, SO } = await import('./canh.js');
  for (const id of IDS) assert.equal([4, 6, 7, 8].find((g) => SO[id][g] < 0), DUNG[id], id);
  const [a, b] = [GIAY[0], GIAY[0] + GIAY[1]].map((t) => khung(t).con.map((c) => Math.round(c.o)));
  assert.deepEqual(a, [1, 4, 4, 4]); assert.deepEqual(b, [1, 1, 1, 9]);
  for (const id of IDS) near(CUOI[id], tienCuaBan(v, [id], 0).at(-1)[1], 1e-9);
  assert.equal(khung(GIAY.reduce((x, y) => x + y)).phien, 334);
});
