import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cat, DAI, demDoi, DOI, GIA, DEM, KHAC, NAM, LAI, NHOM, SO_NAM, THE, tomTat, tuongLai, VET } from './mo-phong.js';
import ND from './noi-dung.js';
import * as CANH from './canh.js';

test('b37: vết cắt 7/3 đạt, dời một năm về bên nào cũng trượt', () => {
  assert.equal(Math.round(cat(7).trong * 100), 5);
  assert.equal(Math.round(cat(7).ngoai * 100), 13);
  assert.deepEqual(VET.filter((k) => cat(k).dat), [7, 9]);
  assert.ok(!cat(6).dat && !cat(8).dat);
});

test('b37: nhãn từng năm đúng với đường giá đang vẽ', () => {
  DAI.forEach((k, i) => {
    const d = GIA[DEM + (i + 1) * NAM] / GIA[DEM + i * NAM] - 1;
    assert.ok(k === 'len' ? d > 0.15 : k === 'xuong' ? d < -0.15 : Math.abs(d) < 0.12, `năm ${i + 1}: ${k} ${d}`);
  });
  assert.ok(DAI.slice(7).every((k) => k !== 'ngang'), 'ba năm cuối không có năm đi ngang');
  assert.ok(DAI.every((k, i) => k !== 'ngang' || LAI[i] < 0), 'năm đi ngang nào cũng lỗ');
  assert.deepEqual([...new Set(DAI)].map((k) => DAI.filter((x) => x === k).length), [4, 4, 2]);
});

test('b37: số thị trường đổi kết luận khi dời vạch một năm', () => {
  assert.equal(demDoi(200), DOI);
  for (const goc of [1000, 2000]) assert.ok(Math.abs(demDoi(200, goc) - DOI) < 15, 'hạt khác vẫn chừng một phần ba');
});

test('b37: 200 năm thứ 11', () => {
  const ds = tuongLai(), t = tomTat(ds);
  assert.equal(ds.length, SO_NAM);
  assert.equal(t.ngay.lo, 92);
  assert.equal(t.giay.lo, 12);
  assert.equal(t.giay.ngoai, 125);
  assert.equal(t.giay.tranh + t.giay.lo_co_hoi, t.giay.ngoai);
  assert.equal(t.giay.tranh, 84);
  assert.ok(t.giay.tb > t.ngay.tb && t.ngay.tb > 0);
  // "cứ 10 năm có một năm mất từ … trở lên"
  assert.equal(ds.filter((d) => d.ngay <= t.ngay.xau).length, 20);
});

test('b37: 12 bộ năm khác, ghi sổ trước lúc nào cũng cắt bớt năm lỗ', () => {
  const bo = Array.from({ length: KHAC.bo }, (_, i) => tomTat(tuongLai(i + 1)));
  const ngay = bo.map((t) => t.ngay.lo), giay = bo.map((t) => t.giay.lo);
  assert.deepEqual([Math.min(...ngay), Math.max(...ngay)], KHAC.ngay);
  assert.deepEqual([Math.min(...giay), Math.max(...giay)], KHAC.giay);
  // Lãi trung bình thì không chắc hơn: có bộ ghi sổ trước còn kém, nên màn hình chỉ nói hai cách gần nhau.
  assert.ok(bo.some((t) => t.giay.tb < t.ngay.tb) && bo.every((t) => Math.abs(t.giay.tb - t.ngay.tb) < 0.035));
});

test('b37: thẻ khớp hàm kiểm dữ liệu', () => {
  const xep = Object.fromEntries(THE.map((x) => [x.id, x.nhom]));
  assert.ok(ND.kiemVan({ thu: [7, 6, 9], mo: true, xep, cham: true, lan: 2 }));
  assert.ok(THE.every((x) => NHOM.some((n) => n.id === x.nhom)) && NHOM.every((n) => THE.some((x) => x.nhom === n.id)));
  assert.ok(!ND.kiemVan({ thu: [0] }) && !ND.kiemVan({ xep: { la: 'trong' } }));
});

test('b37: cảnh giải thích xếp đủ mười năm theo market regime, và đếm đúng số năm lỗ', () => {
  assert.deepEqual(CANH.NHOM_NAM.map((g) => g.map((i) => i + 1)), [[1, 3, 8, 10], [4, 9], [2, 5, 6, 7]]);
  assert.equal(new Set(CANH.CHO).size, 10); assert.ok(CANH.NHOM_NAM[2].every((i) => i < CANH.CHIA));
  const { ds, tt } = CANH.nam11(), k = CANH.khung(99); assert.equal(k.giay, SO_NAM); assert.equal(CANH.khung(12.5).ngay, SO_NAM);
  assert.equal(ds.filter((d) => d.ngay < 0).length, tt.ngay.lo); assert.equal(ds.filter((d) => d.sau !== null && d.sau < 0).length, tt.giay.lo);
});
