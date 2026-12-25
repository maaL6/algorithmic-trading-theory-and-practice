import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BAN_DAU, DIEM, HAN, KHOI, MOI_BAN, chayPhien, ghep, namPhien, xacSuatLech } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

const gan = (a, b, s) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);

test('b53: 77 trong 100 phiên lệch, xác suất đúng khoảng 79%', () => {
  const k = namPhien(0.9, 'tin');
  assert.equal(k.lech, 77);
  gan(xacSuatLech(0.9), 0.786, 0.001);
  gan(namPhien(0.9, 'tin', 20000).lech / 20000, xacSuatLech(0.9), 0.01);
  assert.equal(xacSuatLech(1), 0);
  gan(1 - xacSuatLech(0.9), 0.2, 0.02); // chừng một phần năm số phiên vừa khít
  // Hụt mua và hụt bán bù nhau khi cộng cả trăm phiên: tổng gần 0 so với tổng giá trị tuyệt đối.
  assert.ok(Math.abs(k.tong) < 0.2 * k.qua, `${k.tong} so với ${k.qua}`);
  const en = globalThis.__CHIN_EN__ === true, s = readFileSync(new URL(`./index${en ? '.en' : ''}.jsx`, import.meta.url), 'utf8');
  assert.equal(s.match(en ? /77 out of 100 sessions/g : /77 trong 100 phiên/g).length, 4);
});

test('b53: đọc tài khoản thì hết lệch, khớp càng tốt thì lệch càng ít', () => {
  for (const p of [0.8, 0.9, 0.99, 1]) {
    const k = namPhien(p, 'doc');
    assert.equal(k.lech, 0);
    for (let i = 0; i < 100; i++) assert.ok(chayPhien(i, p, 'doc').lechMax <= 1);
  }
  let truoc = 1;
  for (let p = 80; p <= 100; p++) { const x = xacSuatLech(p / 100); assert.ok(x < truoc); truoc = x; }
  assert.equal(namPhien(1, 'tin').lech, 0);
  assert.ok(namPhien(0.95, 'tin').lech > 60 && namPhien(0.99, 'tin').lech > 20, 'khớp tốt hơn chỉ làm nhẹ đi');
  assert.equal(10 * DIEM, 1e6, 'lệch 10 điểm là 1 triệu đồng một hợp đồng');
});

test('b53: ghép bốn khối', () => {
  assert.equal(ghep(BAN_DAU).dat, false);
  assert.equal(ghep('pppp').tuan, 7);
  assert.equal(ghep('sssp').tuan, 2);
  assert.equal(ghep('ppsp').tuan, 7);
  const dat = MOI_BAN.filter((m) => ghep(m).dat);
  assert.equal(dat.length, 6);
  assert.ok(dat.every((m) => m[3] === 'p'), 'bản nào đạt cũng phải tự viết khối gửi lệnh');
  // Bản đúng tài khoản mà trễ hạn chỉ có hai, đúng hai câu giải thích trên màn hình.
  assert.deepEqual(MOI_BAN.filter((m) => ghep(m).khop && !ghep(m).kip), ['ppsp', 'pppp']);
  assert.ok(MOI_BAN.filter((m) => !ghep(m).khop).every((m) => ghep(m).kip), 'không có bản vừa lệch vừa trễ, nên không cần câu giải thích riêng');
  assert.equal(KHOI.length, 4); assert.equal(HAN, 6);
  assert.deepEqual(KHOI.map((k) => [k.id, k.tuan]), [['gia', 1], ['thu', 3], ['tin', 1], ['lenh', 2]]);
  for (const k of KHOI) assert.ok(k.ten && k.san && k.py, k.id);
});

test('b53: ván đang chơi', () => {
  assert.ok(ND.kiemVan({ phien: 3, tram: true, p: 95, cach: 'doc', thuDoc: true, ghep: 'sp-p', nop: ['ssss', 'sssp'] }));
  assert.ok(!ND.kiemVan({ ghep: 'xxxx' }) && !ND.kiemVan({ p: 50 }) && !ND.kiemVan({ la: 1 }));
});

test('b53: cảnh kể đúng phiên đầu, tin thì lệch, đọc tài khoản thì về 0', () => {
  const [a, b, c] = [6, 10.5, 16.5].map(C.khung);
  assert.deepEqual([a.nghi, a.that, chayPhien(0).sau[0]], [0, 1, 1]);
  assert.deepEqual([b.nghi, b.that], [0, chayPhien(0).cuoi]); assert.notEqual(b.that, 0);
  assert.deepEqual([c.nghi, c.that, chayPhien(0, 0.9, 'doc').cuoi], [0, 0, 0]);
  assert.equal(C.LECH, 77); assert.equal(namPhien(0.9, 'doc').lech, 0);
});
