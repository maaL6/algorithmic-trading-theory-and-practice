import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HAN, haiNam, KIEU, THU_TU, tinh, TOT, VIEC } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';
import { normal, rng } from '../../core/rng.js';

const hoanVi = (ds) => (ds.length < 2 ? [ds] : ds.flatMap((x, i) => hoanVi([...ds.slice(0, i), ...ds.slice(i + 1)]).map((r) => [x, ...r])));
const cat = (kieu) => { // mọi cách chơi hợp lệ: mọi thứ tự của mọi tập con đủ để chạy được
  const out = [];
  for (let m = 0; m < 32; m++) for (const t of hoanVi(THU_TU.filter((_, i) => m & (1 << i)))) if (tinh(t, kieu).duChay) out.push(t);
  return out;
};

test('Bài 4: năm việc cộng đúng 26 tuần, làm thuật toán trước thì không phải làm lại', () => {
  assert.equal(THU_TU.reduce((s, v) => s + VIEC[v].tuan, 0), HAN);
  const r = tinh(['tt', 'kho', 'api', 'gia', 'so'], 'ps');
  assert.equal(r.tong, 26); assert.equal(r.lamLai, 0);
  assert.equal(tinh(TOT.quy, 'quy').tong, 25);
});

test('Bài 4: làm trước khi biết thuật toán thì phải làm lại đúng số tuần đã nói', () => {
  assert.equal(tinh(['api', 'tt', 'gia', 'kho', 'so'], 'ps').lamLai, 2);
  assert.equal(tinh(['kho', 'tt', 'gia', 'api', 'so'], 'ps').lamLai, 7);
  assert.equal(tinh(['so', 'tt', 'gia', 'api', 'kho'], 'ps').lamLai, 0);
  const d = tinh(['deu'], 'ps');
  assert.equal(d.lamLai, 11); assert.equal(d.tong, 37); assert.ok(d.duChay);
  // cổ phiếu theo quý: giá thời gian thực luôn thừa 4 tuần, làm trước hay sau cũng vậy
  assert.equal(tinh(['gia', 'tt', 'api'], 'quy').lamLai, 4); assert.equal(tinh(['tt', 'gia', 'api'], 'quy').lamLai, 4);
  assert.equal(tinh(['kho'], 'quy').khoi[0].loai, 'lam', 'chưa rõ thuật toán thì chưa được lộ');
  assert.equal(tinh(['gia'], 'quy').khoi[0].loai, 'lam');
});

test('Bài 4: chưa có thuật toán hay API thì chưa chạy được', () => {
  assert.ok(!tinh(['api', 'gia', 'kho', 'so'], 'ps').duChay); assert.ok(!tinh(['tt', 'gia'], 'ps').duChay);
  assert.ok(!tinh(['tt', 'api'], 'ps').duChay); assert.ok(tinh(['tt', 'api'], 'quy').duChay);
});

test('Bài 4: đường "thuật toán trước, đủ việc" thật sự là cách nhiều tiền nhất, xét mọi cách chơi', () => {
  for (const k of ['ps', 'quy']) {
    const ds = cat(k), tot = haiNam(tinh(TOT[k], k), k).tien;
    for (const t of ds) assert.ok(haiNam(tinh(t, k), k).tien <= tot + 1e-9, `${k} ${t}`);
    const het = ds.map((t) => haiNam(tinh(t, k), k).duong.map((p) => p[1])).flat();
    assert.ok(Math.min(...het) >= -30 && Math.max(...het) <= 60, `đường vốn phải nằm trong khung hình: ${Math.min(...het)} tới ${Math.max(...het)}`);
    assert.ok(Math.max(...ds.map((t) => tinh(t, k).tong)) <= 39);
  }
});

test('Bài 4: bỏ cơ sở dữ liệu và log lệnh thì dẫn trước tới tuần 60 rồi thua sau hai năm', () => {
  for (const [k, t] of [['ps', ['tt', 'api', 'gia']], ['quy', ['tt', 'api']]]) {
    const a = haiNam(tinh(t, k), k), b = haiNam(tinh(TOT[k], k), k);
    assert.ok(a.truocDoi > b.truocDoi && a.tien < b.tien, k);
  }
  const tot = haiNam(tinh(TOT.ps, 'ps'), 'ps');
  assert.equal(tot.sua, 6); assert.equal(tot.tien, 47.4); // 34 × 0,7 − 6 × 0,5 + 38 × 0,7
  assert.equal(haiNam(tinh(['tt', 'api', 'gia', 'kho'], 'ps'), 'ps').sua, 23);
  assert.equal(haiNam(tinh(['tt', 'api', 'gia', 'so'], 'ps'), 'ps').sua, 13);
  assert.equal(haiNam(tinh(['tt', 'api'], 'quy'), 'quy').sua, 33);
});

test('Bài 4: giá cắt lên đường trung bình 20 ngày chừng một hai lần mỗi tháng (câu b04-ban-chua-lap-trinh)', () => {
  const r = rng(9), N = 400;
  let lan = 0;
  for (let i = 0; i < N; i++) {
    const g = [0]; for (let k = 1; k < 270; k++) g.push(g[k - 1] + normal(r));
    const tren = (k) => g[k] > g.slice(k - 19, k + 1).reduce((s, x) => s + x, 0) / 20;
    for (let k = 21; k < 270; k++) if (tren(k) && !tren(k - 1)) lan++;
  }
  const thang = lan / N / 12;
  assert.ok(thang > 1 && thang < 2, `${thang} lần mỗi tháng`);
});

test('Bài 4: hàm kiểm', () => {
  assert.ok(ND.kiemVan({ xong: [['deu'], ['tt', 'api']], dang: ['kho'] }));
  assert.ok(ND.kiemVan({ xong: [['api', 'tt', 'gia']], dang: undefined }));
  assert.ok(!ND.kiemVan({ xong: [['tt', 'tt']] })); assert.ok(!ND.kiemVan({ dang: ['deu', 'tt'] })); assert.ok(!ND.kiemVan({ dang: ['x'] }));
  assert.equal(KIEU.ps.canGia, true);
});

test('Bài 4: cảnh khớp mô phỏng', () => {
  const [a, b, c] = [6, 10.5, 16].map(C.khung);
  assert.deepEqual([C.GIAY.reduce((x, y) => x + y), a.tuan, b.tuan, c.tuan], [16, HAN, C.SAU.tong, C.TRUOC.tong]);
  assert.deepEqual([C.SAU.tong, C.SAU.lamLai, C.TRUOC.tong, C.TRUOC.lamLai], [37, 11, 26, 0]);
  assert.deepEqual(a.phan.map((p) => p.hong), [true, true, true, false]);
  for (const k of [b, c]) for (const p of k.phan) assert.deepEqual([p.day, p.len, p.hong], [1, 1, false]);
});
