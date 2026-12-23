// Lộ trình trên trang chính: đúng sơ đồ bài đọc của sách, và đúng với tiến độ đã lưu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canOn, cayCua, keTiep, NHANH, tienDoChung, tienDoChuong, trangThaiBai, TRUOC } from '../src/data/lo-trinh.js';
import { CHUONG, chuongCua, DUONG, lessonById } from '../src/data/lessons.js';
import { BAI } from '../src/data/bai.js';
import { planFor } from '../src/core/plan.js';
import { trangThaiTran } from '../src/core/tran.js';

const dong = (ds) => ds.map((x) => (x.con.length ? `${x.id}(${dong(x.con)})` : x.id)).join(' ');
const xong = (ds) => Object.fromEntries(ds.map((id) => [id, { stage: 4, done: true }]));

test('Cây bài của từng chương đúng như sơ đồ bài đọc', () => {
  assert.deepEqual(Object.fromEntries(CHUONG.map((c) => [c.so, dong(cayCua(c))])), {
    I: '1(2 3 4(5 6))', II: '7(8) 9(10 11(12(13 14 15 16 17 18 19 20 21 22 23) 24 25))', III: '26 27(28(29(30)))', IV: '31(32 33)', V: '34(35(36))',
    VI: '37(38(39))', VII: '40(41(42))', VIII: '43(44 45)', IX: '46(47(48))', X: '49 50 51 52 53 54(55(56))', XI: '57(58(59))', XII: '60(61(62(63(64))))',
  });
  assert.deepEqual(NHANH, { X: 'I', XII: 'II', XI: 'III' });
  for (const [con, cha] of Object.entries(TRUOC)) assert.ok(cha < +con, `bài ${con}`);
});

test('Trạng thái một bài đọc từ tiến độ đã lưu', () => {
  const [a, b, ...sau] = BAI[2].cauHoi.map((q) => q.id), tra = (ok) => ({ pick: 'x', ok });
  const du = Object.fromEntries([[a, tra(true)], [b, tra(false)], ...sau.map((q) => [q, tra(true)])]);
  assert.deepEqual(trangThaiBai(2), { kieu: 'chua' });
  assert.deepEqual(trangThaiBai(2, { stage: 0, guess: 'B' }), { kieu: 'chua' });
  assert.deepEqual(trangThaiBai(2, { stage: 1 }), { kieu: 'dang', phan: 2 });
  assert.deepEqual(trangThaiBai(2, { stage: 3 }), { kieu: 'dang', phan: 4 });
  assert.deepEqual(trangThaiBai(2, { stage: 4, done: true, answers: du }), { kieu: 'xong', on: 0, dung: 1 + sau.length, tong: 2 + sau.length });
  assert.deepEqual(trangThaiBai(2, { stage: 4, done: true, answers: du }, 1).kieu, 'on');
  assert.deepEqual(trangThaiBai(2, { stage: 1, done: true, answers: {} }), { kieu: 'xong', on: 0 }, 'làm lại một bài đã xong thì vẫn tính là xong');
});

test('Câu cần ôn được gom về đúng bài, câu chưa tới hạn thì không tính', () => {
  const q = BAI[2].cauHoi.map((x) => x.id);
  assert.deepEqual(canOn({ [q[0]]: { due: '2026-01-01' }, [q[1]]: { due: '2026-02-01' }, 'khong-co': { due: '2026-01-01' } }, '2026-01-15'), { 2: 1 });
});

test('Mục nên học tiếp luôn trùng với mục đầu tiên của kế hoạch hôm nay', () => {
  const MUC = DUONG.map((id) => ({ id, ready: true, minutes: BAI[id].phut }));
  const theoKeHoach = (l) => {
    const lost = Object.fromEntries(DUONG.map((id) => [id, id.startsWith('boss-') && trangThaiTran(l[id]) === 'thua']));
    const started = Object.fromEntries(DUONG.map((id) => [id, (l[id]?.stage ?? 0) > 0 && !lost[id]]));
    return planFor(999, { due: 0, lessons: MUC, done: Object.fromEntries(DUONG.map((id) => [id, l[id]?.done])), started, lost })[0]?.id ?? null;
  };
  const thua = { stage: 4, tries: 1 };
  const ca = { moi: [{}, '1'], xongMot: [xong(['1']), '2'], nhay: [{ ...xong(['1', '45']) }, '2'], dangDo: [{ ...xong(['1']), 30: { stage: 2 } }, '30'],
    toiBoss: [xong(DUONG.slice(0, 6)), 'boss-1'], thuaBoss: [{ ...xong(DUONG.slice(0, 6)), 'boss-1': thua }, '7'],
    chiConBoss: [{ ...xong(DUONG.filter((x) => x !== 'boss-3')), 'boss-3': thua }, 'boss-3'], het: [xong(DUONG), null] };
  for (const [ten, [l, dung]] of Object.entries(ca)) { assert.equal(keTiep(l), dung, ten); assert.equal(theoKeHoach(l), dung, `${ten}, theo kế hoạch`); }
});

test('Tiến độ từng chương và cả khóa', () => {
  const c = chuongCua('I'), bai = ['1', '2', '3', '4', '5', '6'];
  assert.deepEqual(tienDoChuong(c, {}), { xong: 0, tong: 6, tran: '', phan: 0, het: false });
  assert.equal(tienDoChuong(c, xong(bai)).het, false, 'chưa thắng boss thì chương chưa xong');
  assert.deepEqual(tienDoChuong(c, xong([...bai, 'boss-1'])), { xong: 6, tong: 6, tran: 'thang', phan: 1, het: true });
  const tong = DUONG.reduce((s, id) => s + BAI[id].phut, 0);
  assert.deepEqual(tienDoChung({}), { bai: 0, tran: 0, conPhut: tong });
  assert.deepEqual(tienDoChung(xong(['1', 'boss-1'])), { bai: 1, tran: 1, conPhut: tong - lessonById[1].minutes - BAI['boss-1'].phut });
  assert.deepEqual(tienDoChung(xong(DUONG)), { bai: 64, tran: 12, conPhut: 0 });
});
