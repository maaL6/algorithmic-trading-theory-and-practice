import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COC, GIAY_HET, HD, khoa, khoaNham, kichBan, lenhTruoc, matDungHinh, matKhiKhoa, matSau, MAT_HET, MAT_VONG, nhatKy, VON, vongMotNgay, vongSau } from './mo-phong.js';
import ND from './noi-dung.js';

const near = (a, b, tol, m = '') => assert.ok(Math.abs(a - b) <= tol, `${m} ${a} lệch ${b}`);

test('Bài 3: mỗi vòng 0,7 điểm × 3 hợp đồng; vốn vơi thì máy mua ít dần, hết tiền cọc sau 10 phút 54 giây', () => {
  near(MAT_VONG, 0.7 * 3 * 100_000, 0.01);
  assert.equal(COC, 0.2 * 1250 * 100_000);
  let von = VON, vong = 0;
  for (; von >= COC; vong++) von -= Math.min(3, Math.floor(von / COC)) * 70_000;
  assert.equal(GIAY_HET, vong); assert.equal(vong, 10 * 60 + 54); assert.equal(MAT_HET, VON - von); near(von / 1e6, 25, 0.05);
  assert.equal(vongSau(10), 11); assert.equal(matSau(10), 2_310_000);
  near(matSau(120) / 1e6, 25.3, 0.05); near(matSau(300) / 1e6, 50.3, 0.05); near(matSau(600) / 1e6, 71.3, 0.05); assert.equal(matSau(9999), MAT_HET);
  for (let g = 0; g <= 60; g += 0.5) assert.equal(matSau(g), vongSau(g) * MAT_VONG, 'phút đầu luôn đủ cọc cho 3 hợp đồng');
});

test('Bài 3: máy hỏng ở giây 10–19, không báo trước; trước đó có lãi có lỗ và đang không giữ gì', () => {
  const luc = new Set();
  for (let l = 1; l <= 200; l++) {
    const kb = kichBan(l), truoc = kb.sk.filter((x) => !x.loi);
    luc.add(kb.hong);
    assert.ok(kb.hong >= 10 && kb.hong <= 19);
    assert.ok(truoc.every((x) => x.t < kb.hong));
    assert.equal(truoc.filter((x) => x.viec === 'mua').length, truoc.filter((x) => x.viec === 'ban').length, `lượt ${l}`);
    assert.ok(truoc.some((x) => x.viec === 'ban'), `lượt ${l} phải có ít nhất một vòng bình thường`);
    for (const x of kb.sk) assert.ok(Math.abs(x.gia - 1252) < 40);
    // mỗi vòng hỏng: bán thấp hơn mua đúng 0,3 điểm
    const loi = kb.sk.filter((x) => x.loi);
    for (let i = 0; i < loi.length; i += 2) near(loi[i].gia - loi[i + 1].gia, 0.3, 1e-9);
  }
  assert.ok(luc.size >= 8, 'giây hỏng phải thay đổi giữa các lượt');
});

test('Bài 3: số tiền trong nhật ký khớp số tiền tính theo giây phản ứng', () => {
  for (const g of [0.1, 0.4, 0.7, 2, 7.4, 23.9, 60]) {
    const kb = kichBan(3), mat = nhatKy(kb, kb.hong + g, true).ds.filter((x) => x.loi && x.tien).reduce((s, x) => s - x.tien, 0);
    assert.equal(mat, matSau(g), `${g} giây`);
    assert.equal(nhatKy(kb, kb.hong + g, true).giu, false, 'dừng xong thì không còn giữ gì');
  }
  // lãi lỗ từng vòng bình thường = chênh giá trừ 0,4 điểm phí
  const kb = kichBan(1), mua = kb.sk.find((x) => x.viec === 'mua'), ban = kb.sk.find((x) => x.viec === 'ban');
  near((ban.gia - mua.gia - 0.4) * HD * 100_000, ban.tien, 1);
});

test('Bài 3: chốt khóa đúng luật, không khóa trước khi máy hỏng', () => {
  const kb = kichBan(7);
  const v5 = khoa(kb, { vong: 5 }), v20 = khoa(kb, { vong: 20 }), l2 = khoa(kb, { lo: 0.02 }), l5 = khoa(kb, { lo: 0.05 });
  for (const k of [v5, v20, l2, l5]) assert.ok(k.t >= kb.hong);
  assert.ok(v5.t < v20.t && l2.t < l5.t);
  assert.ok(l2.tien <= -0.02 * VON && l2.tien > -0.02 * VON - MAT_VONG);
  assert.ok(matKhiKhoa(kb, v5) <= 3 * MAT_VONG);
  assert.equal(khoa(kb, { vong: 5, lo: 0.05 }).vi, 'vong');
  assert.equal(khoa(kb, {}), null); assert.equal(matKhiKhoa(kb, null), MAT_HET, 'bỏ cả hai chốt thì bảng phải ra số của lúc không chốt');
  assert.equal(lenhTruoc(kb), 4); assert.equal(v5.t - kb.hong, 1); assert.equal(v20.t - kb.hong, 8);
  for (let l = 1; l <= 100; l++) for (const c of [{ vong: 5 }, { lo: 0.02 }]) assert.ok(khoa(kichBan(l), c).t >= kichBan(l).hong, `lượt ${l} khóa nhầm lúc máy còn tốt`);
});

test('Bài 3: bảng cả năm', () => {
  assert.equal(matDungHinh(0), 40 * 3 * 100_000);
  assert.equal(matDungHinh(0.02), 2e6); assert.equal(matDungHinh(0.05), 5e6);
  near(vongMotNgay(), 50, 2);
  near(khoaNham({ vong: 5 }), 54, 1); near(khoaNham({ lo: 0.02 }), 75, 1); near(khoaNham({ lo: 0.05 }), 4, 0.5);
  assert.equal(khoaNham({ vong: 20 }), 0);
  assert.ok(khoaNham({ vong: 5, lo: 0.02 }) > khoaNham({ vong: 5 }));
});

test('Bài 3: Knight Capital 440 triệu đô la trong 45 phút (tr. 10)', () => near(440e6 / (45 * 60), 163_000, 100));

test('Bài 3: hàm kiểm nhận đúng thứ bài ghi ra', () => {
  assert.ok(ND.kiemVan({ luot: 2, che: 'buoc', oan: null, dung: { luot: 2, t: 21.4, giay: 7.4 }, cu: [7.4], chot: { vong: 5, lo: 0 }, chay2: { vong: 5, lo: 0 } }));
  assert.ok(ND.kiemVan({ dung: null, luot: 3, oan: 6.2 }));
  assert.ok(!ND.kiemVan({ dung: { giay: 3 } })); assert.ok(!ND.kiemVan({ chot: { vong: 7, lo: 0 } }));
});

test('Bài 3: cảnh giải thích khớp mô phỏng và phần đặt giới hạn', async () => {
  const { CAT, GIAY, khung, LAP, PHUT, VON_CON } = await import('./canh.js');
  near(khung(GIAY[0]).mat, matSau(5) / 1e6, 1e-9); assert.equal(LAP.length, 12);
  for (let i = 0; i < 12; i += 2) near(LAP[i][1] - LAP[i + 1][1], 0.3, 1e-9);
  assert.deepEqual(PHUT.map((p) => Math.round(p.con * 10) / 10), [74.7, 49.7, 28.7]); near(VON_CON.at(-1)[1], (VON - MAT_HET) / 1e6, 1e-9);
  assert.deepEqual(CAT.map((c) => [c.s, Math.round(c.mat * 100) / 100]), [[1, 0.21], [8, 1.68], [14.5, 3.15]]);
  for (const c of CAT) near(VON_CON.findLast(([s]) => s <= c.s)[1], c.con, 0.22, 'điểm khóa nằm trên đường vốn');
});
