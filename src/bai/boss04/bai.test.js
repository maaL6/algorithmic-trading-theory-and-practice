import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HAO, HO_SO, LENH, TRE, VONG, lai } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b, s = 1e-6) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);
const tb = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const von = (v, o) => ND.vong.find((x) => x.id === v).options.find((x) => x.id === o).von;
const chu = (v) => ND.vong.find((x) => x.id === v).text;

test('boss04: ba hồ sơ khớp với lời văn', () => {
  const EN = globalThis.__CHIN_EN__ === true, loi = chu('x04-ba-ho-so').replace(/\[\[\w+\|([^\]]+)\]\]/g, '$1');
  for (const h of HO_SO) for (const s of [EN ? new RegExp(`\\b${h.bo} (parameter )?sets`) : new RegExp(`${h.bo} bộ`), new RegExp(`${h.ten}[^.]*${Math.round(h.thu * 100)}%`)]) assert.match(loi, s);
  gan(120 * 100_000, -von('x04-ba-ho-so', 'an') * 1e6);
});

test('boss04: nhật ký mua đáy bán đỉnh', () => {
  const bao = tb(VONG.map((l) => l.ban - l.mua)), that = tb(VONG.map((l) => l.sauBan - l.sauMua));
  gan(bao - HAO, 1.3); gan(that, 0.54); gan(that - HAO, -0.5); gan(bao - that, 1.8); gan(bao - HAO - 0.5, 0.8);
  gan((that - HAO) * 60 * 3 * 0.1, von('x04-nhat-ky-dep', 'duyet-3')); gan((that - HAO) * 60 * 0.1, von('x04-nhat-ky-dep', 'duyet-1'));
});

test('boss04: hai bảng phí', () => {
  const x = 140e6 * 0.0003, y = 140e6 * 0.17 * 0.0015, xBot = 140e6 * 0.00028;
  gan(x, 42_000); gan(140e6 * 0.17, 23.8e6); gan(y, 35_700); gan(xBot, 39_200);
  gan((x - y) * 500, 3.15e6); gan((xBot - y) * 500, 1.75e6);
});

test('boss04: khớp hụt, 51 trên 100 nằm ngoài mức dao động thường', () => {
  const lech = Math.sqrt(100 * 0.66 * 0.34);
  assert.equal(Math.ceil(66 - 2 * lech), 57); assert.equal(Math.floor(66 + 2 * lech), 75);
  assert.ok((66 - 51) / lech > 3);
  gan(1000 * 10e6 * 0.001, 10e6); assert.equal(400 * 0.51, 204); gan(204 * 10_000, 2.04e6);
});

test('boss04: một lệnh gánh cả báo cáo', () => {
  const vang = LENH.find((l) => l.mua < 10_000);
  gan(lai(vang), 44.18e6); gan(35 - 44.2, -9.2, 1e-9);
  for (const l of LENH) assert.ok(Math.abs(l.mua * l.kl - 5e6) < 0.15e6, 'mỗi lệnh khoảng 5 triệu');
  assert.ok(vang.ban / vang.mua > 9.9);
});

test('boss04: độ trễ và trượt giá', () => {
  gan(TRE.reduce((s, [, v]) => s + v, 0), 2.3);
  gan(0.3 / 2, 0.15);
  gan(100 * 40_000, 4e6); assert.equal(von('x04-mot-giay', 'may-nhanh'), -(8 + 4)); assert.equal(von('x04-mot-giay', 'tru-truot'), -8);
  gan(0.7 * 60 * 3 * 0.1, 12.6); gan(45 * 3 * HAO * 0.1, -von('x04-qua-het', 'chinh-20'), 0.05);
});

test('boss04: vòng nào cũng chọn sai, dù là lỗi nhẹ nhất, thì phải thua', () => {
  const nhe = ND.vong.reduce((s, v) => s + Math.max(...v.options.filter((o) => !o.right).map((o) => o.von)), ND.von.dau);
  assert.ok(nhe < ND.von.dat, String(nhe));
});
