import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addCard, answerCard, gradeReview, dueCards, dayKey, addDays } from '../src/core/srs.js';
import { emptyState, serialize, parseImport } from '../src/core/state.js';
import { shuffled } from '../src/core/rng.js';
import { planFor } from '../src/core/plan.js';

test('Câu sai quay lại sau 1, 3 rồi 7 ngày, xong thì nghỉ', () => {
  let s = addCard({}, 'b02-q1', '2026-12-23');
  assert.equal(s['b02-q1'].due, '2026-12-24');
  assert.deepEqual(dueCards(s, '2026-12-23'), []);
  assert.deepEqual(dueCards(s, '2026-12-24'), ['b02-q1']);
  s = answerCard(s, 'b02-q1', true, '2026-12-24');
  assert.equal(s['b02-q1'].due, '2026-12-27');
  s = answerCard(s, 'b02-q1', true, '2026-12-27');
  assert.equal(s['b02-q1'].due, '2027-01-03');
  s = answerCard(s, 'b02-q1', true, '2027-01-03');
  assert.equal(s['b02-q1'], undefined);
});

test('Sai lại khi ôn thì về mốc 1 ngày; đến hạn trễ vẫn hiện', () => {
  let s = addCard({}, 'x', '2026-12-01');
  s = answerCard(s, 'x', true, '2026-12-02');
  s = answerCard(s, 'x', false, '2026-12-20');
  assert.equal(s.x.due, '2026-12-21');
  assert.deepEqual(dueCards(s, '2027-02-01'), ['x']);
});

test('Ngày tính theo giờ máy, qua được cuối tháng và cuối năm', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(dayKey(new Date(2026, 11, 23, 23, 59)), '2026-12-23');
});

test('Xuất rồi nhập lại giữ nguyên tiến độ; file lạ bị từ chối', () => {
  const s = emptyState();
  s.lessons[2] = { done: true, guess: 'B', stage: 1, play: { round: 2, n: 30, call: null, log: [{ n: 10, right: true }] } };
  s.cards['b02-chuoi-thua'] = { step: 1, due: '2026-12-27', misses: 2 };
  s.desk.leverage = 2.2;
  assert.deepEqual(parseImport(serialize(s)).state, s);
  assert.ok(parseImport('không phải json').error);
  assert.ok(parseImport('{"a":1}').error);
  assert.ok(parseImport(JSON.stringify({ app: 'chin', version: 99, lessons: {}, cards: {}, desk: {} })).error);
  assert.ok(parseImport(JSON.stringify({ app: 'chin', version: 1, lessons: [], cards: null, desk: {} })).error);
});

test('Mục hỏng bị bỏ riêng, phần còn lại giữ nguyên', () => {
  const file = (lessons, cards = {}, desk = {}) => parseImport(JSON.stringify({ app: 'chin', version: 1, lessons, cards, desk }));
  let r = file({ 2: { done: true, guess: 'A', stage: 4, answers: { 'b02-chuoi-thua': { pick: 'khong-co', ok: true } } }, 45: null });
  assert.deepEqual(r.state.lessons, { 2: { done: true, guess: 'A', stage: 3, answers: {} } });
  assert.equal(r.dropped, 2);
  r = file({ 45: { stage: 1, guess: 'A' }, 2: { stage: '2', guess: 'B', play: { round: 0 } } });
  assert.deepEqual(r.state.lessons, { 45: {}, 2: { guess: 'B' } });
  r = file({}, { 'b02-chuoi-thua': { step: -2, due: '2026-01-01' }, 'b99-cu': { step: 0, due: '2026-01-01' }, 'b02-bo-lenh': { step: 0, due: '2026-02-31' }, 'b45-cuoc-40': { step: 0, due: '2026-01-01' } });
  assert.deepEqual(Object.keys(r.state.cards), ['b45-cuoc-40']);
  assert.equal(r.dropped, 3);
  assert.deepEqual(file({}, {}, { minutes: 'abc', leverage: -3 }).state.desk, emptyState().desk);
});

test('Đáp án lưu sai cờ đúng/sai thì chấm lại theo câu hỏi', () => {
  const r = parseImport(JSON.stringify({ app: 'chin', version: 1, cards: {}, desk: {}, lessons: { 2: { guess: 'A', stage: 3, answers: { 'b02-chuoi-thua': { pick: 'gap-doi', ok: true } } } } }));
  assert.equal(r.state.lessons[2].answers['b02-chuoi-thua'].ok, false);
});

test('Bản lưu không đọc được thì cất bản gốc, không mất im lặng', async () => {
  const { load, KEY, BROKEN } = await import('../src/core/state.js');
  const box = new Map([[KEY, '{"app":"chin","version":2,"lessons":{},"cards":{},"desk":{}}']]);
  globalThis.localStorage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v), removeItem: (k) => box.delete(k) };
  try {
    assert.deepEqual(load(), emptyState());
    assert.match(box.get(BROKEN), /"version":2/);
    box.clear(); box.set(KEY, serialize(emptyState())); load();
    assert.equal(box.has(BROKEN), false, 'bản lành thì không cất gì');
  } finally { delete globalThis.localStorage; }
});

test('Ôn một câu nhiều lần trong ngày chỉ được tính một lần; sai thì luôn ghi lại', () => {
  let s = addCard({}, 'x', '2026-12-22');
  s = gradeReview(s, 'x', true, '2026-12-23');
  assert.equal(s.x.due, '2026-12-26');
  assert.deepEqual(gradeReview(s, 'x', true, '2026-12-23'), s);
  assert.equal(gradeReview({}, 'x', false, '2026-12-23').x.due, '2026-12-24');
  assert.deepEqual(gradeReview({}, 'x', true, '2026-12-23'), {});
});

test('Xáo đáp án: đủ phần tử, cùng seed cùng thứ tự, vị trí đúng rải đều', () => {
  const pos = [0, 0, 0, 0];
  for (let s = 0; s < 400; s++) {
    const r = shuffled(['đúng', 'a', 'b', 'c'], s);
    assert.equal(new Set(r).size, 4);
    pos[r.indexOf('đúng')]++;
  }
  assert.deepEqual(shuffled([1, 2, 3, 4], 5), shuffled([1, 2, 3, 4], 5));
  assert.ok(pos.every((n) => n > 60 && n < 140), pos.join(','));
});

test('Gợi ý theo số phút không vượt thời gian, ưu tiên câu đến hạn', () => {
  const lessons = [{ id: 2, minutes: 8, ready: true }, { id: 45, minutes: 10, ready: true }, { id: 3, minutes: 6, ready: false }];
  const p = planFor(10, { due: 2, lessons, done: {} });
  assert.deepEqual(p.map((x) => x.kind), ['review', 'lesson']);
  assert.ok(p.reduce((a, x) => a + x.minutes, 0) <= 10);
  assert.deepEqual(planFor(5, { due: 0, lessons, done: {} }).map((x) => x.kind), ['partial']);
  assert.deepEqual(planFor(20, { due: 0, lessons, done: { 2: true, 45: true } }), []);
  // Không nhảy cóc: bài kế tiếp dài hơn số phút thì mời mở đầu chính bài đó.
  const dai = [{ id: '1', minutes: 8, ready: true }, { id: '12', minutes: 12, ready: true }, { id: '57', minutes: 5, ready: true }];
  assert.deepEqual(planFor(5, { due: 0, lessons: dai, done: {} }), [{ kind: 'partial', id: '1', minutes: 5 }]);
  assert.deepEqual(planFor(10, { due: 0, lessons: dai, done: { 1: true } }), [{ kind: 'partial', id: '12', minutes: 10 }]);
  assert.deepEqual(planFor(10, { due: 0, lessons: dai, done: {}, started: { 12: true } }).map((x) => x.id), ['12']);
  assert.deepEqual(planFor(40, { due: 0, lessons: dai, done: {} }).map((x) => x.id), ['1', '12', '57']);
});

test('Trận boss đã thua không đẩy bài kế tiếp ra khỏi kế hoạch', () => {
  const ds = [['6', 8], ['boss-1', 8], ['7', 8], ['8', 9], ['boss-2', 14], ['9', 7]].map(([id, minutes]) => ({ id, minutes, ready: true }));
  const xep = (phut, x) => planFor(phut, { due: 0, lessons: ds, ...x }).map((p) => (p.kind === 'partial' ? `~${p.id}` : p.id));
  const thua1 = { done: { 6: true }, lost: { 'boss-1': true } };
  assert.deepEqual(xep(5, thua1), ['~7']);
  assert.deepEqual(xep(10, thua1), ['7']);
  assert.deepEqual(xep(20, thua1), ['7', 'boss-1']);
  // Trận đánh lại không vừa số phút còn lại thì bỏ qua, không chặn bài sau nó.
  assert.deepEqual(xep(20, { done: { 6: true, 'boss-1': true }, lost: { 'boss-2': true } }), ['7', '8']);
  // Thua nhiều trận thì mỗi lần chỉ xen một trận.
  assert.deepEqual(xep(40, { done: { 6: true }, lost: { 'boss-1': true, 'boss-2': true } }), ['7', 'boss-1', '8', '9']);
  // Đang đánh dở thì khác với đã thua: việc dở đứng đầu.
  assert.deepEqual(xep(10, { done: { 6: true }, started: { 'boss-1': true } }), ['boss-1']);
  // Chỉ còn trận đã thua thì vẫn phải có việc để làm.
  assert.deepEqual(xep(10, { done: { 6: true, 'boss-1': true, 7: true, 8: true, 9: true }, lost: { 'boss-2': true } }), ['~boss-2']);
});
