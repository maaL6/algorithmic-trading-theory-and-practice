import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normCdf } from '../../core/stats.js';
import { HIEN_NAY } from '../../data/hien-nay.js';
import { BAN_TOI, congTy, DAO_DONG, DIEM, NGAY, phong, PHI, soLai, thuePhi, tong } from './mo-phong.js';
import ND from './noi-dung.js';

test('Bài 50: mức phí khớp số liệu hiện nay', () => {
  assert.ok(HIEN_NAY['tong-phi-phai-sinh-mot-vong'].nay.match(/43\.500 đồng|43,500 VND/));
  assert.ok(Math.abs(PHI / DIEM - HIEN_NAY['tong-phi-phai-sinh-mot-vong'].so) < 0.006);
  assert.equal(thuePhi(1), 1_087_500_000);
});
test('Bài 50: 27 cách chỉnh, tổng luôn đúng bằng âm tiền phí', () => {
  for (const vn of [-0.2, 0, 0.3]) for (const gioi of [0, 10, 30]) for (const vong of [1, 2, 5]) {
    const l = phong({ vn, gioi, vong });
    assert.equal(tong(l), -thuePhi(vong)); assert.ok(soLai(l) >= 1, `${vn}/${gioi}/${vong} vẫn có desk lãi`);
  }
});
test('Bài 50: năm đầu tiên, câu "khoe lãi hơn 16 triệu", và tỷ lệ desk lãi', () => {
  const l = phong({});
  assert.ok(Math.max(...l) > 16e6 && Math.max(...l) < 17e6); assert.equal(soLai(l), 22);
  assert.ok(l[BAN_TOI] < 0, `desk của bạn ${l[BAN_TOI]}`);
  let s = 0; for (let i = 1; i <= 100; i++) s += soLai(phong({ seed: i }));
  const lyThuyet = normCdf(-(PHI * NGAY) / (DAO_DONG * DIEM * Math.sqrt(NGAY))) * 100;
  assert.ok(Math.abs(s / 100 - lyThuyet) < 1.5, `${s / 100} so với ${lyThuyet}`);
});
test('Bài 50: bảy người của sách', () => {
  assert.deepEqual(congTy(100), { A: -2, giu: 0, G: 5, H: -3, tong: 0 });
  assert.deepEqual(congTy(150), { A: -2, giu: 10, G: 5, H: 7, tong: 50 });
  assert.equal(congTy(115).H, 0); assert.ok(congTy(110).H < 0);
  for (let V = 60; V <= 200; V += 5) { const c = congTy(V); assert.equal(c.A + 4 * c.giu + c.G + c.H, c.tong); assert.equal(c.A, -2); }
});
test('Bài 50: tiến độ lưu dở', () => {
  assert.ok(ND.kiemVan({ thu: ['0/0/1', '-0.2/10/5', '0.3/30/2'], vn: 0.3, gioi: 30, vong: 2, V: 115, cao: 150, chiu: true, hoa: true, xong: true }));
  assert.ok(!ND.kiemVan({ thu: ['x'] }) && !ND.kiemVan({ V: 500 }));
});

test('Bài 50: cảnh cộng đúng phí, số desk lãi và lãi lỗ bảy người', async () => {
  const C = await import('./canh.js'), n = C.nam(), cuoi = C.khung(C.GIAY.reduce((a, b) => a + b));
  assert.equal(n.lai, 22); assert.equal(n.tong, -n.phi); assert.equal(C.TIEN, 800_000);
  assert.equal(cuoi.V, 150); assert.equal(cuoi.tong, 50);
  assert.equal(C.NGUOI.reduce((s, id) => { const [bo, nhan] = C.cuaAi(id, 150); return s + nhan - bo; }, 0), 50);
});
