// Chữ người học nhìn thấy trong dữ liệu chung phải dùng ngoặc cong “ ”, không dùng ngoặc thẳng.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const goc = new URL('../src/', import.meta.url);
test('dữ liệu chung không có ngoặc thẳng', () => {
  const tep = [...readdirSync(new URL('data/', goc)).filter((f) => f.endsWith('.js')).map((f) => `data/${f}`), 'ban/truong.js', 'ban/chu.js', 'ban/chu.en.js'];
  for (const f of tep) {
    const dong = readFileSync(new URL(f, goc), 'utf8').split('\n').findIndex((d) => !/^\s*(\/\/|import )/.test(d) && d.includes('"'));
    assert.equal(dong, -1, `${f}:${dong + 1}`);
  }
});
