import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../src/data/questions.js';
import { STEPS, SIDE, viTriChuong } from '../src/data/steps.js';
import { baiCua, CHUONG, LESSONS, readyLessons } from '../src/data/lessons.js';
import { EX, kellyInvest, tradeOrder, typicalPath, typicalReturn } from '../src/sim/kelly.js';
import { maxDrawdown } from '../src/core/stats.js';
import { rng } from '../src/core/rng.js';
import { ERRATA, TYPOS } from '../src/data/dinh-chinh.js';
import { TERMS } from '../src/data/thuat-ngu.js';
import { GATES } from '../src/sim/sample-desks.js';

const EN = globalThis.__CHIN_EN__ === true;

const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} lệch ${b}`);

test('Đủ 64 bài, mỗi bài nằm đúng một chỗ trên sơ đồ hoặc chương đi kèm', () => {
  assert.equal(LESSONS.length, 64);
  const all = [...STEPS, ...SIDE].flatMap((s) => s.lessons).sort((a, b) => a - b);
  assert.deepEqual(all, LESSONS.map((l) => l.id));
});

test('Đủ 12 chương theo thứ tự sách, chương nào cũng ghi chỗ của nó trên sơ đồ', () => {
  assert.deepEqual(CHUONG.map((c) => c.so), ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']);
  assert.deepEqual(CHUONG.flatMap(baiCua), LESSONS.map((l) => l.id));
  assert.equal(viTriChuong('III'), EN ? 'Steps 2 and 3 of the nine' : 'Bước 2 và 3 trong 9 bước');
  for (const c of CHUONG) {
    assert.ok(viTriChuong(c.so), c.so);
    const tren = [...STEPS, ...SIDE].filter((s) => s.chapter === c.so).flatMap((s) => s.lessons).sort((a, b) => a - b);
    assert.deepEqual(tren, baiCua(c), `chương ${c.so}`);
  }
});

test('Trang của các bài nối tiếp, không chồng nhau', () => {
  for (let i = 1; i < LESSONS.length; i++) assert.ok(LESSONS[i].from > LESSONS[i - 1].to - 1, `bài ${LESSONS[i].id}`);
});

test('Mỗi bài đã mở có 2–3 câu, mỗi câu đúng một đáp án, phương án nào cũng có lời giải', () => {
  const ids = new Set();
  for (const l of readyLessons) {
    const qs = QUESTIONS[l.id];
    assert.ok(qs.length >= 2 && qs.length <= 3, `bài ${l.id}`);
    for (const q of qs) {
      assert.ok(!ids.has(q.id)); ids.add(q.id);
      assert.equal(q.options.filter((o) => o.right).length, 1, q.id);
      assert.equal(new Set(q.options.map((o) => o.id)).size, q.options.length);
      for (const o of q.options) assert.ok(o.text && o.why?.length > 30, `${q.id}/${o.id}`);
    }
  }
});

test('Bài 2: các con số trong câu hỏi', () => {
  const loss = 0.46;
  near(995 * loss ** 6 * 0.54, 5, 0.3); // số chuỗi thua từ 6 lệnh trong 1.000 lệnh
  near((0.6 * 1 - 0.4 * 2) * 5000, -1000, 1e-9); // triệu đồng
  const sd = Math.sqrt(0.6 * 1 + 0.4 * 4 - 0.04) * Math.sqrt(5000);
  assert.ok(sd * 4 < 1000, 'lỗ gần như chắc chắn: 4 độ lệch chuẩn vẫn chưa chạm 0');
});

test('Bài 45: các con số trong câu hỏi và lời giải', () => {
  const g40 = 0.6 * Math.log(1.4) + 0.4 * Math.log(0.6);
  near(g40 * 100, -0.24, 0.006);
  near(Math.exp(300 * g40), 0.48, 0.005);
  near(kellyInvest(0.49, 0.0184, 0.02), 1.13, 0.005);
  near(kellyInvest(0.45, 0.02, 0.02), -5, 1e-9);
  near(1.1 * 0.908, 0.9988, 1e-9);
  near(1 / 0.17, 5.9, 0.03); // ký quỹ 17%
  assert.ok(maxDrawdown(typicalPath(2.17)).mdd > maxDrawdown(typicalPath(1.09)).mdd * 1.5);
  assert.ok(typicalReturn(2.17) > typicalReturn(2.1) && typicalReturn(2.17) > typicalReturn(2.25));
});

test('Cược 40%: khoảng 3 trong 10 người có lúc còn dưới 5% vốn trong 50 lần đầu', () => {
  const r = rng(404);
  let low = 0;
  for (let i = 0; i < 20000; i++) {
    let v = 1, min = 1;
    for (let k = 0; k < 50; k++) { v *= r() < 0.6 ? 1.4 : 0.6; if (v < min) min = v; }
    low += min < 0.05;
  }
  near(low / 20000, 0.3, 0.02);
});

test('Bàn điển hình có mức sụt sát trung vị của nhiều thứ tự lệnh khác', () => {
  const levels = [1, 1.09, 2.17];
  const all = levels.map(() => []);
  for (let seed = 1; seed <= 300; seed++) {
    const order = tradeOrder(seed);
    levels.forEach((L, i) => {
      let v = 1, top = 1, worst = 0;
      for (const w of order) { v *= w ? 1 + EX.win * L : 1 - EX.loss * L; if (v > top) top = v; else worst = Math.max(worst, 1 - v / top); }
      all[i].push(worst);
    });
  }
  levels.forEach((L, i) => near(maxDrawdown(typicalPath(L)).mdd, all[i].sort((a, b) => a - b)[150], 0.025));
});

test('Đính chính: đủ các ô, có ba chỗ đã biết trước, và tính lại vài con số', () => {
  for (const e of ERRATA) { assert.ok(e.page && e.wrong && e.why && e.use, e.page); assert.ok(LESSONS.some((l) => l.id === e.lesson)); }
  for (const t of TYPOS) assert.ok(t.page && t.wrong && t.use);
  for (const p of EN ? ['54', '107', '190'] : ['67', '112', '241, 242']) assert.ok(ERRATA.some((e) => e.page === p), p);
  // Mỗi mục phải ghi đúng bài chứa trang đó.
  for (const e of ERRATA) {
    const l = LESSONS.find((x) => x.id === e.lesson), pages = e.page.split(', ').map(Number);
    assert.ok(pages.some((p) => p >= l.from && p <= l.to), `tr. ${e.page} không thuộc bài ${e.lesson}`);
  }
  near(0.7 / 1000, 0.0007, 1e-9); near(0.7 / 1400, 0.0005, 1e-9);
  near(0.7 / (1000 * 0.2), 0.0035, 1e-9); near(0.7 / (1400 * 0.2), 0.0025, 1e-9);
  near(1 - (1 - 0.00024) ** 250, 0.06, 0.005);
  near(1040 / 2000, 0.52, 1e-9); near(1040 / 20, 52, 1e-9);
  near((3 + 1) / (3 + 4), 0.571, 0.001);
  near(1 / 0.13, 7.7, 0.05); near(1 / 0.17, 5.9, 0.05);
  near(1275 / 950 * 965, 1295, 1);
});

test('Thuật ngữ gắn trong chữ đều có giải thích', () => {
  const text = JSON.stringify([STEPS, QUESTIONS, GATES]);
  const keys = [...text.matchAll(/\[\[(\w+)\|/g)].map((m) => m[1]);
  assert.ok(keys.length > 5);
  for (const k of keys) assert.ok(TERMS[k], k);
  // Phương án trả lời nằm trong nút bấm nên không được chứa thuật ngữ bấm được.
  for (const q of Object.values(QUESTIONS).flat()) for (const o of q.options) assert.ok(!(o.text + o.why).includes('[['), `${q.id}/${o.id}`);
});
