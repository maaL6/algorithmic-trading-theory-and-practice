// Phần tính của trận boss dùng chung cho mười hai trận và trang chính.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import NOI_DUNG from '#noi-dung';
import { matCua, trangThaiTran, vongSai, vuaHetCua } from '../src/core/tran.js';

const BOSS = Object.entries(NOI_DUNG).filter(([d]) => d.startsWith('boss'));
const traLoi = (B, chon) => Object.fromEntries(B.vong.map((v, i) => { const o = chon(v, i); return [v.id, { pick: o.id, ok: !!o.right }]; }));
const dung = (v) => v.options.find((o) => o.right), te = (v) => v.options.reduce((a, o) => (o.von < a.von ? o : a));

test('Hai vòng tốn nhất lấy từ chính câu trả lời, không tính vòng chọn đúng', () => {
  const B = NOI_DUNG.boss02, tra = traLoi(B, (v) => (['x02-khop-dat', 'x02-om-hang', 'x02-mot-chan'].includes(v.id) ? te(v) : dung(v)));
  const sai = vongSai(B, tra);
  assert.deepEqual(sai.map((x) => [x.so, x.mat]), [[10, -22], [1, -18], [7, -18]], 'tốn bằng nhau thì vòng trước đứng trước');
  assert.ok(sai.every((x) => x.mat < dung(x.v).von));
  // Vòng grid chọn đúng vẫn mất 7 triệu, nhưng không phải lỗi của người chơi.
  assert.equal(matCua(B.vong.find((v) => v.id === 'x02-ra-khoi-luoi'), tra), -7);
  assert.deepEqual(vongSai(B, {}), []);
});

for (const [d, B] of BOSS) test(`${d}: thua thì luôn có ít nhất một lựa chọn sai để kể, và câu “không thắng được nữa” hiện đúng một lần`, () => {
  assert.deepEqual(vongSai(B, traLoi(B, dung)), []);
  for (const chon of [te, (v, i) => (i % 2 ? te(v) : dung(v)), (v, i) => (i < 3 ? te(v) : dung(v)), (v, i) => (i > 2 ? te(v) : dung(v))]) {
    const tra = traLoi(B, chon), von = B.vong.reduce((s, v) => s + matCua(v, tra), B.von.dau), thua = von < B.von.dat;
    const luc = B.vong.filter((v) => vuaHetCua(B, tra, v.id));
    assert.equal(luc.length, thua ? 1 : 0);
    if (!thua) continue;
    assert.ok(vongSai(B, tra).length >= 1);
    // Trả lời tới đúng vòng đó thì vốn vừa xuống dưới mức cần, trước đó thì chưa.
    const at = B.vong.indexOf(luc[0]), toi = (n) => B.vong.slice(0, n).reduce((s, v) => s + matCua(v, tra), B.von.dau);
    assert.ok(toi(at) >= B.von.dat && toi(at + 1) < B.von.dat);
    // Vòng đang mở mà chưa trả lời thì chưa nói gì.
    assert.equal(vuaHetCua(B, Object.fromEntries(B.vong.slice(0, at).map((v) => [v.id, tra[v.id]])), B.vong[at].id), false);
  }
});

test('Trạng thái của một trận đã lưu', () => {
  assert.equal(trangThaiTran(undefined), '');
  assert.equal(trangThaiTran({}), '');
  assert.equal(trangThaiTran({ stage: 1, play: { mo: 2 } }), 'dang');
  assert.equal(trangThaiTran({ stage: 1, tries: 2 }), 'dang');
  assert.equal(trangThaiTran({ stage: 4, best: 57 }), 'thua');
  assert.equal(trangThaiTran({ stage: 0, tries: 1 }), 'thua', 'bấm đánh lại rồi bỏ đi thì vẫn là trận chưa thắng');
  assert.equal(trangThaiTran({ stage: 4, done: true }), 'thang');
  assert.equal(trangThaiTran({ stage: 0, tries: 1, done: true }), 'thang', 'đã thắng một lần thì đánh lại không mất');
});
