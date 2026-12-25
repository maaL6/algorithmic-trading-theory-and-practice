import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cho, LUAT, saiCua, THU } from './mo-phong.js';
import ND from './noi-dung.js';
import { TERMS } from '../../data/glossary.js';
import { num } from '../../core/format.js';

test('b07: tám thư chia đều hai chỗ, có đủ kết quả đúng và sai', () => {
  assert.deepEqual(THU.map(cho), ['lenh', 'lai', 'lenh', 'lai', 'lenh', 'lai', 'lai', 'lenh']);
  for (const t of THU.slice(1)) assert.ok(t.dung && t.sai, `thư ${t.id}`);
});
test('b07: ba luật nghe hợp lý đều xếp nhầm, chỉ một luật đúng cả tám', () => {
  assert.deepEqual(saiCua('dat'), [1, 6, 8]);
  assert.deepEqual(saiCua('lon'), [4, 8]);
  assert.deepEqual(saiCua('re'), [1, 2, 8]);
  assert.deepEqual(LUAT.filter((l) => !saiCua(l.id).length).map((l) => l.id), ['chot']);
});
test('b07: chữ trong email đúng với dấu hiệu mà hai luật bẫy dựa vào', () => {
  const EN = globalThis.__CHIN_EN__, dat = EN ? /\bplac(e|ing)\b/i : /đặt/i, re = EN ? /cheap|drops less|keep the difference/i : /rẻ|đỡ rơi|(?<!\p{L})ăn /iu;
  for (const t of THU) { assert.equal(dat.test(t.chu), t.dat, `email ${t.id}, dat`); assert.equal(re.test(t.chu), t.re, `email ${t.id}, re`); }
});
test('b07: lời chữ trong thư chỉ gắn thuật ngữ có thật', () => {
  for (const t of THU) for (const [, k] of t.chu.matchAll(/\[\[(\w+)\|/g)) assert.ok(k in TERMS, k);
});
test('b07: luật đúng không nằm ở đầu hay cuối danh sách', () => { const i = LUAT.findIndex((l) => l.id === 'chot'); assert.ok(i > 0 && i < LUAT.length - 1); });
test('b07: số trong thư khớp trường sl', () => {
  for (const t of THU) if (t.sl) assert.ok(t.chu.includes(num(t.sl)), `thư ${t.id}`);
});
test('b07: câu vốn nhỏ', () => {
  const cp = 50e6 / 25_000;
  assert.equal(cp, 2000); assert.ok(cp / 3e6 < 0.001); assert.equal(cp / 20, 100);
});
test('b07: ván chơi do bài ghi ra thì đọc lại được', () => {
  assert.ok(ND.kiemVan({ den: 2, giao: [] })); assert.ok(ND.kiemVan({ den: 9, giao: Array(7).fill({ n: 'lai', c: true }), luat: ['dat', 'chot'] }));
  assert.ok(!ND.kiemVan({ den: 1 })); assert.ok(!ND.kiemVan({ giao: [{ n: 'x', c: true }] }));
});
test('b07: cảnh giải thích: cuối mỗi bước thư nằm đúng khay của luật, luật cuối đúng cả tám', async () => {
  const { GIAY, khung, THEO } = await import('./canh.js');
  let t = 0;
  THEO.forEach((id, i) => {
    t += GIAY[i]; const k = khung(t), l = LUAT.find((x) => x.id === id);
    assert.deepEqual(k.thu.map((e) => e.o), THU.map((e) => (l.xep(e) === 'lenh' ? 1 : -1)));
    assert.deepEqual(k.thu.filter((e) => e.nham).map((e) => e.id), saiCua(id)); assert.ok(k.cham); assert.equal(k.sai, saiCua(id).length);
  });
  assert.equal(khung(t).sai, 0);
});
