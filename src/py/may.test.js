import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { loadPyodide } from 'pyodide';
import { EN } from '../core/lang.js';
import { KHOA_LOI, KHUNG_PY, dichLoi, tenThieu } from './may.js';

const theoBan = (vi, en) => (EN ? en : vi); // câu mong đợi ở bản đang chạy

let chayPy;
before(async () => { chayPy = (await loadPyodide()).runPython(KHUNG_PY); });

function chay(ma, kiem = '') {
  const ra = { in: '', inCa: '', ca: [], loi: null };
  ra.loi = JSON.parse(chayPy(ma, kiem, (loai, a, b) => {
    if (loai === 'in') ra[a === 'ma' ? 'in' : 'inCa'] += b;
    if (loai === 'ca') ra.ca.push(JSON.parse(a));
  }));
  return ra;
}
const dat = (r) => r.ca.map((c) => c.dat);

test('Mã đúng: in ra và ca kiểm', () => {
  const r = chay('def sma(x, n):\n    return sum(x[-n:]) / n\nprint("xong", sma([1, 2, 3], 2))', 'kiem("a", lambda: sma([1,2,3],2), 2.5)\nkiem("b", lambda: 0.1 + 0.2, 0.3)');
  assert.equal(r.in, 'xong 2.5\n');
  assert.deepEqual(dat(r), [true, true]);
  assert.equal(r.loi, null);
});

test('So sánh: sai số, kiểu, list, dict', () => {
  const r = chay('', `
kiem("ngoài sai số", lambda: 1.2, 1, sai_so=0.1)
kiem("trong sai số", lambda: 1.05, 1, sai_so=0.1)
kiem("số nguyên phải khớp hẳn", lambda: 12_000_000_001, 12_000_000_000)
kiem("True không phải 1", lambda: True, 1)
kiem("list gần đúng", lambda: [0.1 + 0.2, (1, 2)], (0.3, [1, 2]))
kiem("list lệch", lambda: [1, 2, 5], [1, 2, 3])
kiem("list ngắn", lambda: [1], [1, 2])
kiem("dict thiếu", lambda: {"A": 1}, {"A": 1, "B": 2})
kiem("dict lệch", lambda: {"A": [1, 4]}, {"A": [1, 2]})
kiem("quên return", lambda: None, 3)
kiem("nan", lambda: float("nan"), float("nan"))
kiem("điều kiện", lambda: 0.5, lambda v: 0 < v < 1, can="số từ 0 tới 1")
kiem("điều kiện sai kiểu", lambda: "x", lambda v: 0 < v < 1)
kiem("generator", lambda: (i for i in range(3)), [0, 1, 2])
from decimal import Decimal
kiem("Decimal", lambda: Decimal("1.1"), 1.1)
kiem_loi("báo lỗi", lambda: int("a"), ValueError)
kiem_loi("không báo lỗi", lambda: 1, ValueError)
kiem_loi("sai tên hàm không tính là báo lỗi", lambda: khong_co(1))
`);
  assert.equal(r.loi, null);
  assert.deepEqual(dat(r), [false, true, false, false, true, false, false, false, false, false, true, true, false, false, true, true, false, false]);
  const chu = Object.fromEntries(r.ca.map((c) => [c.ten, c.ghiChu]));
  assert.equal(chu['list lệch'], theoBan('Ở phần tử [2]: cần 3 nhưng lại nhận được 5.', 'At result[2]: expected 3 but got 5.'));
  assert.equal(chu['list ngắn'], theoBan('Cần 2 phần tử nhưng lại nhận được 1.', 'Expected a length of 2 but got 1.'));
  assert.equal(chu['dict thiếu'], theoBan("Thiếu key 'B'.", "Missing key 'B'."));
  assert.equal(chu['dict lệch'], theoBan("Ở key ['A'][1]: cần 2 nhưng lại nhận được 4.", "At result['A'][1]: expected 2 but got 4."));
  assert.match(chu['quên return'], theoBan(/quên return/, /forgotten a return/));
  assert.match(chu['điều kiện sai kiểu'], theoBan(/thuộc kiểu str/, /has type str/));
  assert.match(chu.generator, theoBan(/kiểu list .* kiểu generator/, /type list .* type generator/));
  assert.equal(r.ca[12].mong, theoBan('thỏa điều kiện của test này', 'meets this test’s condition'));
  assert.deepEqual([r.ca[15].mong, r.ca[15].nhan], theoBan(['báo lỗi ValueError', 'báo lỗi ValueError'], ['raises ValueError', 'raised ValueError']));
  assert.equal(r.ca[11].mong, 'số từ 0 tới 1');
});

test('False thay cho 0: chỉ báo sai kiểu, không kèm gợi ý về cách tính', () => {
  const r = chay('', `
kiem("một số", lambda: False, 0, goi_y="gợi ý")
kiem("một", lambda: True, 1, goi_y="gợi ý")
kiem("chiều ngược", lambda: 0, False, goi_y="gợi ý")
kiem("trong list", lambda: [0, False], [0, 0], goi_y="gợi ý")
kiem("sai cả giá trị", lambda: True, 0, goi_y="gợi ý")
kiem("list sai thêm chỗ khác", lambda: [False, 3], [0, 0], goi_y="gợi ý")
kiem("kiểu khác hẳn", lambda: "x", False, goi_y="gợi ý")
`);
  assert.ok(dat(r).every((x) => x === false));
  const chu = r.ca.map((c) => c.ghiChu);
  assert.equal(chu[0], theoBan('Giá trị đúng rồi, chỉ sai kiểu dữ liệu. Bạn dùng 0 thay cho False.', 'The value is right and only its type is wrong. Use 0 instead of False.'));
  assert.match(chu[1], theoBan(/dùng 1 thay cho True\.$/, /Use 1 instead of True\.$/));
  assert.match(chu[2], theoBan(/dùng False thay cho 0\.$/, /Use False instead of 0\.$/));
  assert.match(chu[3], theoBan(/^Ở phần tử \[1\]: giá trị đúng rồi.*thay cho False\.$/, /^At result\[1\]: the value is right.*instead of False\.$/));
  assert.equal(chu[4], 'gợi ý');
  assert.match(chu[5], /gợi ý$/, 'còn chỗ sai giá trị thì vẫn giữ gợi ý');
  assert.equal(chu[6], 'gợi ý');
});

test('Tra theo tên trên list: nói tới dict, không nói tới phép chia', () => {
  const r = chay('def f():\n    return [0.2] * 5\ndef g(t):\n    return t["price"]', 'kiem("k", lambda: f()["A"], 0.2)\nkiem("m", lambda: g([1]), 1)\nkiem("s", lambda: g("price"), 1)');
  const cau = r.ca.map((c) => dichLoi(c.loi.loai, c.loi.goc, c.loi.dong === null));
  assert.match(cau[0], theoBan(/Test tra kết quả theo tên.*gặp list.*trả về dict/, /The test looks this value up by name.*is a list.*return a dict/));
  assert.match(cau[1], theoBan(/^Đây là list .*cần một dict/, /^This is a list.*need a dict/));
  assert.match(cau[2], theoBan(/^Đây là str /, /^This is a string/));
  for (const c of cau) assert.doesNotMatch(c, /\/\//);
  assert.match(dichLoi('TypeError', 'list indices must be integers or slices, not float'), /\/\//);
  assert.doesNotMatch(dichLoi('TypeError', 'list indices must be integers or slices, not tuple'), /\/\//);
});

test('Số dòng trỏ đúng mã người học', () => {
  assert.equal(chay('a = 1\nb = 2\n1 / 0').loi.dong, 3);
  assert.equal(chay('def f(x):\n    y = 0\n    return x / y\n\nf(1)').loi.dong, 3);
  assert.equal(chay('import json\n\njson.loads("{")').loi.dong, 3, 'lỗi trong thư viện thì trỏ về dòng gọi');
  assert.equal(chay('x = 1\nif x\n    pass').loi.dong, 2);
  assert.equal(chay('x = 1\ndef f():\nreturn 1').loi.dong, 3);
  const r = chay('def f(x):\n    return x["a"]', 'kiem("k", lambda: f({}), 1)');
  assert.equal(r.ca[0].loi.dong, 2);
  assert.match(r.ca[0].loi.nguyenVan, theoBan(/ma_cua_ban\.py", line 2[\s\S]*x\["a"\][\s\S]*KeyError: 'a'/, /your_code\.py", line 2[\s\S]*x\["a"\][\s\S]*KeyError: 'a'/));
  assert.doesNotMatch(r.ca[0].loi.nguyenVan, /<test>|_chay/);
});

test('Mỗi lần chạy một không gian tên mới', () => {
  chay('x = 5\nimport random, decimal\nrandom.seed(1)\ndecimal.getcontext().prec = 3');
  assert.equal(chay('print(x)').loi.loai, 'NameError');
  const lan = () => chay('import random\nprint(random.random())').in;
  assert.notEqual(lan(), lan());
  assert.equal(chay('from decimal import Decimal\nprint(Decimal(1) / 3)').in, `0.${'3'.repeat(28)}\n`);
});

test('Ca kiểm: tên thiếu, tên đè hàm có sẵn, ma, in_ra', () => {
  const r = chay('sum = 3\nso = 1\ndef tang():\n    global so\n    so += 1\n    print("tăng")\nprint("chào")', `
kiem("thiếu", lambda: khong_co(1), 1)
kiem("sum vẫn là sum", lambda: sum([1, 2]), 3)
tang()
kiem("ma nhìn giá trị mới", lambda: ma.so, 2)
kiem("in", lambda: in_ra.strip(), "chào")
kiem("in trong ca", lambda: tang(), None)
`);
  assert.deepEqual(dat(r), [false, true, true, true, true]);
  assert.equal(r.ca[0].loi.dong, null);
  assert.match(dichLoi(r.ca[0].loi.loai, r.ca[0].loi.goc, true), theoBan(/Test cần tên khong_co/, /The test needs khong_co/));
  assert.equal(r.in, 'chào\n', 'chữ in ra lúc kiểm không lẫn vào phần in chính');
});

test('Ca kiểm viết hỏng thì báo lỗi chứ không coi là đạt', () => {
  const r = chay('x = 1', 'kiem("a", lambda: x, 1)\nkiem("b", y, 1)');
  assert.deepEqual(dat(r), [true]);
  assert.equal(r.loi.trongKiem, true);
});

test('In quá nhiều thì cắt bớt', () => {
  const r = chay('for i in range(100_000):\n    print(i)');
  assert.ok(r.in.length < 20_100);
  assert.match(r.in, theoBan(/In quá nhiều/, /Too much output/));
});

test('Lớp, dataclass, __main__, exit, input, đệ quy', () => {
  const r = chay('from dataclasses import dataclass\n@dataclass\nclass Lenh:\n    gia: "float"\n    kl: int = 100\nif __name__ == "__main__":\n    print(Lenh(1.5))');
  assert.equal(r.in, 'Lenh(gia=1.5, kl=100)\n');
  assert.equal(chay('exit()').loi.loai, 'SystemExit');
  assert.match(dichLoi('RuntimeError', chay('input("?")').loi.goc), theoBan(/nhập từ bàn phím/, /keyboard input/));
  assert.equal(chay('def f(n):\n    return f(n + 1)\nf(0)').loi.loai, 'RecursionError');
  assert.equal(chay('print(1)').in, '1\n', 'vẫn chạy tiếp được sau lỗi đệ quy');
});

test('Lỗi hay gặp đều có câu giải thích riêng', () => {
  // mã: [câu bản tiếng Việt, câu bản tiếng Anh]
  const ma = {
    'if True\n    pass': [/dấu hai chấm/, /colon missing/], 'x = (1, 2': [/chưa đóng/, /never closed/], 'x = 1)': [/Thừa một dấu \)/, /extra \)/], 'x = "a': [/nháy đóng/, /closing quote/], 'x = [1 2]': [/dấu phẩy/, /comma/],
    'if x = 1:\n    pass': [/==/, /==/], 'return 1': [/ngoài hàm/, /outside any function/], 'break': [/vòng lặp/, /inside a loop/], 'x = “a”': [/Bàn phím điện thoại/, /Phone keyboards/], '2x = 1': [/chữ số/, /digit/],
    'def f():\nx = 1': [/thụt vào/, /indented/], 'x = 1\n  y = 2': [/thụt vào/, /is indented/], 'if 1:\n    x = 1\n  y = 2': [/lùi ra/, /moves back out/], 'if 1:\n\tx = 1\n        y = 2': [/tab|lùi ra/, /tabs|moves back out/],
    'gia': [/chưa được định nghĩa/, /isn’t defined/], 'def f():\n    x += 1\nf()': [/biến riêng của hàm/, /local variable/],
    '1 + "a"': [/giữa int và str/, /between an int and a string/], '"a" + 1': [/Chỉ nối được str/, /add a string to a string, and this is an int/], 'None + 1': [/quên return/, /missing its return/], '1 < "a"': [/so sánh </, /with </], 'x = 1\nx()': [/int nên không gọi/, /This is an int, so you can’t call it/],
    'def f(a): pass\nf()': [/thiếu 1 tham số: 'a'/, /missing 1 argument: 'a'/], 'def f(a, b): pass\nf()': [/thiếu 2 tham số: 'a' và 'b'/, /missing 2 arguments: 'a' and 'b'/], 'def f(a): pass\nf(1, 2)': [/nhiều nhất 1 tham số nhưng bạn đưa vào 2/, /at most 1 argument, but you passed 2/], 'def f(): pass\nf(b=1)': [/tham số tên b/, /parameter called b/],
    'None[0]': [/None/, /None/], '(1)[0]': [/\[ \]/, /\[ \]/], 'for i in 5: pass': [/Không lặp qua/, /loop over an int/], '[1][0.5]': [/phải là int/, /has to be an int/], 'range(1.5)': [/cần int/, /needs an int but got a float/], '{[]: 1}': [/key của dict/, /a list as a dict key/],
    'float("1,5")': [/dấu chấm/, /dot for decimals/], 'a, b = 1, 2, 3': [/vế trái/, /on the left/], 'max([])': [/dãy rỗng/, /empty sequence/], 'import math\nmath.sqrt(-1)': [/căn/, /square root/], '1/0': [/chia cho 0/, /divided by 0/], '[1][5]': [/n − 1/, /n − 1/],
    '{}["VNM"]': [/key 'VNM'/, /no key 'VNM'/], '[].them(1)': [/tên them/, /a list, which has no .* called them/], 'import math\nmath.x': [/math không có x/, /math library has no x/], 'import numpy': [/numpy/, /numpy/], 'from math import x': [/math không có x/, /math library has no x/],
    'assert False': [/assert/, /assert/], 'raise NotImplementedError': [/còn để trống/, /still empty/], 'd = {1: 1}\nfor k in d: d[k + 1] = 1': [/đang lặp/, /while looping/],
    'import threading\nthreading.Thread(target=print).start()': [/thread/, /thread/], '2.0 ** 10000': [/quá lớn/, /too large/], 'next(iter([]))': [/hết phần tử/, /after the last item/], 'open("gia.csv")': [/Không có file/, /no such file/], '[0] * 10**12': [/bộ nhớ/, /memory/], '[0] * 10**9': [/bộ nhớ/, /memory/],
  };
  for (const [m, mau] of Object.entries(ma)) {
    const { loi } = chay(m);
    assert.ok(loi, `phải có lỗi: ${m}`);
    const cau = dichLoi(loi.loai, loi.goc);
    assert.match(cau, theoBan(...mau), `${m} -> ${loi.loai}: ${loi.goc}`);
    assert.doesNotMatch(cau, /undefined|\[object/);
  }
  assert.equal(dichLoi('LoiLa', 'abc.'), theoBan('Python báo lỗi LoiLa: abc.', 'Python raised LoiLa: abc.'));
});

test('Hai bản có cùng bộ câu, không thiếu chỗ trống nào của khung Python', async () => {
  const vi = await import('./chu.js'), en = await import('./chu.en.js');
  for (const b of ['LOI', 'KHUNG', 'CHAY']) {
    assert.deepEqual(Object.keys(en[b]).sort(), Object.keys(vi[b]).sort(), b);
    for (const k of Object.keys(vi[b])) assert.equal(typeof en[b][k], typeof vi[b][k], `${b}.${k}`);
  }
  const cho = (s) => (s.match(/\{\w+\}/g) ?? []).sort();
  for (const k of Object.keys(vi.KHUNG)) assert.deepEqual(cho(en.KHUNG[k]), cho(vi.KHUNG[k]), k);
  assert.deepEqual([...KHOA_LOI].sort(), Object.keys(vi.LOI).sort(), 'mỗi câu trong LOI có đúng một mẫu dùng tới');
});

test('Nháp cũ thiếu tên hàm thì bị nhận ra', () => {
  const mau = 'N = 20\n\nclass Bot:\n    def __init__(self, ex):\n        self.ex = ex\n\n    def step(self):\n        pass\n\ndef fill(order, tick):\n    return 0\n';
  assert.deepEqual(tenThieu(mau, mau), []);
  assert.deepEqual(tenThieu(mau, 'class Bot:\n    def mot_nhip(self): pass\ndef fill(o, t): return 1'), ['step']);
  assert.deepEqual(tenThieu(mau, 'refill = 1'), ['Bot', 'step', 'fill'], 'chỉ nhận tên đứng riêng, không nhận một phần của tên khác');
});
