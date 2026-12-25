import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { BUOC, DOT, gio, GIU, NGUOI, nhieuNguoi, PHI, PHIEN_1, SO, TIN, TIN_MAU } from './mo-phong.js';
import { batNham, BOM, CAU, CHAT, DAU_HIEU, DONG, LUOT, timDuoc } from './ho-so.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

const gan = (a, b, s = 0.05) => assert.ok(Math.abs(a - b) <= s, `${a} không gần ${b}`);
test('Bài 52: cỗ máy thời gian luôn thắng 5 điểm, người theo thì không', () => {
  assert.equal(PHI, HIEN_NAY['tong-phi-phai-sinh-mot-vong'].so);
  for (const x of TIN) gan(x.h * (x.gia - x.khoe), BUOC, 1e-6);
  assert.equal(DOT.slice(0, 5).reduce((s, p) => s + p.tin.length, 0), 23, 'tuần đầu đúng 23 tin');
  assert.deepEqual([SO.tin, SO.nhom, SO.thang], [77, 385, 31]); gan(SO.ban, -33.5);
});
test('Bài 52: tin mẫu trong phiên đầu', () => {
  assert.equal(PHIEN_1.tin.indexOf(TIN_MAU), 3);
  assert.deepEqual([gio(TIN_MAU.t), TIN_MAU.h, TIN_MAU.khoe, TIN_MAU.gia, TIN_MAU.ra], ['14:02', 1, 1694.5, 1699.5, 1693.6]);
  gan(TIN_MAU.ban, -6.33, 0.001); assert.equal(TIN_MAU.ra, PHIEN_1.gia[TIN_MAU.t + GIU]);
  assert.ok(PHIEN_1.gia.every((v) => v > 1685 && v < 1705), 'vừa khung biểu đồ');
  const t1 = PHIEN_1.tin[0]; assert.equal(gio(t1.t), CHAT[0].gio); assert.equal(t1.h, -1); assert.equal(t1.khoe, 1699.3);
  // Đoạn chat kể đúng phiên này: từ 9:45 tới 10:15 giá còn dưới mức “đã short”, tới 10:30 thì có tin mua mới đang lãi.
  for (const t of [45, 60, 75]) assert.ok(PHIEN_1.gia[t] < t1.khoe, gio(t));
  const t2 = PHIEN_1.tin[1]; assert.ok(t2.t > 75 && t2.t <= 90 && t2.h === 1 && PHIEN_1.gia[90] > t2.khoe);
  gan(t1.ban, -1.93, 0.001); // Thạch Sanh kể lỗ 2 điểm
  assert.deepEqual([gio(0), gio(150), gio(151), gio(240)], ['9:00', '11:30', '13:01', '14:30']);
});
test('Bài 52: 1.000 người theo khác', () => { const r = nhieuNguoi(); assert.equal(r.lo, NGUOI.lo); gan(r.tb, NGUOI.tb); });
test('Bài 52: hồ sơ có đủ bảy dấu hiệu, và hỏi đủ được trong số lượt cho phép', () => {
  assert.deepEqual(DAU_HIEU.map((d) => d.so), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(timDuoc(DONG.map((d) => d.id)), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(timDuoc(CHAT.map((d) => d.id)), [1, 3, 4, 5]);
  const can = DAU_HIEU.filter((d) => d.cau); assert.equal(can.length, 3); assert.ok(can.length <= LUOT);
  for (const d of can) assert.ok(CAU[d.cau].dap.some((x) => x.so === d.so));
  for (const d of DONG) assert.ok(d.so || d.loi, `${d.id} thiếu lời giải`);
  assert.equal(batNham(['m2', 'm3', 'a-lai', 'a-ai', 'a-anh']), 1);
  assert.ok(/\b61\b/.test(BOM[0].chu) && /\b29\b/.test(BOM[0].chu) && Math.round((29 / 61) * 100) === 48);
});
test('Bài 52: 5% mỗi tháng là khoảng 80% một năm', () => gan(1.05 ** 12 - 1, 0.796, 0.001));
test('Bài 52: tiến độ lưu dở', () => {
  assert.ok(ND.kiemVan({ gia: 'cu', chay: true, tra: true, hoi: ['ai', 'saoke', 'tre', 'code'], danh: ['m1', 'a-tre2'], nop: true, bom: 'chua' }));
  assert.ok(ND.kiemVan({ gia: 'cu', chay: true, tra: true, hoi: [], danh: [], nop: undefined }));
  assert.ok(!ND.kiemVan({ hoi: ['ai', 'ai'] }) && !ND.kiemVan({ danh: ['zz'] }));
});

test('Bài 52: cảnh vẽ đúng tin mẫu và cộng ra đúng hai con số cuối', () => {
  assert.equal(PHIEN_1.gia[C.LUI], TIN_MAU.khoe); assert.ok(C.LUI > C.DAU && C.LUI < TIN_MAU.t);
  assert.deepEqual(C.GIA.at(-1), [TIN_MAU.t + GIU, TIN_MAU.ra]);
  assert.deepEqual(C.HO.at(-1), [SO.tin, SO.nhom]); gan(C.BAN.at(-1)[1], SO.ban, 1e-9);
  const [a, b, c] = [5.5, 10, 15].map(C.khung); assert.deepEqual([a.den, a.lui, b.den, c.theo], [TIN_MAU.t, 1, C.HET, SO.tin]);
  gan(PHI * SO.tin, -SO.ban, 1); // “gần đúng bằng tiền phí”
});
