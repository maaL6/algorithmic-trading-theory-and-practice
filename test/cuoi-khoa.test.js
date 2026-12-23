import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chamDe, chayThi, DE, deCua, nenChay, NHO_MAY, quaNgoai, quaTrong, SO_LAI, tachCach } from '../src/sim/thi.js';
import { conLai } from '../src/core/con-lai.js';
import { DUONG } from '../src/data/lessons.js';
import { emptyState } from '../src/core/state.js';
import { CACH, diemThi, donThi, loiPhe, VIET } from '../src/data/tot-nghiep.js';
import { PHE } from '../src/data/tot-nghiep-chu.js';
import { GT } from '../src/ban/chu.js';
import { TERMS } from '../src/data/thuat-ngu.js';
import { pct, signedPct } from '../src/core/format.js';

const G = ['quan-tinh', 'hoi-quy', 'luoi'], C = ['vung', 'dinh', 'thu', 'muoi'], CA = G.flatMap((g) => C.map((c) => `${g}/${c}`));
const chay = (k, x, lan) => chayThi(k, ...tachCach(x), deCua(k, lan));
const qua = (k, lan) => CA.filter((x) => nenChay(chay(k, x, lan)));
const LAN = Array.from({ length: SO_LAI }, (_, i) => i + 1), MOI_DE = DE.flatMap((_, k) => [0, ...LAN].map((lan) => [k, lan]));
const depNhat = (k, lan) => CA.reduce((a, b) => (chay(k, b, lan).trong.nam > chay(k, a, lan).trong.nam ? b : a));
const de = (x, them) => ({ gt: tachCach(x)[0], chinh: tachCach(x)[1], do: [x], mo: true, ...them });

test('Cuối khóa: thị trường A và C có lợi thế thật, B không có gì, D lọt cửa nhờ may rồi lỗ', () => {
  assert.deepEqual(qua(0), ['quan-tinh/vung', 'quan-tinh/dinh']);
  assert.ok(chayThi(0, 'quan-tinh', 'vung').that.nam > 0.05);
  assert.deepEqual(qua(1), []);
  assert.ok(Math.max(...CA.map((x) => chay(1, x).trong.nam)) > 0.4, 'B phải có một bộ trông rất đẹp trong mẫu');
  assert.ok(qua(2).includes('hoi-quy/vung') && !qua(2).some((x) => x.startsWith('quan-tinh')));
  // Màn hình nói C hợp với cả hồi quy lẫn lưới.
  for (const g of ['hoi-quy', 'luoi']) assert.ok(qua(2).includes(`${g}/vung`) && chayThi(2, g, 'vung').that.nam > 0.05, g);
  assert.deepEqual(qua(3), ['luoi/vung', 'luoi/dinh', 'luoi/thu']);
  for (const c of ['vung', 'dinh', 'thu']) assert.ok(chayThi(3, 'luoi', c).that.nam < 0);
});

test('Cuối khóa: thị trường làm lại luôn là giá mới, và công bằng như bốn thị trường gốc', () => {
  assert.equal(new Set(MOI_DE.map(([k, lan]) => { const d = deCua(k, lan); return `${d.kieu}/${d.hat}`; })).size, 4 * (SO_LAI + 1), 'không được gặp lại giá đã mở');
  for (const k of [0, 1, 2, 3]) assert.equal(new Set(LAN.map((lan) => qua(k, lan).length > 0 && deCua(k, lan).kieu)).size, 2, `${DE[k].ten} phải có lúc đổi đáp án`);
  for (const [k, lan] of MOI_DE.filter(([, l]) => l)) {
    const { kieu } = deCua(k, lan), ds = qua(k, lan), o = `${DE[k].ten} lần ${lan}: ${ds}`, nam = (x) => chay(k, x, lan).that.nam;
    // Chọn cặp tham số kiểu nào cũng có một giả thuyết đạt trong mẫu, nên bỏ mà chưa mở thì luôn sai.
    for (const c of C) assert.ok(G.some((g) => quaTrong(chay(k, `${g}/${c}`, lan))), `${o} ${c}`);
    assert.ok(!ds.includes(depNhat(k, lan)), `${o}: cách đẹp nhất trong mẫu không được là đáp án`);
    if (kieu === 'quan-tinh') assert.ok(k < 2 && ds.includes('quan-tinh/vung') && nam('quan-tinh/vung') > 0.05 && ds.every((x) => x.startsWith('quan-tinh')), o);
    else if (kieu === 'hoi-quy') { assert.ok(k > 1 && !ds.some((x) => x.startsWith('quan-tinh')), o); for (const x of ['hoi-quy/vung', 'luoi/vung']) assert.ok(ds.includes(x) && nam(x) > 0.05, o); }
    else if (k < 2) assert.ok(!ds.length && chay(k, depNhat(k, lan), lan).trong.nam > 0.35, `${o}: phải có một bộ trông rất đẹp trong mẫu`);
    else assert.ok(ds.includes('luoi/vung') && ds.every((x) => x.startsWith('luoi') && nam(x) < 0), o);
  }
});

test('Cuối khóa: số lần lưới lọt cửa nhờ may trên thị trường không có gì', () => {
  let n = 0;
  for (let hat = NHO_MAY.tu; hat < NHO_MAY.tu + NHO_MAY.thiTruong; hat++) if (nenChay(chayThi(0, 'luoi', 'vung', { kieu: 'khong', hat }))) n++;
  assert.equal(n, NHO_MAY.lot);
});

test('Cuối khóa: bỏ khi chưa mở chỉ đúng nếu đã thử đủ ba giả thuyết và không cách nào đạt trong mẫu', () => {
  const bo = (k, ds) => chamDe(k, { ...de(ds.at(-1)), do: ds, mo: false, quyet: 'bo' });
  // Lối tắt cũ: để nguyên lựa chọn có sẵn, chạy một lần rồi bỏ.
  for (let k = 0; k < 4; k++) assert.equal(bo(k, ['quan-tinh/vung']), false);
  // Đủ ba giả thuyết mà vẫn sai, vì ở cả bốn nơi luôn có một cách đạt trong mẫu, chọn cặp tham số kiểu nào cũng vậy.
  for (let k = 0; k < 4; k++) for (const c of C) {
    assert.ok(G.some((g) => quaTrong(chayThi(k, g, c))), `${DE[k].ten} ${c}`);
    assert.equal(bo(k, G.map((g) => `${g}/${c}`)), false);
  }
});

test('Cuối khóa: không lối bấm mù nào đủ điểm', () => {
  const viet = Object.fromEntries(Object.keys(VIET).map((n) => [n, { chu: 'x', y: [true, true, false] }]));
  const cham = (quyet, chon) => diemThi({ viet, de: Object.fromEntries(DE.map((_, k) => { const x = chon(k), d = de(x, { quyet }); return [k, { ...d, dung: chamDe(k, d) }]; })) });
  for (const x of CA) for (const quyet of ['chay', 'bo']) assert.equal(cham(quyet, () => x).xong, false, `luôn ${quyet} với ${x}`);
  // Luôn mở cách lãi nhất trong mẫu rồi luôn bỏ, hay luôn chạy, cũng không xong.
  const dep = (k) => CA.reduce((a, b) => (chay(k, b).trong.nam > chay(k, a).trong.nam ? b : a));
  for (const quyet of ['chay', 'bo']) assert.equal(cham(quyet, dep).xong, false, quyet);
  // Làm lại bao nhiêu lần, ở ô nào, cứ một kiểu bấm thì vẫn không đủ ba nơi đúng trong đó có một nơi cho chạy.
  const dungO = (k, x, quyet) => [0, ...LAN].some((lan) => chamDe(k, { ...de(x(k, lan), { quyet }), lan }));
  for (const x of [...CA.map((c) => () => c), depNhat]) assert.ok(DE.filter((_, k) => dungO(k, x, 'chay')).length < 3, `làm lại mãi mà luôn chạy ${x(0, 0)}`);
  // Làm theo đúng tiêu chí với cách “Giữa vùng ổn định” thì xong.
  const thang = DE.map((_, k) => { const x = ['quan-tinh/vung', 'hoi-quy/vung', 'hoi-quy/vung', 'luoi/vung'][k], d = de(x, { quyet: quaNgoai(chay(k, x)) ? 'chay' : 'bo' }); return { ...d, dung: chamDe(k, d) }; });
  assert.deepEqual(diemThi({ viet, de: { ...thang } }), { viet: 9, de: 4, chay: true, xong: true });
});

test('Cuối khóa: lời phê của mọi cách ở mọi thị trường khớp với số tính ra', () => {
  for (const [k, lan] of MOI_DE) for (const x of CA) for (const quyet of ['chay', 'bo']) {
    const d = { ...de(x, { quyet }), ...(lan && { lan }) }, dung = chamDe(k, d), r = chay(k, x, lan), t = loiPhe(k, d, dung), kieu = deCua(k, lan).kieu, o = `${DE[k].ten} lần ${lan} ${x} ${quyet}: ${t}`;
    assert.ok(!/undefined|NaN|null|−−|\+−/.test(t), o);
    assert.equal(dung, quaTrong(r) && (quyet === 'chay') === quaNgoai(r), o);
    const co = (cau) => t.includes(cau), bo = quyet === 'bo';
    assert.equal(co(PHE.khong), kieu === 'khong', o);
    if (!quaTrong(r)) { assert.ok(co(PHE.chuaDat(r.trong.ret <= 0 && PHE.lo(pct(-r.trong.nam, 1)), r.trong.lenh < 300 && String(r.trong.lenh))) && !dung, o); continue; }
    assert.equal(co(bo ? PHE.nenBo : PHE.vanChay), !quaNgoai(r), o);
    if (!quaNgoai(r)) assert.ok(co(r.ngoai.nam < 0 ? PHE.ngoaiLo(PHE.lo(pct(-r.ngoai.nam, 1))) : PHE.ngoaiGiam(signedPct(r.ngoai.nam, 1), signedPct(r.trong.nam, 1))), o);
    // Lời phê phải nói đúng thứ làm kết quả phồng lên: một đỉnh cao nhất, hay nhiều cặp tham số.
    for (const dinh of [true, false]) if (co(PHE.phong(PHE.lai(pct(Math.abs(r.that.nam), 1)), dinh)) || co(PHE.phong(PHE.lo(pct(Math.abs(r.that.nam), 1)), dinh))) { assert.ok((dinh ? /dinh/ : /thu|muoi/).test(x) && r.that.nam > 0, o); assert.ok(nenChay(chay(k, `${tachCach(x)[0]}/vung`, lan)), o); }
    if (co(PHE.dungMaLo)) assert.ok(r.that.ret < 0 && dung, o);
    for (const cau of [PHE.mayMan(pct(r.that.nam, 1), bo), PHE.vanLai(pct(r.that.nam, 1), bo)]) if (co(cau)) assert.ok(r.that.nam > 0, o);
    if (co(PHE.tranhLo(pct(-r.that.nam, 1)))) assert.ok(r.that.nam < 0 && bo, o);
    // Sai quy trình hay đúng, lời phê luôn phải nói lý do chứ không chỉ nói thị trường hợp với gì.
    assert.ok(t.length > 60, o);
  }
  const boSom = { ...de('luoi/vung'), do: ['quan-tinh/vung', 'hoi-quy/vung', 'luoi/vung'], mo: false, quyet: 'bo' };
  assert.ok(loiPhe(1, boSom, false).startsWith(PHE.boSom(`${GT['hoi-quy'].ten}, ${CACH.vung[0].toLowerCase()}${CACH.vung.slice(1)}`)));
});

test('Cuối khóa: mỗi bước ba ý, ý nào cũng có trang sách hoặc ghi rõ là của web, thuật ngữ đều có giải thích', () => {
  assert.equal(Object.keys(VIET).length, 9);
  for (const [n, { hoi, y, tu }] of Object.entries(VIET)) {
    assert.ok(hoi.endsWith('?') && y.length === 3 && tu.length, n);
    for (const [t, trang, them] of y) {
      assert.ok(t.length > 20 && !/[.]$/.test(t), t);
      assert.ok(trang ? /^\d+(–\d+)?(, \d+(–\d+)?)*$/.test(trang) : /của web|this site’s/.test(them), t);
    }
    for (const k of tu) assert.ok(TERMS[k], k);
  }
});

test('Cuối khóa: dữ liệu hỏng bị bỏ, dữ liệu đúng được giữ', () => {
  const t = { viet: { 1: { chu: 'abc', y: [true, false, true] } }, de: { 0: { gt: 'luoi', chinh: 'vung', do: ['luoi/vung'], mo: true, quyet: 'chay', dung: true } } };
  assert.deepEqual(donThi(t), { thi: t, bo: 0 });
  const chua = { 1: { gt: 'luoi', chinh: 'vung', do: CA, mo: false, quyet: 'bo', dung: false } };
  assert.deepEqual(donThi({ de: chua }).thi.de, chua);
  const lai = { 1: { lan: 3, gt: 'luoi', chinh: 'vung', do: ['luoi/vung'], mo: true, quyet: 'bo', dung: true } };
  assert.deepEqual(donThi({ de: lai }), { thi: { viet: {}, de: lai }, bo: 0 });
  // Số lần hỏng thì về thị trường gốc chứ không bỏ cả mục.
  for (const lan of [0, -1, 1.5, SO_LAI + 1, '2', null]) assert.deepEqual(donThi({ de: { 0: { ...t.de[0], lan } } }), { thi: { viet: {}, de: t.de }, bo: 0 });
  assert.equal(donThi({ viet: { 12: {} }, de: { 0: { gt: 'x' }, 9: {} } }).bo, 3);
  assert.equal(donThi({ viet: { toString: { chu: 'x' } }, de: { length: { gt: 'luoi', chinh: 'vung', do: [] } } }).bo, 2);
  assert.equal(donThi({ de: { 1: { gt: 'luoi', chinh: 'vung', do: [], mo: false, quyet: 'chay' } } }).thi.de[1].quyet, undefined);
  // Đã mở hay đã quyết mà chưa từng chạy cách đó thì màn hình không có gì để bấm, nên phải trả về lúc chưa mở.
  assert.deepEqual(donThi({ de: { 1: { gt: 'luoi', chinh: 'vung', do: [], mo: true, quyet: 'chay', dung: true } } }).thi.de[1], { gt: 'luoi', chinh: 'vung', do: [], mo: false });
  assert.equal(donThi({ de: { 1: { gt: 'luoi', chinh: 'vung', do: ['luoi/vung'], mo: false, quyet: 'bo', dung: true } } }).thi.de[1].quyet, undefined);
});

test('Cuối khóa: xong bài cuối khóa chưa phải là xong khóa học', () => {
  const s = emptyState(), lam = (ids) => Object.fromEntries(ids.map((id) => [id, { done: true }]));
  assert.deepEqual(conLai(s), { bai: 64, boss: 12, desk: true, het: false });
  assert.deepEqual(conLai({ ...s, lessons: { ...lam(['1', 'boss-1']), 2: { stage: 1 } } }), { bai: 63, boss: 11, desk: true, het: false });
  const du = { ...s, lessons: lam(DUONG) };
  assert.equal(conLai(du).het, false);
  assert.equal(conLai({ ...du, desk: { ...s.desk, toi: 9 } }).het, true);
  // Đã từng đi tới bước 9 rồi làm lại từ đầu thì vẫn tính.
  assert.equal(conLai({ ...du, desk: { ...s.desk, lanTruoc: [{ giaThuyet: 'luoi', chinh: 'vung', hong: 9 }] } }).het, true);
  assert.equal(conLai({ ...du, desk: { ...s.desk, lanTruoc: [{ giaThuyet: 'luoi', chinh: 'vung', hong: 6 }] } }).het, false);
});
