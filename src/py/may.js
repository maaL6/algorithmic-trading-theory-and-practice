// Máy chạy Python thật (Pyodide) trong một Worker, dùng được cả khi mở trang bằng file://.
// Python nằm sẵn trong thư mục py/ cạnh en.js và vi.js (scripts/dong-goi-py.mjs tạo ra), không tải gì từ mạng.
// Mọi chữ hiện ra cho người học nằm ở chu.js và chu.en.js.
import { EN } from '../core/lang.js';
import { CHAY, KHUNG, LOI, kieu } from './chu.js';

// ---------------------------------------------------------------- Phần Python
// Chạy mã người học rồi chạy các ca kiểm. Mỗi lần gọi _chay dùng một module __main__ mới.
// Khung chỉ có một bản: chữ của từng thứ tiếng đi vào qua _CHU, một chuỗi JSON (cũng là chuỗi Python hợp lệ).
export const KHUNG_PY = `import json\n_CHU = json.loads(${JSON.stringify(JSON.stringify(KHUNG))})\n` + String.raw`
import builtins, io, linecache, math, numbers, sys, traceback, types, warnings

TEN_FILE = _CHU["tenFile"]
FILE_KIEM = _CHU["fileKiem"]
GIOI_HAN_IN = 20_000   # ký tự cho mỗi phần, để vòng lặp in vô tận không làm đầy bộ nhớ của trang
GIOI_HAN_DE_QUY = sys.getrecursionlimit()


def _noi(khoa, **o):
    """Câu trong _CHU, điền các chỗ trống."""
    return _CHU[khoa].format(**o)


def _cau(cho, khoa, **o):
    """Câu báo khác nhau, kèm vị trí nếu nằm trong list hay dict."""
    s = _noi(khoa, **o)
    return _noi("tai", cho=cho, cau=s) if cho else s[:1].upper() + s[1:]


class _Ra(io.TextIOBase):
    """Thay stdout và stderr: đẩy chữ ra trang ngay, để mã bị ngắt giữa chừng vẫn thấy phần đã in."""
    encoding = "utf-8"

    def __init__(self, gui):
        self.gui = gui
        self.da_in = []
        self.mo("ma")

    def mo(self, phan):
        self.phan, self.con, self.lan, self.gom, self.dai = phan, GIOI_HAN_IN, 0, [], 0

    def writable(self):
        return True

    def write(self, s):
        if not isinstance(s, str):
            raise TypeError(f"write() argument must be str, not {type(s).__name__}")
        if self.con > 0 and s:
            cat = s[:self.con]
            self.con -= len(cat)
            if self.con <= 0:
                cat += f"\n{_CHU['inQuaNhieu']}\n"
            self.gom.append(cat)
            self.dai += len(cat)
            self.lan += 1
            # Vài trăm lần đầu gửi ngay từng lần, sau đó gom lại cho đỡ tốn.
            if self.lan < 400 or self.dai > 1000 or self.con <= 0:
                self.flush()
        return len(s)

    def flush(self):
        if self.gom:
            chu, self.gom, self.dai = "".join(self.gom), [], 0
            if self.phan == "ma":
                self.da_in.append(chu)
            self.gui("in", self.phan, chu)


def _hien(v):
    """repr ngắn gọn, không bao giờ ném lỗi."""
    try:
        if isinstance(v, (list, tuple, str)) and len(v) > 200:
            return _noi("catBot", dau=repr(v[:12])[:300], n=len(v))
        s = repr(v)
    except Exception as e:
        return _noi("khongHien", kieu=type(v).__name__, loi=type(e).__name__)
    return s if len(s) <= 400 else s[:400] + " …"


def _gan(a, b, sai_so):
    if a == b or (a != a and b != b):
        return True
    if sai_so is None:
        if isinstance(a, int) and isinstance(b, int):
            return False
        try:
            return math.isclose(a, b, rel_tol=1e-10, abs_tol=1e-9)
        except TypeError:
            return abs(a - b) <= 1e-9
    try:
        return abs(a - b) <= sai_so
    except TypeError:      # Decimal trừ float
        return abs(float(a) - float(b)) <= float(sai_so)


def _bang(a, b):
    try:
        return bool(a == b)
    except Exception:
        return False


def _khac(a, b, sai_so, cho=""):
    """None nếu a khớp b, ngược lại trả câu nói khác ở đâu ("" khi không có gì đáng nói thêm)."""
    lech = _cau(cho, "lech", can=_hien(b), nhan=_hien(a)) if cho else ""
    if a is None and b is not None:
        return lech or _CHU["quenReturn"]
    if b is None or isinstance(b, bool) or isinstance(a, bool):
        if type(a) is type(b) and a == b:
            return None
        # False == 0 và True == 1, nên ở đây chỉ có kiểu là sai.
        so = isinstance(a, numbers.Number) and isinstance(b, numbers.Number)
        return _cau(cho, "chiSaiKieu", can=_hien(b), nhan=_hien(a)) if so and a == b else lech
    if isinstance(b, numbers.Number) and isinstance(a, numbers.Number):
        return None if _gan(a, b, sai_so) else lech
    if isinstance(b, (list, tuple)) and isinstance(a, (list, tuple)):
        for i, (x, y) in enumerate(zip(a, b)):
            k = _khac(x, y, sai_so, f"{cho or _CHU['phanTu']}[{i}]")
            if k is not None:
                return k
        if len(a) == len(b):
            return None
        return _cau(cho, "soPhanTu", can=len(b), nhan=len(a))
    if isinstance(b, dict) and isinstance(a, dict):
        for k in b:
            if k not in a:
                return _cau(cho, "thieuKhoa", k=_hien(k))
        for k in a:
            if k not in b:
                return _cau(cho, "thuaKhoa", k=_hien(k))
        for k in b:
            r = _khac(a[k], b[k], sai_so, f"{cho or _CHU['khoa']}[{_hien(k)}]")
            if r is not None:
                return r
        return None
    try:
        if bool(a == b):
            return None
    except Exception:
        pass
    if type(a) is not type(b):
        return _cau(cho, "lechKieu", can=type(b).__name__, nhan=type(a).__name__)
    return lech


def _ta_loi(e):
    """Loại lỗi, nguyên văn, và dòng cuối cùng thuộc mã người học (None nếu lỗi không đi qua đó)."""
    dong = dau = None
    tb = e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == TEN_FILE:
            dau, dong = dau or tb, tb.tb_lineno
        tb = tb.tb_next
    if isinstance(e, SyntaxError) and e.filename == TEN_FILE:
        dong = e.lineno
    try:
        chu = "".join(traceback.TracebackException(type(e), e, dau).format())
    except Exception:
        chu = type(e).__name__
    try:
        goc = str((e.msg or e) if isinstance(e, SyntaxError) else e)
    except Exception:
        goc = ""
    return {"loai": type(e).__name__, "goc": goc, "dong": dong, "nguyenVan": chu.rstrip()}


def _khong_nhap(loi_nhac=""):
    raise RuntimeError("input() is not available here")


def _don_dep():
    """Trả các trạng thái dùng chung về như mới, kẻo lần chạy trước ảnh hưởng lần sau."""
    sys.setrecursionlimit(GIOI_HAN_DE_QUY)
    if m := sys.modules.get("random"):
        m.seed()
    if m := sys.modules.get("decimal"):
        m.setcontext(m.Context())
    if m := sys.modules.get("logging"):
        m.root.handlers.clear()
        m.root.setLevel(m.WARNING)


def _chay(ma, de_kiem, gui):
    ra = _Ra(gui)
    mod = types.ModuleType("__main__")
    hoc = mod.__dict__
    hoc["__builtins__"] = builtins
    linecache.cache[TEN_FILE] = (len(ma), None, [d + "\n" for d in ma.split("\n")], TEN_FILE)

    def bat_dau(ten):
        gui("batDauCa", str(ten), "")
        ra.mo("kiem")

    def ghi(ten, dat, nhan, mong, ghi_chu=None, loi=None):
        ra.flush()
        gui("ca", json.dumps({"ten": str(ten), "dat": dat, "nhan": nhan, "mong": mong,
                              "ghiChu": ghi_chu or None, "loi": loi}), "")

    def kiem(ten, ham, mong=True, sai_so=None, goi_y=None, can=None):
        """Một ca kiểm. mong là giá trị cần có, hoặc một hàm nhận kết quả rồi trả True/False."""
        bat_dau(ten)
        chu_mong = can or (_CHU["dieuKien"] if callable(mong) else _hien(mong))
        try:
            nhan = ham() if callable(ham) else ham
        except BaseException as e:
            return ghi(ten, False, None, chu_mong, goi_y, _ta_loi(e))
        if callable(mong):
            try:
                khac = None if mong(nhan) else ""
            except Exception:
                khac = _noi("saiKieuKetQua", kieu=type(nhan).__name__)
            if khac is not None and nhan is None:
                khac = _CHU["quenReturn"]
        else:
            khac = _khac(nhan, mong, sai_so)
            if khac and _bang(nhan, mong):
                goi_y = None  # chỉ sai kiểu, gợi ý về cách tính sẽ làm người học sửa nhầm chỗ đúng
        if khac is None:
            return ghi(ten, True, _hien(nhan), chu_mong)
        ghi(ten, False, _hien(nhan), chu_mong, " ".join(x for x in (khac, goi_y) if x))

    def kiem_loi(ten, ham, loai=Exception, goi_y=None):
        """Ca kiểm đạt khi ham() báo đúng loại lỗi."""
        bat_dau(ten)
        chu_mong = _CHU["canLoi"] if loai is Exception else _noi("canLoiLoai", loai=loai.__name__)
        try:
            nhan = ham()
        except loai as e:
            # Gõ sai tên hàm cũng là một lỗi, nhưng không phải lỗi mà ca này chờ.
            if not (loai is Exception and isinstance(e, NameError)):
                return ghi(ten, True, _noi("daBaoLoi", loai=type(e).__name__), chu_mong)
            return ghi(ten, False, None, chu_mong, goi_y, _ta_loi(e))
        except BaseException as e:
            return ghi(ten, False, None, chu_mong, goi_y, _ta_loi(e))
        ghi(ten, False, _hien(nhan), chu_mong, goi_y)

    class _Ma:
        """Nhìn thẳng vào biến của người học ở thời điểm hiện tại: ma.so_du"""
        def __getattr__(self, ten):
            if ten in hoc:
                return hoc[ten]
            raise NameError(f"name {ten!r} is not defined")

    cu = sys.stdout, sys.stderr, sys.modules.get("__main__"), builtins.input
    loi = None
    try:
        sys.stdout = sys.stderr = ra
        sys.modules["__main__"] = mod
        builtins.input = _khong_nhap
        _don_dep()
        with warnings.catch_warnings():
            try:
                exec(compile(ma, TEN_FILE, "exec", dont_inherit=True), hoc)
            except BaseException as e:
                loi = _ta_loi(e)
            ra.flush()
            if loi is None and de_kiem.strip():
                # Ca kiểm thấy mọi tên của người học, trừ tên đè lên hàm có sẵn của Python (sum, max...).
                ns = {k: v for k, v in hoc.items() if not hasattr(builtins, k)}
                ns.update(kiem=kiem, kiem_loi=kiem_loi, ma=_Ma(), in_ra="".join(ra.da_in), ma_nguon=ma)
                try:
                    exec(compile(de_kiem, FILE_KIEM, "exec", dont_inherit=True), ns)
                except BaseException as e:
                    loi = {**_ta_loi(e), "trongKiem": True}
                ra.flush()
    finally:
        sys.stdout, sys.stderr, sys.modules["__main__"], builtins.input = cu
    return json.dumps(loi)

_chay
`;

// ----------------------------------------------- Lỗi nói bằng lời của người dạy
// Mỗi loại lỗi một danh sách [mẫu, khóa trong LOI, cách lấy chữ cho câu đó]. Mẫu nào khớp trước thì dùng.
// Không ghi cách lấy thì đưa thẳng các nhóm bắt được.
const k1 = (m) => [kieu(m[1])];
const MAU_LOI = {
  SyntaxError: [
    [/expected ':'/, 'haiCham'],
    [/'(.)' was never closed/, 'chuaDong'],
    [/closing parenthesis '(.)' does not match opening parenthesis '(.)'/, 'dongSai'],
    [/unmatched '(.)'/, 'thuaDau'],
    [/unterminated triple-quoted/, 'baNhay'],
    [/unterminated f?-?string/, 'thieuNhay'],
    [/forgot a comma/, 'thieuPhay'],
    [/instead of '='/, 'soSanhBang'],
    [/cannot assign to/, 'ganSai'],
    [/'return' outside function/, 'returnNgoai'],
    [/'(break|continue)'.* (?:outside|not properly in) loop/, 'ngoaiLap'],
    [/invalid character '(.)'/, 'kyTuLa'],
    [/invalid decimal literal|leading zeros/, 'soSai'],
    [/invalid non-printable character/, 'kyTuAn'],
    [/./, 'cuPhap'],
  ],
  IndentationError: [
    [/expected an indented block/, 'thieuKhoi'],
    [/unexpected indent/, 'thutThua'],
    [/unindent does not match/, 'luiLech'],
  ],
  TabError: [[/./, 'tabCach']],
  NameError: [[/name '(.+?)' is not defined/, 'chuaCoTen', (m, kiem) => [m[1], kiem]]],
  UnboundLocalError: [[/variable '(.+?)'/, 'bienRieng']],
  TypeError: [
    [/unsupported operand type\(s\) for (.+?): '(.+?)' and '(.+?)'/, 'phepSaiKieu', (m) => [m[1], kieu(m[2]), kieu(m[3]), /NoneType/.test(m[0])]],
    [/'(.+?)' not supported between instances of '(.+?)' and '(.+?)'/, 'khongSoSanh', (m) => [m[1], kieu(m[2]), kieu(m[3])]],
    [/can only concatenate (\w+) \(not "(\w+)"\)/, 'khongNoi', (m) => [kieu(m[1]), kieu(m[2])]],
    [/([\w.<>]+)\(\) missing (\d+) required .*?arguments?: (.+)/, 'thieuThamSo'],
    [/([\w.<>]+)\(\) takes (?:from \d+ to )?(\d+) positional arguments? but (\d+) (?:was|were) given/, 'thuaThamSo'],
    [/([\w.<>]+)\(\) got an unexpected keyword argument '(.+?)'/, 'thamSoLa'],
    [/'(.+?)' object is not callable/, 'khongGoiDuoc', k1],
    [/'NoneType' object is not (?:subscriptable|iterable)/, 'noneRong'],
    [/'(.+?)' object is not subscriptable/, 'khongLayPhanTu', k1],
    [/'(.+?)' object is not iterable/, 'khongLap', k1],
    [/^(\w+) indices must be integers.* not '?str'?$/, 'traTheoTen', (m, kiem) => [kieu(m[1] === 'string' ? 'str' : m[1]), kiem]],
    [/indices must be integers/, 'chiSoNguyen', (m) => [m.input.includes('float')]],
    [/'(.+?)' object cannot be interpreted as an integer/, 'canSoNguyen', k1],
    [/unhashable type: '(.+?)'/, 'khongLamKhoa', k1],
    [/./, 'saiKieu'],
  ],
  ValueError: [
    [/could not convert string to float|invalid literal for int/, 'khongRaSo'],
    [/not enough values to unpack|too many values to unpack/, 'soBienLech'],
    [/(max|min)\(\) (?:iterable argument|arg) is (?:empty|an empty sequence)/, 'dayRong'],
    [/math domain error|expected a (?:nonnegative|positive) input/, 'ngoaiMien'],
    [/./, 'giaTriSai'],
  ],
  ZeroDivisionError: [[/./, 'chiaKhong']],
  IndexError: [[/./, 'chiSoNgoai']],
  KeyError: [[/([\s\S]+)/, 'thieuKhoa']],
  AttributeError: [
    [/'NoneType' object has no attribute '(.+?)'/, 'noneThuocTinh'],
    [/'(.+?)' object has no attribute '(.+?)'/, 'khongThuocTinh', (m) => [kieu(m[1]), m[2]]],
    [/module '(.+?)' has no attribute '(.+?)'/, 'moduleThieu'],
  ],
  ModuleNotFoundError: [[/No module named '(.+?)'/, 'khongThuVien']],
  ImportError: [[/cannot import name '(.+?)' from '(.+?)'/, 'importThieu']],
  RecursionError: [[/^/, 'deQuy']],
  AssertionError: [[/^/, 'assertSai']],
  MemoryError: [[/^/, 'hetBoNho']],
  OverflowError: [[/index-sized/, 'hetBoNho'], [/^/, 'soQuaLon']],
  NotImplementedError: [[/^/, 'chuaViet']],
  StopIteration: [[/^/, 'hetPhanTu']],
  SystemExit: [[/^/, 'tuThoat']],
  FileNotFoundError: [[/^/, 'khongFile']],
  OSError: [[/Host is unreachable/, 'khongMang']],
  URLError: [[/^/, 'khongMang']],
  RuntimeError: [
    [/^input\(\) is not available/, 'khongNhap'],
    [/Cannot stack switch|run_until_complete/, 'khongAsync'],
    [/can't start new thread/, 'khongThread'],
    [/(dictionary|set|deque).* during iteration/i, 'doiKhiLap'],
  ],
};
export const KHOA_LOI = [...new Set(Object.values(MAU_LOI).flatMap((ds) => ds.map(([, khoa]) => khoa))), 'khac'];

/** Câu giải thích cho một lỗi Python. trongKiem: lỗi nảy ra ở dòng gọi của ca kiểm. */
export function dichLoi(loai, goc = '', trongKiem = false) {
  for (const [mau, khoa, lay = (m) => m.slice(1)] of MAU_LOI[loai] ?? []) {
    const m = goc.match(mau);
    if (m) return typeof LOI[khoa] === 'string' ? LOI[khoa] : LOI[khoa](...lay(m, trongKiem));
  }
  return LOI.khac(loai, goc.replace(/\.$/, ''));
}

/** Các hàm, lớp, method có trong mã ban đầu mà bản nháp không còn nhắc tới. Ca kiểm gọi chúng bằng tên, nên thiếu một tên là không thể đạt. */
export function tenThieu(mau, nhap) {
  const can = [...mau.matchAll(/^\s*(?:def|class)\s+(\w+)/gm)].map((m) => m[1]).filter((t) => !t.startsWith('__'));
  return [...new Set(can)].filter((t) => !new RegExp(`\\b${t}\\b`).test(nhap));
}

function doiLoi({ loai, goc, dong, nguyenVan, trongKiem }) {
  // Lỗi không đi qua dòng nào của người học tức là nảy ra ngay ở chỗ ca kiểm gọi vào.
  return { loai, thongBao: dichLoi(loai, goc, dong === null), dong, nguyenVan, ...(trongKiem && { trongKiem }) };
}

// ------------------------------------------------------------------- Phần Worker
// Pyodide từ chối Worker kiểu cổ điển (nó thử gọi importScripts), nhưng Worker kiểu module
// lại không cần thiết vì mọi thứ đã gộp thành một file. Giấu importScripts đi là nó chịu chạy.
const THO_DAU = `self.importScripts = undefined;\nconst KHONG_MANG = ${JSON.stringify(CHAY.khongMang)};\n`;
const THO_SAU = String.raw`
let chay;
const gui = (loai, a, b) => postMessage({ loai, a, b });
onmessage = async ({ data: d }) => {
  try {
    if (!d.wasm) return gui('xong', chay(d.ma, d.kiem, gui));
    self.fetch = async (u) => {
      if (String(u).endsWith('python_stdlib.zip')) return new Response(d.stdlib);
      if (String(u).endsWith('pyodide.asm.wasm')) return new Response();
      throw new TypeError(KHONG_MANG);
    };
    // Thư viện mạng của Python đi qua WebSocket; chặn luôn để ô mã không gọi ra ngoài.
    self.WebSocket = self.XMLHttpRequest = class { constructor() { throw new Error(KHONG_MANG); } };
    // Dùng lại bản đã biên dịch ở trang chính, nên dựng lại Worker sau khi ngắt chỉ mất một phần thời gian.
    WebAssembly.instantiateStreaming = async (_, nhap) => {
      try { return { module: d.wasm, instance: await WebAssembly.instantiate(d.wasm, nhap) }; }
      catch (e) { gui('hong', String(e)); throw e; }
    };
    const py = await napPyodide({ indexURL: 'https://py.invalid/' });
    chay = py.runPython(d.khung);
    gui('sanSang');
  } catch (e) { gui('hong', String(e?.message ?? e)); }
};
`;

// ------------------------------------------------------------- Phần ở trang chính
const GOC = typeof document === 'undefined' ? '' : new URL('py/', document.currentScript?.src || document.baseURI).href;
const NAP_TOI_DA = 90_000;

function docFile(ten) {
  return new Promise((xong, hong) => {
    const the = document.createElement('script');
    the.src = `${GOC}${ten}.js`;
    the.onload = () => {
      const chu = globalThis.__chinPy?.[ten];
      the.remove();
      if (!chu) return hong(new Error(CHAY.fileHong(ten)));
      delete globalThis.__chinPy[ten]; // chữ base64 nặng vài MB, giải mã xong là bỏ
      const s = atob(chu), b = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
      xong(b);
    };
    the.onerror = () => { the.remove(); hong(new Error(CHAY.khongDocFile(ten))); };
    document.head.append(the);
  });
}

async function docNen(ten) {
  if (typeof DecompressionStream === 'undefined' || typeof WebAssembly === 'undefined') throw new Error(CHAY.trinhDuyetCu);
  const b = await docFile(ten);
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

let taiNguyen = null; // Promise, giữ suốt đời trang: bản WebAssembly đã biên dịch, thư viện chuẩn, mã Worker
function layTaiNguyen() {
  taiNguyen ??= Promise.all([docNen('thu-vien'), docNen('wasm').then((b) => WebAssembly.compile(b)), docFile('stdlib')])
    .then(([thuVien, wasm, stdlib]) => ({ wasm, stdlib, url: URL.createObjectURL(new Blob([THO_DAU, thuVien, THO_SAU], { type: 'text/javascript' })) }));
  taiNguyen.catch(() => { taiNguyen = null; });
  return taiNguyen;
}

let may = null; // { tho, nghe, sanSang }
function dungMay() {
  const m = { tho: null, nghe: null, sanSang: null };
  m.sanSang = (async () => {
    const { wasm, stdlib, url } = await layTaiNguyen();
    m.tho = new Worker(url);
    await new Promise((xong, hong) => {
      const hen = setTimeout(() => hong(new Error(CHAY.napLau)), NAP_TOI_DA);
      m.nghe = (tin) => {
        clearTimeout(hen);
        if (tin.loai === 'sanSang') xong(); else hong(new Error(tin.a));
      };
      m.tho.onmessage = (e) => m.nghe?.(e.data);
      m.tho.onerror = (e) => { e.preventDefault(); m.nghe?.({ loai: 'hong', a: e.message || CHAY.workerHong }); };
      m.tho.onmessageerror = () => m.nghe?.({ loai: 'hong', a: CHAY.workerKhongNhan });
      m.tho.postMessage({ wasm, stdlib, khung: KHUNG_PY });
    });
    m.nghe = null;
  })();
  m.sanSang.catch(() => boMay(m));
  return m;
}
function boMay(m) {
  m.nghe = null;
  m.tho?.terminate();
  if (may === m) may = null;
}

/** Nạp Python. Gọi bao nhiêu lần cũng chỉ một máy; lỗi khi nạp thì lần gọi sau thử lại từ đầu. */
export function napPython() {
  may ??= dungMay();
  return may.sanSang;
}

async function chayMot({ code, kiem = '', hetGio = 8000, onIn }) {
  const kq = { ok: false, in: '', loi: null, kiem: [] };
  try { await napPython(); } catch (e) {
    kq.loi = { loai: 'KhongNapDuoc', thongBao: CHAY.khongMoDuoc(e.message), dong: null, nguyenVan: '' };
    return kq;
  }
  const m = may;
  let dangCa = null, inCa = ''; // ca kiểm đang chạy dở, để còn nói được ca nào làm treo máy

  const tin = await new Promise((xong) => {
    const hen = setTimeout(() => xong({ loai: 'hetGio' }), hetGio);
    m.nghe = (t) => {
      if (t.loai === 'in') {
        if (t.a === 'ma') { kq.in += t.b; onIn?.(t.b); } else inCa += t.b;
      } else if (t.loai === 'batDauCa') {
        dangCa = t.a; inCa = '';
      } else if (t.loai === 'ca') {
        const { loi, ...ca } = JSON.parse(t.a);
        if (loi) {
          ca.loi = doiLoi(loi);
          ca.nhan = loi.goc ? `${loi.loai}: ${loi.goc}` : loi.loai;
          ca.ghiChu = [ca.loi.dong && CHAY.oDong(ca.loi.dong), ca.loi.thongBao, ca.ghiChu].filter(Boolean).join(' ');
        }
        if (inCa) ca.in = inCa;
        kq.kiem.push(ca);
        dangCa = null; inCa = '';
      } else { clearTimeout(hen); xong(t); }
    };
    m.tho.postMessage({ ma: code, kiem });
  });
  m.nghe = null;

  if (tin.loai === 'xong') {
    const loi = JSON.parse(tin.a);
    if (loi) kq.loi = doiLoi(loi);
    kq.ok = !loi && kq.kiem.every((c) => c.dat);
    return kq;
  }

  // Quá giờ, hoặc chính máy Python hỏng (tràn ngăn xếp, hết bộ nhớ): bỏ Worker, dựng sẵn cái mới.
  boMay(m);
  napPython().catch(() => {});
  const giay = CHAY.giay((hetGio / 1000).toLocaleString(EN ? 'en-US' : 'vi-VN'));
  if (tin.loai === 'hetGio') {
    kq.loi = {
      loai: 'HetGio', dong: null, nguyenVan: '',
      thongBao: CHAY.quaGio(giay, dangCa),
    };
  } else {
    const sau = /call stack|recursion/i.test(tin.a);
    kq.loi = {
      loai: sau ? 'RecursionError' : 'MayHong', dong: null, nguyenVan: tin.a,
      thongBao: sau ? dichLoi('RecursionError') : CHAY.dungDotNgot,
    };
  }
  if (dangCa !== null) kq.kiem.push({ ten: dangCa, dat: false, nhan: null, mong: null, ghiChu: tin.loai === 'hetGio' ? CHAY.caQuaGio(giay) : CHAY.caDungGiua, ...(inCa && { in: inCa }) });
  return kq;
}

let hangDoi = Promise.resolve(); // các ô trên cùng một trang dùng chung máy, nên xếp hàng
/** Chạy mã người học rồi các ca kiểm. Không bao giờ ném lỗi: mọi trục trặc nằm trong kq.loi. */
export async function chayPython(viec) {
  const lan = hangDoi.then(() => chayMot(viec));
  hangDoi = lan.catch(() => {});
  return lan;
}
