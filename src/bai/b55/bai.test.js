import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normCdf } from '../../core/stats.js';
import { MOC_CAN, NAM, NGUOI_SACH, SACH, doiThu, motDoi, pheu, tuBan, tyLeCan, vonAnToan, vonCan, vonToiThieu, xucXac } from './mo-phong.js';
import * as C from './canh.js';
import { chayHoSo } from '../../sim/ban.js';
import { deskMoi } from '../../ban/truong.js';
import ND from './noi-dung.js';

const gan = (a, b, s) => assert.ok(Math.abs(a - b) <= s, `${a} khác ${b}`);
const KHONG = new Float64Array(NAM);

test('b55: công thức vốn tối thiểu, tr. 216–217', () => {
  gan(vonToiThieu(25, 0.15), 3.75, 1e-9);
  gan(70_000 / (0.12 - 0.02), 700_000, 1e-6);
  gan(vonToiThieu(15, 0.12, 0.04), 2.25, 1e-9);
  const d = motDoi({ von: 3.75, chi: 25, lai: 15, dao: 0 }, KHONG);
  d.von.forEach((w) => gan(w, 3.75, 1e-9)); // lãi đều thì giữ nguyên giá trị mãi
  assert.equal(motDoi({ von: 2, chi: 25, lai: 15, dao: 0 }, KHONG).can, 11, '2 tỷ thì lãi đều cũng cạn');
});

test('b55: 10.000 đời, tỷ lệ in trong bài', () => {
  const c = vonCan(SACH), t = (v) => Math.round(tyLeCan(c, v) * 100);
  assert.deepEqual([2, 3.75, 5, 7.5].map(t), [91, 40, 19, 5]);
  const s = readFileSync(new URL(`./index${globalThis.__CHIN_EN__ === true ? '.en' : ''}.jsx`, import.meta.url), 'utf8');
  assert.ok(s.includes('{ 2: 91, 3.75: 40, 5: 19, 7.5: 5 }'));
  gan(vonAnToan(c), 7.5, 0.1);
  assert.ok(tyLeCan(c, 7.75) <= MOC_CAN && tyLeCan(c, 7.75) >= 0.03, 'có mức vốn nằm trong quãng cần tìm');
  assert.equal(tyLeCan(vonCan({ ...SACH, dao: 0 }), 3.75), 0);
  gan(vonAnToan(vonCan({ ...SACH, dao: 30 })), 19, 0.1);
  gan(vonAnToan(vonCan({ ...SACH, dao: 0 })), 2.9, 0.05); // 20 năm thì tiêu dần vào vốn được
});

test('b55: cách tính nhanh khớp với chạy từng đời', () => {
  for (const von of [2, 3.75, 7.5]) {
    let can = 0; const n = 6000;
    for (let i = 0; i < n; i++) if (motDoi({ ...SACH, von }, xucXac(900_000 + i)).can !== null) can++;
    gan(can / n, tyLeCan(vonCan(SACH), von), 0.02);
  }
  // Những đời xem từng cái một cũng không bị chọn lọc: 200 đời đầu có tỷ lệ cạn gần với cả 10.000 đời.
  let k = 0; for (let i = 0; i < 200; i++) if (doiThu(i, { ...SACH, von: 3.75 }).can !== null) k++;
  gan(k / 200, 0.4, 0.09);
});

test('b55: phễu tr. 218 và số câu hỏi', () => {
  const p = pheu(NGUOI_SACH);
  assert.deepEqual(p.map((x) => Math.round(x.con * 100) / 100), [125000, 3750, 937.5, 93.75, 32.81, 16.41, 3.28]);
  assert.equal(p[6].con, 3.28125);
  assert.ok(p.length === 7 && p.every((x) => x.ten), 'đủ tên bảy điều kiện');
  gan(pheu(NGUOI_SACH, 2)[6].con, 420, 0.01);
  gan(pheu(14_666_355 / 2)[6].con, 9.6, 0.05);
  gan(normCdf(-1 / Math.sqrt(12)), 0.386, 0.002); // Sharpe 1: gần 39% số tháng lỗ
  assert.ok(500 / 25 < 24, '500 triệu chi 25 triệu mỗi tháng thì chưa tới hai năm');
});

test('b55: vốn cho thuật toán trên desk của người học', () => {
  for (const giaThuyet of ['quan-tinh', 'hoi-quy', 'luoi']) {
    const b = chayHoSo({ ...deskMoi(), phi: 0.95, chinh: 'vung', boiDung: 1.5, cachDat: 'chia', doTre: 0.5, loi: 0, toi: 9, giaThuyet }).buoc;
    assert.ok(b[4].daily.length >= 200, 'bước 4 đủ dài để đo dao động');
    const x = tuBan(b[4].daily);
    assert.ok(Number.isFinite(x.lai) && x.dao > 0 && x.can > 0, JSON.stringify(x));
  }
  const deu = tuBan(Array.from({ length: 250 }, (_, i) => 0.15 / 250 + (i % 2 ? 1 : -1) * 0.2 / Math.sqrt(250)));
  gan(deu.lai, 0.15, 1e-9); gan(deu.dao, 0.2, 1e-9); gan(deu.can, 7.5, 0.1);
});

test('b55: phiếu và ván', () => {
  assert.ok(ND.kiemPhieu({ von: 3.75, can: 40 }) && !ND.kiemPhieu({ von: 4, can: 40 }) && !ND.kiemPhieu({ von: 5 }));
  assert.ok(ND.kiemVan({ doi: 2, nam: 20, van: true, von: 7.75, thay: true, chi: 25, lai: 15, dao: 0, he: 1.5, nguoi: 'nay' }));
  assert.ok(!ND.kiemVan({ dao: 80 }) && !ND.kiemVan({ nguoi: 'la' }));
});
const cuoiBuoc = (n) => C.khung(C.GIAY.slice(0, n).reduce((a, b) => a + b));
test('b55: cảnh đảo thứ tự return khớp mô phỏng', () => {
  const d = doiThu(0, { ...SACH, von: 3.75 });
  assert.equal(C.VON, 3.75); assert.deepEqual(C.XUOI.von, d.von); assert.equal(C.XUOI.can, 15);
  assert.deepEqual([...C.NGUOC.lai].reverse(), C.XUOI.lai); assert.equal(C.NGUOC.can, null); gan(C.NGUOC.von[NAM], 2.6, 0.05); gan(C.TB, 0.15, 0.005);
  assert.equal(C.khung(C.GIAY[0] + C.GIAY[1] + 0.1).het, 40); assert.equal(cuoiBuoc(3).het, 5); assert.equal(cuoiBuoc(3).von, 7.5);
});
