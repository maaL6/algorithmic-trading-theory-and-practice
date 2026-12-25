import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normal, rng } from '../../core/rng.js';
import { buoiSang, cong, congKH, DUNG, HAT, ID_MA, KY_HAN, lenh, loi, MA, PHAN, rong, thieu, TONG_KH, traiDau } from './mo-phong.js';
import ND from './noi-dung.js';
import { GIAY, khung, LENH, TONG, XEP } from './canh.js';

test('b57: cộng cả sàn, cộng theo danh sách cũ và cộng đúng rổ cho ba lệnh khác nhau', () => {
  assert.equal(cong(ID_MA), 320);
  assert.equal(cong(DUNG), -180);
  assert.equal(cong([...DUNG, 'g']), -50);
  assert.deepEqual([cong(ID_MA), cong([...DUNG, 'g']), cong(DUNG)].map(lenh), ['mua', 'ngoai', 'ban']);
  assert.equal(rong('h'), 390);
  assert.equal(rong('g'), 130);
  // "Con số nhỏ nên lần này không đổi lệnh": thêm riêng mã K thì máy vẫn bán.
  assert.equal(lenh(cong([...DUNG, 'k'])), 'ban');
  assert.equal(MA.length, 9);
});

test('b57: chỉ đúng một cách chọn được chấm đúng, mọi cách khác có lời giải thích', () => {
  let dung = 0;
  for (let b = 1; b < 512; b++) {
    const ds = ID_MA.filter((_, i) => b & (1 << i)), l = loi(ds);
    if (l === 'dung') dung++;
    if (l === 'thieu') assert.ok(thieu(ds).length > 0);
  }
  assert.equal(dung, 1);
});

test('b57: bốn kỳ hạn ngày 9/9/2022 (tr. 228)', () => {
  assert.deepEqual(KY_HAN.map((k) => k.giu), [8465, 5494, 447, 106]);
  assert.equal(TONG_KH, 14512);
  assert.equal(TONG_KH - congKH(['m1']), 6047);
  assert.equal(Math.round((6047 / 14512) * 100), 42);
  // Thứ Năm tuần thứ ba của tháng 9/2022 là ngày 15, cách ngày 9 sáu ngày.
  const nam = Array.from({ length: 30 }, (_, i) => i + 1).filter((d) => new Date(Date.UTC(2022, 8, d)).getUTCDay() === 4);
  assert.equal(nam[2] - 9, 6);
});

test('b57: tỷ lệ trái dấu in trên màn hình khớp với mô phỏng', () => {
  for (const s of PHAN) {
    const n = 100_000, d = buoiSang(rng(1), normal, s, n).filter(Boolean).length / n;
    assert.ok(Math.abs(d - traiDau(s)) < 0.005, `${s}: ${d}`);
  }
  assert.deepEqual(PHAN.map((s) => Math.round(traiDau(s) * 100)), [8, 19, 31]);
  assert.deepEqual(PHAN.map((s) => buoiSang(rng(HAT), normal, s).filter(Boolean).length), [2, 4, 6]);
});

test('b57: ván lưu', () => {
  assert.ok(ND.kiemVan({ o: 2, chon: DUNG, nop: DUNG, chonK: ['m1'], nopK: null, phan: 0.6 }));
  assert.ok(ND.kiemVan({ chon: [] }));
  assert.ok(!ND.kiemVan({ chon: ['z'] }) && !ND.kiemVan({ chon: ['a', 'a'] }) && !ND.kiemVan({ o: 3 }) && !ND.kiemVan({ phan: 0.5 }));
});

test('b57: cuối mỗi bước, cân của cảnh giải thích chỉ đúng tổng và đúng lệnh', () => {
  assert.deepEqual(TONG, [320, -70, -180]); assert.deepEqual(LENH, ['mua', 'ngoai', 'ban']);
  assert.deepEqual([...XEP].sort(), [...ID_MA].sort());
  let t = 0; GIAY.forEach((s, i) => { t += s; assert.ok(Math.abs(khung(t).tong - TONG[i]) < 1e-9); });
});
