// Kiểm bản đã đóng gói trong dist/: bản tiếng Anh không sót chữ Việt, bản tiếng Việt không lẫn bản Anh. Chạy sau npm run build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url), doc = (f) => readFileSync(new URL(f, dist), 'utf8');
const co = existsSync(new URL('en.js', dist)) && existsSync(new URL('vi.js', dist));
const VIET = /[ăâđêôơưàằầèềìòồờùừỳáắấéếíóốớúứýảẳẩẻểỉỏổởủửỷãẵẫẽễĩõỗỡũữỹạặậẹệịọộợụựỵ]/i;
// esbuild viết chữ có dấu thành \uXXXX hoặc để nguyên, tùy cài đặt: đổi hết về chữ rồi mới tìm.
const chu = (s) => s.replace(/\\u\{([0-9a-f]+)\}|\\u([0-9a-f]{4})|\\x([0-9a-f]{2})/gi, (_, a, b, c) => String.fromCodePoint(parseInt(a ?? b ?? c, 16)));

test('bản tiếng Anh đã đóng gói không còn chữ Việt nào ngoài những chỗ cố ý', { skip: !co && 'chưa đóng gói' }, () => {
  // Tên bài và tên chương có cả hai thứ tiếng trong một bảng dữ liệu, bản tiếng Anh chỉ hiện tên tiếng Anh (thu-trang.mjs kiểm trên trang).
  let s = chu(doc('en.js')).replace(/Tiếng Việt|đội lái|“và”/g, '');
  const bang = readFileSync(new URL('../src/data/lessons.js', import.meta.url), 'utf8');
  for (const [, x] of bang.matchAll(/\[(?:\d+|'[IVX]+'), '([^']+)', /g)) s = s.replaceAll(`"${x}"`, '""').replaceAll(`'${x}'`, "''");
  // Chú thích và docstring của khung chạy Python nằm trong chuỗi mã, người học không thấy.
  const may = readFileSync(new URL('../src/py/may.js', import.meta.url), 'utf8');
  for (const m of may.matchAll(/^\s*"""([\s\S]*?)"""|\s(?:#|\/\/)\s([^\n]*)$/gm)) for (const d of (m[1] ?? m[2]).split('\n')) if (d.trim()) s = s.replaceAll(d.trim(), '');
  const loi = [...s.matchAll(new RegExp(`[^"'\`\\n]{0,40}${VIET.source}[^"'\`\\n]{0,40}`, 'gi'))].map((m) => m[0]);
  // Mã xử lý chữ có dấu (tìm trong từ điển, tô màu code) không phải chữ hiện ra.
  const that = loi.filter((x) => !/replace\(\/đ\/g|À-ỹ/.test(x));
  assert.equal(that.length, 0, `${that.length} chỗ, ví dụ:\n${that.slice(0, 40).join('\n')}`);
  assert.ok(/<html lang="en"/.test(doc('index.html')));
  assert.ok(!VIET.test(doc('index.html')), 'index.html còn chữ Việt');
});
test('bản đóng gói mới hơn mã nguồn chính', { skip: !co && 'chưa đóng gói' }, () => {
  for (const f of ['vi.js', 'en.js']) assert.ok(statSync(new URL(f, dist)).mtimeMs >= statSync(new URL('../src/main.jsx', import.meta.url)).mtimeMs, `${f} cũ hơn src/main.jsx, hãy chạy npm run build`);
});
