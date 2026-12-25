import { test } from 'node:test';
import assert from 'node:assert/strict';
import { batNgo, cuaBan, DE_XUAT, DIEM, DUNG, MAY, MAY_MOT_MINH, NHOM, SO_GUI } from './mo-phong.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

test('Bài 5: bảy phần mềm, bốn cái gửi lệnh khi vắng người, nhóm quyết định việc đó', () => {
  assert.equal(MAY.length, 7); assert.equal(SO_GUI, 4);
  for (const m of MAY) assert.equal(m.gui, m.nhom === 'dl' || m.nhom === 'mm', m.id);
  assert.equal(new Set(MAY.map((m) => m.nhom)).size, NHOM.length, 'nhóm nào cũng có ít nhất một thẻ');
});

test('Bài 5: năm dạng bán tự động trong sách (tr. 14–15, bản Anh p. 13–14) và một cái tự động hoàn toàn', () => {
  assert.deepEqual([...new Set(MAY.map((m) => m.loai))].sort(), ['datlich', 'dexuat', 'loc', 'nhieulop', 'thamso', 'tudong']);
  assert.equal(new Set(MAY.map((m) => m.sach)).size, 6, 'mỗi dạng một tên riêng');
  for (const m of MAY) for (const k of ['ten', 'rao', 'chu', 'sang', 'sach']) assert.ok(m[k], `${m.id}/${k}`);
  for (const m of MAY) assert.ok(m.chu.startsWith(`${m.ten}. `), `thẻ ${m.id} phải mở đầu bằng tên phần mềm`);
});

test('Bài 5: xếp nhầm thì bị bất ngờ đúng kiểu', () => {
  for (const m of MAY) assert.equal(batNgo(m.id, DUNG[m.id]), null);
  assert.equal(batNgo('lai', 'mn'), 'gui'); assert.equal(batNgo('san', 'mm'), 'im');
  assert.equal(batNgo('chan', 'mm'), 'nham'); assert.equal(batNgo('van', 'nn'), 'nham');
});

test('Bài 5: tám đề xuất cộng +6 điểm; bỏ lệnh sau hai lần lỗ mất 10, chặn lệnh trước tin tránh 9', () => {
  assert.equal(MAY_MOT_MINH, 6); assert.equal(DE_XUAT.length, 8);
  assert.equal(cuaBan(Array(8).fill(true)), 6); assert.equal(cuaBan(Array(8).fill(false)), 0);
  assert.equal(DE_XUAT[3].kq, 10); assert.equal(DE_XUAT[5].kq, -9);
  assert.ok(DE_XUAT[1].kq < 0 && DE_XUAT[2].kq < 0, 'hai lệnh ngay trước lệnh thứ tư đều lỗ như lời nhắn');
  const EN = globalThis.__CHIN_EN__;
  assert.ok(DE_XUAT[5].tin.includes(EN ? 'interest-rate' : 'lãi suất') && DE_XUAT[5].luc.includes(EN ? 'Wednesday' : 'Thứ Tư') && DE_XUAT[3].luc.includes(EN ? 'Tuesday' : 'Thứ Ba'));
  assert.ok(DE_XUAT.every((x) => x.luc && x.tin && x.huong));
  assert.equal(DIEM, 100_000);
});

test('Bài 5: hàm kiểm', () => {
  assert.ok(ND.kiemVan({ xep: { san: 'nn', lai: 'mm' }, vang: false, duyet: [true, false] }));
  assert.ok(!ND.kiemVan({ xep: { san: 'xx' } })); assert.ok(!ND.kiemVan({ xep: { la: 'nn' } })); assert.ok(!ND.kiemVan({ duyet: [1] }));
  assert.ok(ND.kiemPhieu(0) && ND.kiemPhieu(7) && !ND.kiemPhieu(8));
});

test('Bài 5: cảnh, có bạn thì bảy lệnh tới sàn, vắng bạn thì còn đúng bốn', () => {
  const [a, b, c] = [4.5, 9.5, 15].map(C.khung);
  assert.deepEqual([a.toi, b.toi, c.toi], [7, SO_GUI, SO_GUI]);
  for (const m of b.may) assert.equal(m.phieu === 2, m.gui, m.id);
  assert.deepEqual(c.may.map((m) => m.y), C.THU_TU.map((m) => C.XEP[m.id])); assert.equal(C.THU_TU.length, MAY.length);
});
