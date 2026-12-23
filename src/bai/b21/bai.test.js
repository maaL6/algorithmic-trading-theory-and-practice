import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CAT, choi, DA_CHOT, DINH, DUONG, hoaVon, loThang, LUOI_BAN, MOI_VONG, NGUONG_CAT, PHI, SO_THANG, thu, tronThang } from './mo-phong.js';
import { chay, DAU, DIEM, DOAN, GIA_THUYET, KIEU, NGUONG, NS, PHI_THAT, thiTruongBan, TRUOT_THAT, viThe } from '../../sim/ban.js';
import { HIEN_NAY } from '../../data/hien-nay.js';
import ND from './noi-dung.js';

const gan = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} khác ${b}`);

test('b21: phí khớp bảng Hiện nay, một tháng thắng được 95,7 điểm', () => {
  gan(PHI, HIEN_NAY['tong-phi-phai-sinh-mot-vong'].so, 0.005);
  gan(MOI_VONG, 9.57); gan(DA_CHOT, 95.7);
});

test('b21: bậc thang lỗ cộng dồn đúng công thức, khớp ví dụ của Đính chính', () => {
  assert.equal(loThang(10), 450); assert.equal(loThang(10, 800), 36_000);
  assert.equal(loThang(10) / loThang(5), 4.5); assert.equal(DINH, 14); assert.equal(choi('giu').buoc[DINH].hd, 10);
  const { buoc } = choi('giu');
  assert.equal(buoc.length, DUONG.length);
  for (const b of buoc) if (b.g <= 10) {
    assert.equal(b.hd, b.g); assert.equal(-b.treo, loThang(b.g));
    assert.deepEqual(b.lenh.map((o) => o.lo).sort((x, y) => y - x), Array.from({ length: b.g }, (_, i) => (b.g - 1 - i) * 10));
  }
  for (let i = 1; i < DUONG.length; i++) assert.equal(Math.abs(DUONG[i] - DUONG[i - 1]), 1);
});

test('b21: bốn cách dặn trên cùng đường giá', () => {
  const k = Object.fromEntries(['giu', 'them', 'cat', 'tat'].map((l) => [l, choi(l)]));
  gan(k.giu.cuoi.tong, 95.7 + 3 * 9.57 - 650, 1e-6); gan(k.them.cuoi.tong, 95.7 + 9.57 + 2 * 2 * 9.57 + (2 - 1) * 9.57 - 1090, 1e-6);
  gan(k.cat.cuoi.tong, 95.7 + 9.57 - 100 - 5 * PHI, 1e-6); gan(k.tat.cuoi.tong, 95.7 - 10 - 2 * PHI, 1e-6);
  // Số viết trong lời giải thích.
  assert.deepEqual([k.giu, k.them, k.tat].map((x) => (Math.round(x.cuoi.tong) / 10).toFixed(1)), ['-52.6', '-93.7', '8.5']);
  assert.equal(k.cat.tatTai, 5); assert.equal(NGUONG_CAT, 100);
  for (let t = 0; t <= 16; t++) { const x = choi('giu', t); assert.equal(x.cuoi.hd, 0); gan(x.cuoi.tong, choi('giu').buoc[t].tong - choi('giu').buoc[t].hd * PHI, 1e-6); }
});

test('b21: cắt lỗ là bảo hiểm, sát quá thì hết lãi', () => {
  const n = CAT.map((c) => thu('ngang', c).tb), m = CAT.map((c) => thu('chieu', c).tb), h = CAT.map(hoaVon);
  for (let i = 1; i < CAT.length; i++) { assert.ok(n[i] <= n[i - 1] + 1e-9); assert.ok(m[i] > m[i - 1]); }
  assert.ok(n.every((x) => x > 0) && m.every((x) => x < 0));
  gan(h[0], 0.187, 0.002); gan(h[1], 0.509, 0.002); gan(h[2], 0.702, 0.002); gan(h[3], 0.357, 0.003);
  assert.ok(thu('ngang', 30).tat > 0.9 * SO_THANG);
  assert.ok(thu('ngang', 10).tb < 0 && thu('ngang', 10).tat === SO_THANG, 'cứ lên bậc hai là tắt thì không ăn được tháng đi ngang');
  gan(tronThang(0, 0), n[0]); gan(tronThang(0, 10), m[0]);
  for (const c of CAT) gan(tronThang(c, hoaVon(c) * 10), 0, 1e-6);
});

test('b21: lưới của bàn gặp thị trường có xu hướng', () => {
  const nam = (kieu) => Array.from({ length: LUOI_BAN.soLan }, (_, i) => {
    const t = thiTruongBan(i + 1, KIEU[kieu]), p = viThe(t.prices, NS[DAU.i], NGUONG[DAU.j], GIA_THUYET.luoi.viThe);
    return chay(t.returns, p, 'dem', (PHI_THAT + TRUOT_THAT) / DIEM, DOAN.warm, DOAN.inEnd).nam;
  }).sort((a, b) => a - b)[LUOI_BAN.soLan / 2];
  gan(nam('luoi'), LUOI_BAN.ngang, 0.005); gan(nam('quan-tinh'), LUOI_BAN.xuHuong, 0.005);
});

test('b21: số trong câu vận dụng', () => {
  assert.equal(loThang(6, 5), 75); gan(0.4 - PHI, -0.03);
});

test('b21: ván chơi lưu lại được và rác bị từ chối', () => {
  assert.ok(ND.kiemVan({ t: 9, dong: 9, thu: [0, 100], chieu: 3, chot: 100 }));
  for (const x of [{ t: 17 }, { dong: -1 }, { thu: [5] }, { chieu: 11 }, { chot: 50 }]) assert.ok(!ND.kiemVan(x));
});
