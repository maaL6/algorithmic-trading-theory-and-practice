import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DAU, KIEU as KIEU_BAN, NGUONG, NS, haoPhiThat, thiTruongBan } from '../../sim/ban.js';
import { boGiau, daSoLai, GIAO, HE, KIEUS, lai, LECH, loat, LUAT, mayChon, MAY_LON, N, namLa, NAM, PHI, phanVi, SO_TT, seedGiua, soBo, tha, thiTruong, THUOC, tranDau } from './mo-phong.js';
import ND, { THE } from './noi-dung.js';

const pt = (x) => Math.round(x * 100);

test('Bài 12: cùng luật, cùng phí với bàn của người học', () => {
  assert.equal(N, NS[DAU.i]); assert.equal(LECH, NGUONG[DAU.j]);
  assert.equal(N, 12); assert.equal(LECH, 0.005);
  const p = haoPhiThat({ doTre: 0.5, cachDat: 'chia' });
  assert.equal(PHI, p.phi + p.truot); assert.equal(PHI, 0.95);
});

test('Bài 12: máy sinh giá trùng với máy của bàn khi thị trường chỉ có một kiểu', () => {
  const a = thiTruong(7, [{ tu: 0, kieu: 'ngang' }]), b = thiTruongBan(7, { days: 280, vol: 0.004, trend: 0, giu: 0, lech: 0.0085, ve: 0.8 });
  assert.deepEqual(a.prices, b.prices);
  assert.ok(KIEU_BAN.luoi);
});

test('Bài 12: bảng điểm trên 200 thị trường mỗi kiểu', () => {
  const dem = LUAT.map((l) => KIEUS.map((k) => lai(loat(l, k))));
  assert.deepEqual(dem, [[0, 176, 54], [184, 1, 37], [200, 3, 79]]);
  assert.deepEqual(LUAT.map((l) => KIEUS.map((k) => pt(phanVi(loat(l, k), 0.5)))), [[-38, 24, -20], [19, -42, -21], [25, -31, -8]]);
  // Câu "luật nào thắng lớn khi đi ngang thì thua lớn khi có xu hướng" và "cột cuối không luật nào có đa số lãi".
  for (const l of LUAT) { assert.notEqual(daSoLai(l, 'ngang'), daSoLai(l, 'xuhuong')); assert.ok(!daSoLai(l, 'manh')); }
});

test('Bài 12: hình vẽ là thị trường đứng gần giữa, không phải cái đẹp', () => {
  for (const k of KIEUS) for (const l of LUAT) {
    assert.ok(Math.abs(tranDau(seedGiua(k), k).kq[l].ret - phanVi(loat(l, k), 0.5)) < 0.02, `${l}/${k}`);
    assert.equal(tranDau(seedGiua(k), k).kq[l].ret > 0, daSoLai(l, k));
  }
});

test('Bài 12: quán tính và hồi quy luôn đặt lệnh ngược nhau', () => {
  for (const k of KIEUS) { const { kq } = tranDau(3, k); kq['quan-tinh'].pos.forEach((p, i) => assert.equal(p, -kq['hoi-quy'].pos[i] + 0)); }
});

test('Bài 12: trộn 600 năm, không cách nào lãi quá nửa, chia đều ít có lãi nhất mà năm xấu nhẹ nhất', () => {
  assert.deepEqual(GIAO.map((g) => pt(lai(namLa(g)) / namLa(g).length)), [38, 37, 47, 26]);
  assert.deepEqual(GIAO.map((g) => pt(phanVi(namLa(g), 0.05))), [-48, -58, -48, -20]);
  assert.deepEqual(GIAO.map((g) => pt(phanVi(namLa(g), 0.5))), [-19, -17, -6, -12]);
  assert.equal(namLa('chia').length, 600);
});

test('Bài 12: trận giấu tên, máy chọn theo 60 phiên đầu', () => {
  const m = mayChon();
  assert.deepEqual([pt(m.giu.lai / m.giu.vao), pt(m.doi.lai / m.doi.vao)], [70, 26]);
  const l = mayChon(MAY_LON.bo, MAY_LON.tu);
  assert.deepEqual([pt(l.giu.lai / l.giu.vao), pt(l.doi.lai / l.doi.vao)], [pt(MAY_LON.giu), pt(MAY_LON.doi)]);
  assert.deepEqual([0, 1, 2, 7, 8, 199].map(soBo), [21808, 1, 2, 7, 8, 199]);
  assert.equal(new Set(Array.from({ length: 200 }, (_, i) => soBo(i))).size, 200);
  for (let b = 0; b < 200; b++) {
    const ds = boGiau(soBo(b));
    assert.equal(ds.filter((t) => t.doan.length === 2).length, 1);
    for (const t of ds) for (const d of t.doan.slice(1)) assert.ok(d.tu > HE && d.tu < NAM && d.kieu !== t.doan[0].kieu);
  }
  // Bộ mở đầu: thị trường đi ngang rõ rồi thành có xu hướng, lưới đang lãi hóa lỗ.
  const t = boGiau(soBo(0)).find((x) => x.doan.length === 2);
  assert.deepEqual(t.doan.map((d) => d.kieu), ['ngang', 'xuhuong']);
  assert.ok(t.truoc.luoi > 0.05 && t.kq.luoi < -0.2 && t.kq['quan-tinh'] > 0.1);
  // Thị trường biến động mạnh trong bộ mở đầu phải nhảy cả hai chiều quanh giá đầu, cả lúc xem trước lẫn cả năm, và không luật nào có lãi.
  const nhay = boGiau(soBo(0)).find((x) => x.doan[0].kieu === 'manh'), lech = (g) => [Math.min(...g), Math.max(...g), g.at(-1)].map((v) => v / nhay.gia[0] - 1);
  for (const [thap, cao, cuoi] of [lech(nhay.gia.slice(0, HE)), lech(nhay.gia)]) assert.ok(thap < -0.05 && cao > 0.1 && Math.abs(cuoi) < 0.1, `${thap} ${cao} ${cuoi}`);
  for (const l of LUAT) assert.ok(nhay.kq[l] < 0, l);
});

test('Bài 12: đoạn tập đọc luật khớp với vị thế máy tính ra', () => {
  for (let i = 1; i < HE; i++) {
    const g = THUOC.gia[i - 1] / THUOC.tb[i - 1] - 1;
    assert.equal(THUOC.pos['quan-tinh'][i], g > LECH ? 1 : g < -LECH ? -1 : 0, `phiên ${i}`);
  }
  assert.equal(tha(thiTruong(3, [{ tu: 0, kieu: 'ngang' }]), 'luoi').pos.length, NAM);
  assert.equal(SO_TT, 200);
});

test('Bài 12: bấm lần lượt ba nhóm không xếp trúng được các thẻ', () => {
  const nhom = ['nhanh', 'tin', 'nhieu'];
  for (let lech = 0; lech < 3; lech++) assert.ok(THE.filter((t, i) => t.dung === nhom[(i + lech) % 3]).length <= 5);
});

test('Bài 12: dữ liệu ván chơi được nhận, rác bị từ chối', () => {
  const van = { luat: 'luoi', doan: { luoi: { ngang: 'lai', xuhuong: 'lo' } }, da: ['quan-tinh'], vao: true, bo: 2, giao: { 0: 'luoi', 2: 'ngoai' }, chay: true, xep: Object.fromEntries(THE.map((t) => [t.id, t.dung])), cham: true };
  assert.ok(ND.kiemVan(van));
  for (const hong of [{ luat: 'x' }, { da: ['x'] }, { giao: { 3: 'luoi' } }, { giao: { 0: 'x' } }, { bo: 200 }, { xep: { x: 'tin' } }, { la: 1 }]) assert.ok(!ND.kiemVan(hong), JSON.stringify(hong));
});

test('Bài 12: cảnh giải thích dùng đúng hai hình của phần thử, kết quả đảo chiều giữa hai năm', async () => {
  const { GIAY, khung, NAMS } = await import('./canh.js');
  for (const n of NAMS) for (const l of n.luat) { assert.ok(Math.abs(l.con - 100 * (1 + tranDau(seedGiua(n.k), n.k).kq[l.id].ret)) < 1e-9); assert.ok(Math.abs(l.von.at(-1)[1] - l.con) < 1e-6); assert.equal(l.von.length, NAM + 1); }
  assert.deepEqual(NAMS.map((n) => n.luat.map((l) => Math.round(l.con))), [[63, 119, 123], [124, 58, 69]]);
  assert.equal(khung(GIAY[0]).phien, HE); assert.equal(khung(GIAY[0] + GIAY[1]).phien, NAM);
});
