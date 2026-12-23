// Đóng gói Pyodide (Python biên dịch sang WebAssembly) thành ba file .js chứa chữ base64.
// Lý do: mở bằng file:// thì trình duyệt chặn fetch, import() và Worker theo đường dẫn file,
// chỉ còn thẻ <script> là đọc được file nằm cạnh trang. src/py/may.js lo phần nạp.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..');
const PYODIDE = join(GOC, 'node_modules/pyodide');
const TEN = ['thu-vien', 'wasm', 'stdlib'];

// Bản Pyodide trong Worker. Phải gộp cả pyodide.asm.mjs vì Worker không import() được từ file://.
async function goiThuVien(lock) {
  const kq = await build({
    stdin: {
      contents: `
        import { loadPyodide } from ${JSON.stringify(join(PYODIDE, 'pyodide.mjs'))};
        import createPyodideModule from ${JSON.stringify(join(PYODIDE, 'pyodide.asm.mjs'))};
        self.napPyodide = (o) => loadPyodide({ ...o, createPyodideModule, lockFileContents: LOCK });`,
      resolveDir: GOC,
    },
    bundle: true,
    write: false,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    external: ['node:*', 'ws'],
    // Không rút gọn tên: phần nhân của Pyodide đã rút gọn sẵn, đụng thêm chỉ có rủi ro.
    minifyWhitespace: true,
    legalComments: 'none',
    define: {
      'import.meta.url': '"https://py.invalid/pyodide.asm.mjs"',
      LOCK: JSON.stringify(JSON.stringify({ info: lock.info, packages: {} })),
    },
    logLevel: 'error',
  });
  return Buffer.from(kq.outputFiles[0].contents);
}

const GIAY_PHEP = (v) => `Thư mục này chứa Pyodide ${v} đóng gói lại, không sửa mã nguồn.
Pyodide: giấy phép MPL-2.0, mã nguồn ở https://github.com/pyodide/pyodide
CPython và thư viện chuẩn: giấy phép PSF-2.0, xem https://docs.python.org/3/license.html
`;

export async function dongGoiPy(outdir) {
  const ra = join(outdir, 'py');
  const { version } = JSON.parse(await readFile(join(PYODIDE, 'package.json'), 'utf8'));
  const dau = createHash('sha256').update(version).update(await readFile(fileURLToPath(import.meta.url))).digest('hex').slice(0, 16);
  const nhan = join(ra, 'phien-ban.json');

  const cu = await readFile(nhan, 'utf8').then(JSON.parse, () => null);
  if (cu?.dau === dau) {
    const con = await Promise.all(TEN.map((t) => stat(join(ra, `${t}.js`)).then((s) => s.size === cu.co[t], () => false)));
    if (con.every(Boolean)) return { moi: false, co: cu.co };
  }

  // Viết vào thư mục tạm rồi mới đổi tên, để hai lần đóng gói chạy cùng lúc không phá file của nhau.
  const tam = `${ra}.tam-${process.pid}`;
  await mkdir(tam, { recursive: true });
  const lock = JSON.parse(await readFile(join(PYODIDE, 'pyodide-lock.json'), 'utf8'));
  const noiDung = {
    'thu-vien': gzipSync(await goiThuVien(lock), { level: 9 }),
    wasm: gzipSync(await readFile(join(PYODIDE, 'pyodide.asm.wasm')), { level: 9 }),
    stdlib: await readFile(join(PYODIDE, 'python_stdlib.zip')), // đã là zip, nén nữa không nhỏ đi
  };
  const co = {};
  for (const t of TEN) {
    const js = `(self.__chinPy||={})[${JSON.stringify(t)}]="${noiDung[t].toString('base64')}";\n`;
    co[t] = js.length;
    await writeFile(join(tam, `${t}.js`), js);
  }
  await writeFile(join(tam, 'GIAY-PHEP.txt'), GIAY_PHEP(version));
  await writeFile(join(tam, 'phien-ban.json'), JSON.stringify({ pyodide: version, dau, co }));
  await rm(ra, { recursive: true, force: true });
  try { await rename(tam, ra); } catch (e) {
    await rm(tam, { recursive: true, force: true });
    if (!['ENOTEMPTY', 'EEXIST'].includes(e.code)) throw e; // lỗi này nghĩa là lần kia vừa đóng gói xong
  }
  return { moi: true, co };
}
