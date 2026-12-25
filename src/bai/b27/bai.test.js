import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BANG, BANG_DUNG, bangSau, cham, demNhieuBang, doLech, gio, haiKetQua, LOI, LUOT, mayLoc, mayTo, noiHai, NGUON_HAI, SAN, SO_BANG, THAM_CHIEU, TRAN } from './mo-phong.js';
import { chayBan, HAT } from '../../sim/ban.js';
import * as C from './canh.js';
import ND from './noi-dung.js';

const gan = (a, b, s = 0.051) => assert.ok(Math.abs(a - b) < s, `${a} khác ${b}`);
const cap = (dong) => { const k = haiKetQua(dong); return [k.hoiQuy, k.quanTinh]; };
const laf = (dong, hq, qt) => { const [a, b] = cap(dong); gan(a, hq); gan(b, qt); };

test('b27: năm bản của bảng ra đúng các con số trên màn hình', () => {
  assert.equal(BANG.length, 16); assert.equal(NGUON_HAI.length, 16);
  gan(TRAN, THAM_CHIEU * 1.07, 1e-6); gan(SAN, THAM_CHIEU * 0.93, 1e-6);
  laf(BANG, 62, -72);
  laf(mayLoc('sd'), 79.6, -89.6);
  laf(mayLoc('tv'), 0, 0);
  laf(BANG_DUNG, -10.1, 4.1);
});

test('b27: luật máy đánh dấu dòng nào', () => {
  assert.deepEqual(mayTo('bien'), [8]);
  assert.deepEqual(mayTo('sd'), [8]);
  assert.deepEqual(mayTo('tv'), [6, 8, 10, 11, 12, 13, 14, 15]);
  gan(doLech(BANG.map((d) => d.gia)), 30.04, 0.01);
  gan(NGUON_HAI[9][0] - NGUON_HAI[10][0], 14, 1e-9);
  assert.ok(NGUON_HAI[10][1] / NGUON_HAI[9][1] > 6 && [12, 13, 14].every((i) => BANG[i].kl > 3500));
});

test('b27: chấm lỗi và số lượt vừa đủ để dọn hết', () => {
  assert.equal(LOI.length, 6);
  assert.deepEqual(cham().sot.slice().sort(), LOI.map((l) => l.id).sort());
  assert.deepEqual(cham().oan, []);
  const gioi = { 0: 'sua', 4: 'xoa', 6: 'sua', 8: 'sua', 12: 'xoa', 13: 'xoa', 14: 'xoa' };
  assert.deepEqual(cham(gioi, [3]), { sot: [], oan: [], n: 0 });
  assert.ok(3 + 1 + 1 + 1 <= LUOT); // ba dòng sửa, một phút thiếu, một dòng đóng băng, một lần hỏi cú giảm thật
  laf(bangSau(gioi, [3]), -10.4, 6.4);
  // Chép hết từ nguồn hai thì trùng khít bảng đúng.
  const chep = bangSau({ 0: 'sua', 4: 'xoa', 6: 'sua', 8: 'sua', 12: 'sua', 13: 'sua', 14: 'sua' }, [3]);
  assert.deepEqual(chep.map((d) => [d.gia, d.kl]), NGUON_HAI);
  assert.deepEqual(chep.map((d) => gio(d.phut)), BANG_DUNG.map((d) => gio(d.phut)));
  // Xóa một trong hai dòng trùng là đúng, xóa cả hai là oan một dòng. Xóa bừa mọi dòng thì đủ 6 lỗi.
  assert.deepEqual(cham({ 3: 'xoa' }).oan, []); assert.deepEqual(cham({ 3: 'xoa', 4: 'xoa' }).oan, [3]);
  assert.equal(cham(Object.fromEntries(BANG.map((d) => [d.id, 'xoa']))).n, 6);
  // Dòng 02:07 có giá đúng, chỉ sai giờ: xóa nó thì mất phút 09:07, trừ khi lấy lại phút đó.
  assert.deepEqual(cham({ ...gioi, 0: 'xoa' }, [3]), { sot: ['gio'], oan: [], n: 1 });
  assert.equal(cham({ ...gioi, 0: 'xoa' }, [3, 7]).n, 0);
  assert.deepEqual(cham({ 10: 'xoa', 11: 'xoa' }).oan, [10, 11]);
  assert.deepEqual(cham({ 10: 'xoa', 11: 'xoa' }, [10]).oan, [11], 'xin lại từ nguồn hai thì không tính là xóa oan');
  // Sót đúng một giá gõ sai vẫn đủ giữ khoản lãi ảo.
  const { 6: _, ...sotGo } = gioi; assert.ok(cap(bangSau(sotGo, [3]))[0] > 20);
  assert.deepEqual(BANG.filter((d) => noiHai(d.id) !== 'khop').map((d) => d.id), [0, 3, 4, 6, 8, 12, 13, 14]);
});

test('b27: trên 1.000 bảng ngẫu nhiên, dữ liệu bẩn khen mean reversion', () => {
  assert.deepEqual(demNhieuBang(SO_BANG), { banHoiQuyHon: 961, sachHoiQuyHon: 515, banLaiTren20: 925, sachLaiTren20: 0 });
});

test('b27: với 10 dòng, không điểm nào lệch quá 3 độ lệch chuẩn', () => {
  for (const x of [120000, 1e9]) {
    const g = [...Array(9).fill(1200), x], m = g.reduce((a, b) => a + b) / 10;
    gan((x - m) / doLech(g, 1), 9 / Math.sqrt(10), 1e-6); // kiểu mặc định của pandas
    assert.ok((x - m) / doLech(g) <= 3 + 1e-9);
  }
});

test('b27: lỗi còn sót làm bước 4 của desk lệch theo hai hướng', () => {
  const nam = (gt, loi) => chayBan(HAT[gt], { giaThuyet: gt, loi }, 4).buoc[4].nam;
  assert.ok(nam('hoi-quy', 3) > nam('hoi-quy', 0) && nam('luoi', 3) > nam('luoi', 0) && nam('quan-tinh', 3) < nam('quan-tinh', 0));
});

test('b27: ván lưu', () => {
  assert.ok(ND.kiemVan({ xu: { 0: 'sua', 15: 'xoa' }, them: [3, 7], hoi: [0, 6], may: 'sd', chot: true, lan: 2 }));
  assert.ok(!ND.kiemVan({ xu: { 16: 'xoa' } }) && !ND.kiemVan({ xu: { 1: 'giu' } }) && !ND.kiemVan({ hoi: [1, 1] }) && !ND.kiemVan({ hoi: [1, 2, 3, 4, 5, 6, 7] }));
});

test('b27: cảnh cộng ra đúng 62 và −10,1, bước cuối trùng bảng đúng', () => {
  const [a, b, c] = [5.5, 10.5, 16].map(C.khung);
  gan(a.tong, haiKetQua(BANG).hoiQuy, 1e-9); gan(b.tong, a.tong, 1e-9); gan(c.tong, haiKetQua(BANG_DUNG).hoiQuy, 1e-9);
  assert.equal(C.LENH.length, haiKetQua(BANG).lenh); assert.equal(C.LENH_DUNG.length, haiKetQua(BANG_DUNG).lenh);
  assert.deepEqual(c.diem.filter((d) => d.o === 1).map((d) => [d.x, d.gia]), BANG_DUNG.map((d) => [d.phut, d.gia]));
  assert.equal(BANG[C.GO].gia, 1130.4); assert.equal(noiHai(C.GO), 'gia');
});
