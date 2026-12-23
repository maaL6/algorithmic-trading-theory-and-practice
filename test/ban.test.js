import { test } from 'node:test';
import assert from 'node:assert/strict';
import { banDoCua, chayBan, chayHoSo, DAU, DOAN, HAT, haoPhiThat, KIEU, oVung, thaNgauNhien, thiTruongBan, thuDoi, TY_LE, viThe, GIA_THUYET } from '../src/sim/ban.js';
import { buocCho, CAN, daKhoa, deskMoi, doiTruong, donDesk, ghiLan, lechAi, quayVe, thieu, TRUONG } from '../src/ban/truong.js';
import { MINUTES, parseImport, serialize, emptyState } from '../src/core/state.js';
import { lessonById } from '../src/data/lessons.js';
import { demTyLe } from './dem-ty-le.mjs';

const du = { ...deskMoi(), phi: 0.95, chinh: 'vung', boiDung: 1.5, cachDat: 'chia', doTre: 0.5, loi: 0, toi: 9 };
const GT = Object.keys(GIA_THUYET);

test('Bàn: làm vừa đủ thì cả ba giả thuyết đi hết 9 bước, cùng lựa chọn cho cùng kết quả', () => {
  for (const giaThuyet of GT) {
    const r = chayHoSo({ ...du, giaThuyet });
    assert.equal(r.hong, null, giaThuyet);
    assert.ok(r.buoc[9].ret > 0 && r.buoc[9].dungTai === null, giaThuyet);
    assert.ok(r.buoc[4].lenh >= 300);
    assert.deepEqual(chayHoSo({ ...du, giaThuyet }).buoc[9].equity, r.buoc[9].equity);
  }
});

test('Bàn: tối ưu quá tay trả giá trên dữ liệu chưa thấy', () => {
  for (const giaThuyet of GT) for (const chinh of ['thu', 'muoi']) {
    const r = chayHoSo({ ...du, giaThuyet, chinh });
    assert.equal(r.hong, 6, `${giaThuyet}/${chinh}`);
    assert.ok(r.buoc[5].nam > chayHoSo({ ...du, giaThuyet }).buoc[5].nam, 'bước 5 phải đẹp hơn bàn vừa đủ');
  }
});

test('Bàn: quên phí hay vay quá tay có hậu quả ở bước sau, còn dữ liệu trễ thì gần như không', () => {
  for (const giaThuyet of GT) {
    for (const phi of [0, 0.25]) assert.equal(chayHoSo({ ...du, giaThuyet, phi }).hong, 8, `${giaThuyet} phí ${phi}`);
    // Ba luật quyết định theo giá hôm qua và giữ ít nhất hết phiên: trễ vài giây tốn thêm rất ít, kể cả khi đặt một lần hết khối lượng.
    for (const doTre of [2, 5]) for (const cachDat of ['chia', 'mot-lan']) assert.equal(chayHoSo({ ...du, giaThuyet, doTre, cachDat }).hong, null, `${giaThuyet} trễ ${doTre} ${cachDat}`);
    assert.ok(chayHoSo({ ...du, giaThuyet, leverage: 5 }).buoc[9].dungTai > 0, `${giaThuyet} đòn bẩy 5`);
  }
});

test('Bàn: giá tới chậm tốn nhiều nhất 0,05 điểm mỗi round trip', () => {
  const tre = (doTre) => haoPhiThat({ doTre, cachDat: 'chia' }).tre;
  assert.deepEqual([0.5, 2, 5].map(tre), [0, 0.02, 0.05]);
});

// Lệnh lỡ là lệnh mà giá chạy đi ngay, nên chờ được giá rẻ hơn vẫn thua chia nhỏ. Đo trên nhiều thị trường, không chỉ thị trường của desk.
test('Bàn: chỉ đặt limit order không còn là món hời so với chia nhỏ', () => {
  const N = 120, tb = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  for (const giaThuyet of GT) {
    let tin = 0, khop = 0, hon = 0, dKhop = 0, dLo = 0;
    const chia = [], cho = [];
    for (let s = 1; s <= N; s++) {
      const q = { giaThuyet, phi: 0.95, i: DAU.i, j: DAU.j, boCua: true, boiDung: 99, doTre: 0.5 };
      const a = chayBan(7000 + s, { ...q, cachDat: 'chia' }).buoc[9], b = chayBan(7000 + s, { ...q, cachDat: 'cho' }).buoc[9];
      chia.push(a.ret); cho.push(b.ret); if (a.ret > b.ret) hon++;
      tin += b.tin; khop += b.khop; dKhop += b.diemKhop * b.khop; dLo += b.diemLo * (b.tin - b.khop);
      assert.equal(a.khop, a.tin);
    }
    assert.ok(tb(cho) < tb(chia) - 0.02, `${giaThuyet}: chờ ${tb(cho)}, chia ${tb(chia)}`);
    assert.ok(hon > 0.7 * N, `${giaThuyet}: chia nhỏ hơn ở ${hon}/${N} thị trường`);
    assert.ok(khop / tin > 0.72 && khop / tin < 0.78, `${giaThuyet}: fill rate ${khop / tin}`);
    assert.ok(dLo / (tin - khop) > dKhop / khop + 1, `${giaThuyet}: lệnh lỡ ${dLo / (tin - khop)}, lệnh khớp ${dKhop / khop}`);
  }
  assert.deepEqual(chayHoSo({ ...du, giaThuyet: 'luoi', cachDat: 'cho' }).buoc[9].equity, chayHoSo({ ...du, giaThuyet: 'luoi', cachDat: 'cho' }).buoc[9].equity);
});

test('Bàn: màn hình lấy đúng cặp tham số, bảng 25 × 7 và phần chạy không leverage', () => {
  for (const giaThuyet of GT) {
    const d = { ...du, giaThuyet }, r = chayHoSo(d), b = banDoCua(giaThuyet, d), [[i, j]] = r.buoc[5].o;
    assert.deepEqual([i, j], oVung(b)); assert.equal(b[i][j].nam, r.buoc[5].nam);
    assert.deepEqual(chayHoSo({ ...d, chinh: `o-${i}-${j}` }).buoc[9].ret, r.buoc[9].ret);
    assert.deepEqual([chayHoSo({ ...d, chinh: 'thu', toi: 5 }).buoc[5].o.length, chayHoSo({ ...d, chinh: 'muoi', toi: 5 }).buoc[5].o.length], [5, 10]);
    const v = chayHoSo({ ...d, leverage: 2.17 }).buoc[9];
    assert.equal(v.khongVay.ret, r.buoc[9].ret); assert.equal(v.nguong, r.buoc[9].nguong); assert.equal(r.buoc[9].khongVay, undefined);
    // Lỗi còn sót làm bước 5 sai: có kèm con số trên dữ liệu sạch với cùng cặp tham số.
    assert.notEqual(chayHoSo({ ...d, loi: 3, toi: 6 }).buoc[5].namSach, undefined); assert.equal(r.buoc[5].namSach, undefined);
  }
});

test('Bàn: paper trading lỗ mà chưa chạm ngưỡng dừng thì chưa đủ để kết luận, vẫn đi tiếp được', () => {
  const lo = chayHoSo({ ...du, giaThuyet: 'hoi-quy', chinh: 'dinh' });
  assert.ok(lo.buoc[7].ret < 0 && lo.buoc[7].dat && lo.buoc[7].chuaRo && lo.hong === null);
  const lai = chayHoSo({ ...du, giaThuyet: 'hoi-quy' }); assert.ok(lai.buoc[7].ret > 0 && !lai.buoc[7].chuaRo);
});

test('Bàn: đổi từng quyết định một cho đúng kết quả khi chạy lại', () => {
  const d = { ...du, giaThuyet: 'quan-tinh', leverage: 2.17 }, goc = chayHoSo(d).buoc[9].ret, ds = thuDoi(d);
  assert.deepEqual(ds.map((x) => x.k).sort(), ['boiDung', 'cachDat', 'chinh', 'doTre', 'leverage', 'phi']);
  for (const x of ds) { assert.notEqual(x.v, d[x.k]); const r = chayHoSo({ ...d, [x.k]: x.v }); assert.equal(r.hong, x.hong); assert.equal(r.buoc[9]?.ret, x.ret); }
  const con = ds.filter((x) => !x.hong).map((x) => Math.abs(x.ret - goc)); assert.deepEqual(con, [...con].sort((a, b) => b - a));
  assert.ok(ds.findIndex((x) => !x.hong) === ds.filter((x) => x.hong).length, 'phương án không đạt giữa chừng xếp trên cùng');
});

test('Bàn: tín hiệu không nhìn trước giá của chính phiên đó', () => {
  const { prices } = thiTruongBan(HAT['quan-tinh'], KIEU['quan-tinh']);
  const f = GIA_THUYET['quan-tinh'].viThe, t = 500;
  const doi = Float64Array.from(prices); for (let i = t; i < doi.length; i++) doi[i] *= 1.3;
  assert.equal(viThe(prices, 10, 0.005, f)[t], viThe(doi, 10, 0.005, f)[t]);
  assert.equal(DOAN.liveEnd - DOAN.smallEnd, 250);
});

test('Bàn: trên giá ngẫu nhiên thì sau phí thuật toán thường lỗ', () => {
  for (const giaThuyet of GT) { const r = thaNgauNhien({ ...du, giaThuyet, chinh: null }, 100); assert.ok(r[50] < 0, `${giaThuyet} ${r[50]}`); }
});

test('Bàn: tỷ lệ gãy in trên màn hình đếm lại đúng', async () => { assert.deepEqual(await demTyLe(TY_LE.thiTruong), TY_LE); });

test('Hồ sơ bàn: đổi quyết định thì chạy lại từ bước bị ảnh hưởng, ngưỡng dừng bị khóa', () => {
  const d = { ...du, giaThuyet: 'luoi' }, GOC = { giaThuyet: 'luoi', loi: 0, doTre: 0.5, cachDat: 'chia', phi: 0.95, chinh: 'vung', boiDung: 1.5 };
  assert.equal(doiTruong(d, 'chinh', 'dinh').toi, 4);
  assert.equal(doiTruong(d, 'phi', 1.5).toi, 0);
  assert.equal(doiTruong(d, 'leverage', 2).toi, 8); assert.equal(doiTruong(d, 'leverage', 2).boiDung, d.boiDung);
  // Đổi qua đổi lại một quyết định phía trước không mở được khóa ngưỡng dừng một cách im lặng.
  const lach = doiTruong(doiTruong(d, 'phi', 1.5), 'phi', d.phi);
  assert.equal(lach.boiDung, undefined); assert.deepEqual(lach.lanTruoc, [{ ...GOC, hong: 9, doi: true }]);
  // Đang gãy mà sửa ngay trong hồ sơ thì lịch sử ghi là gãy, kể cả khi ngưỡng dừng vẫn giữ.
  const g = doiTruong({ ...d, toi: 8 }, 'cachDat', 'cho', 8);
  assert.deepEqual([g.toi, g.boiDung, g.lanTruoc], [7, d.boiDung, [{ ...GOC, hong: 8 }]]);
  assert.equal(doiTruong({ ...d, toi: 6 }, 'aiTra', 'cham', 6).lanTruoc.length, 0);
  assert.equal(doiTruong(d, 'phi', d.phi).toi, 9);
  assert.equal(doiTruong(d, 'aiTra', 'cham').toi, 9);
  assert.ok(daKhoa(d, 'boiDung') && !daKhoa({ ...d, toi: 6 }, 'boiDung'));
  const v = quayVe({ ...d, moKet: { luoi: 2 } }, 6);
  assert.deepEqual([v.toi, v.chinh, v.boiDung, v.moKet, v.phi, v.lanTruoc.length, v.oDau], [0, undefined, undefined, { luoi: 2 }, 0.95, 1, true]);
  assert.deepEqual(thieu(v, 5), ['chinh']);
  assert.deepEqual(thieu(quayVe(d, 8, ['phi']), 5), ['phi', 'chinh']);
  assert.deepEqual([buocCho(v), buocCho({ ...v, oDau: undefined }), buocCho(d), buocCho({ ...d, toi: 6 }), buocCho({ ...d, toi: 6 }, 6), buocCho(deskMoi())], [1, 4, 9, 7, 6, 1]);
});

test('Hồ sơ bàn: leverage không lẳng lặng theo sang lần thử sau, lịch sử ghi đủ quyết định và kết quả', () => {
  const d = { ...du, giaThuyet: 'luoi', leverage: 2.17 }, { hong, buoc } = chayHoSo(d);
  for (const v of [quayVe(d, hong, [], buoc), doiTruong(d, 'chinh', 'dinh', hong, buoc), doiTruong(d, 'cachDat', 'cho', hong, buoc)]) {
    assert.equal(v.leverage, null); assert.deepEqual(thieu({ ...v, chinh: 'vung', boiDung: 1 }, 9), ['leverage']);
    const x = v.lanTruoc[0];
    assert.deepEqual([x.leverage, x.boiDung, x.cachDat, x.doi], [2.17, 1.5, 'chia', true]);
    assert.ok(Math.abs(x.b9 - buoc[9].ret) < 1e-4 && Math.abs(x.b5 - buoc[5].nam) < 1e-4 && Math.abs(x.b6 - buoc[6].nam) < 1e-4); assert.equal(x.dung, buoc[9].dungTai ?? undefined);
  }
  // Đổi chính leverage thì chỉ chạy lại bước 9, và lần chạy trước vẫn được ghi.
  const l = doiTruong(d, 'leverage', 1, hong, buoc); assert.deepEqual([l.leverage, l.toi, l.lanTruoc.length], [1, 8, 1]);
  assert.deepEqual(doiTruong(l, 'leverage', 1.09).lanTruoc.length, 1);
  // Dừng ở bước 9 thì ghi phiên bị dừng.
  const g = { ...d, leverage: 5 }, k = chayHoSo(g); assert.equal(ghiLan(g, null, k.buoc).dung, k.buoc[9].dungTai);
  assert.ok(lechAi({ giaThuyet: 'hoi-quy', aiTra: 'cham' }) && lechAi({ giaThuyet: 'quan-tinh', aiTra: 'qua-da' }) && !lechAi({ giaThuyet: 'luoi', aiTra: 'qua-da' }) && !lechAi({ giaThuyet: 'luoi', aiTra: 'chua-biet' }) && !lechAi({ aiTra: 'cham' }));
});

test('Hồ sơ bàn: xuất nhập giữ nguyên, trường hỏng bị bỏ riêng', () => {
  const s = emptyState();
  s.desk = { ...du, giaThuyet: 'hoi-quy', chinh: 'o-12-3', name: 'Sông Hồng', moKet: { 'hoi-quy': 1, luoi: 3 }, lanTruoc: [{ giaThuyet: 'luoi', chinh: null, hong: 6 }, ghiLan({ ...du, giaThuyet: 'luoi', leverage: 1.09 }, null, chayHoSo({ ...du, giaThuyet: 'luoi', leverage: 1.09 }).buoc)] };
  assert.deepEqual(parseImport(serialize(s)).state.desk, s.desk);
  const v = quayVe({ ...s.desk, toi: 6 }, 6); assert.deepEqual(donDesk(v, MINUTES), { desk: v, bo: 0 });
  // Hồ sơ lưu từ bản cũ: moKet là một con số, đã qua bước 9 khi chưa có mục leverage.
  const cu = donDesk({ ...s.desk, moKet: 2, toi: 9, leverage: null }, MINUTES); assert.deepEqual([cu.desk.moKet, cu.desk.toi, cu.desk.leverage, cu.bo], [{ 'hoi-quy': 2 }, 9, null, 0]);
  const r = donDesk({ ...s.desk, phi: 7, chinh: 'o-30-1', giaThuyet: 'x', lanTruoc: [1, { giaThuyet: 'luoi', hong: 3 }] }, MINUTES);
  assert.equal(r.desk.phi, undefined); assert.equal(r.desk.toi, 0); assert.equal(r.desk.lanTruoc.length, 0); assert.ok(r.bo >= 5);
  for (const f of Object.values(TRUONG)) { assert.ok(lessonById[f.bai]); assert.ok(f.buoc >= 1 && f.buoc <= 9); for (const o of f.options ?? []) assert.ok(f.hop(o.v) && o.ten && o.y); }
  for (const c of Object.values(CAN).flat()) assert.ok(c in TRUONG);
});

test('So với giá ngẫu nhiên: thị trường không có lợi thế hiếm khi vượt mốc 5% cao nhất', () => {
  for (const [giaThuyet, chinh] of [['quan-tinh', 'dinh'], ['hoi-quy', 'thu'], ['luoi', 'vung']]) {
    const d = { ...du, giaThuyet, chinh }, moc = thaNgauNhien(d), khac = thaNgauNhien(d, 100, 9000);
    const vuot = khac.filter((x) => moc.filter((y) => y < x).length >= 190).length;
    assert.ok(vuot <= 11, `${giaThuyet} ${chinh}: ${vuot}/100`);
  }
});
