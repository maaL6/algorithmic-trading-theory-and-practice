// node build.mjs                     đóng gói cả web vào dist/: bản tiếng Anh (index.html, mặc định) và bản tiếng Việt (vi.html)
// node build.mjs --chi=b03,boss01 --ra=/đường/dẫn [--en]   chỉ đóng gói vài bài của một bản vào chỗ khác, để làm song song không đụng nhau
import { build } from 'esbuild';
import { cp, mkdir, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { dongGoiPy } from './scripts/dong-goi-py.mjs';
import { banAnh } from './scripts/en-file.mjs';

const doi = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const chi = doi('chi')?.split(','), ra = resolve(doi('ra') ?? 'dist'), goc = resolve('src/bai');
if (chi && !doi('ra')) throw new Error('Dùng --chi thì phải kèm --ra, để không ghi đè dist của cả web.');

// '#noi-dung' và '#man-hinh' là danh sách bài, dựng lúc đóng gói từ các thư mục src/bai/bNN và src/bai/bossNN.
const gomBai = {
  name: 'gom-bai',
  setup(b) {
    b.onResolve({ filter: /^#(noi-dung|man-hinh)$/ }, (a) => ({ path: a.path, namespace: 'gom-bai' }));
    b.onLoad({ filter: /.*/, namespace: 'gom-bai' }, async (a) => {
      const file = a.path === '#noi-dung' ? 'noi-dung.js' : 'index.jsx';
      const ds = (await readdir(goc)).filter((d) => /^(b|boss)\d\d$/.test(d) && (!chi || chi.includes(d)) && ['noi-dung.js', 'index.jsx'].every((f) => existsSync(`${goc}/${d}/${f}`))).sort();
      // Màn hình của một bài chỉ chạy khi mở bài đó: require() để esbuild gói lười, vì nhiều bài tính sẵn số cho mô phỏng và cảnh ngay khi nạp.
      if (file === 'index.jsx') return { resolveDir: goc, loader: 'js', contents: `export default { ${ds.map((d) => `get ${d}() { return require('./${d}/${file}').default; }`).join(', ')} };` };
      return { resolveDir: goc, loader: 'js', contents: `${ds.map((d) => `import ${d} from './${d}/${file}';`).join('\n')}\nexport default { ${ds.join(', ')} };` };
    });
  },
};
const tiengAnh = {
  name: 'tieng-anh',
  setup(b) {
    b.onResolve({ filter: /^\.\.?\// }, (a) => {
      const en = banAnh(resolve(a.resolveDir, a.path), a.importer);
      return en ? { path: en } : undefined;
    });
  },
};

async function dongGoi(en) {
  const ten = en ? 'en' : 'vi';
  await build({
    entryPoints: { [ten]: 'src/main.jsx' },
    outdir: ra,
    bundle: true,
    format: 'iife',
    target: ['es2020', 'safari15'],
    jsx: 'automatic',
    jsxImportSource: 'preact',
    loader: { '.woff2': 'file', '.json': 'json' },
    assetNames: 'fonts/[name]',
    define: { 'globalThis.__CHIN_EN__': String(en) },
    minify: true,
    logLevel: chi ? 'warning' : 'info',
    plugins: en ? [tiengAnh, gomBai] : [gomBai],
  });
  const html = await readFile(`src/${ten}.html`, 'utf8');
  // Bản làm thử chỉ có một thứ tiếng, nên mở thẳng ở địa chỉ gốc.
  await writeFile(`${ra}/${en || chi ? 'index' : 'vi'}.html`, html);
}

await rm(ra, { recursive: true, force: true });
await mkdir(ra, { recursive: true });
if (chi) await dongGoi(process.argv.includes('--en')); else { await dongGoi(false); await dongGoi(true); }
if (!chi) await cp('src/_redirects', `${ra}/_redirects`); // địa chỉ /en cũ của bản tiếng Anh, chỉ Cloudflare Pages đọc
await cp('src/fonts/LICENSE-EncodeSans.txt', `${ra}/fonts/LICENSE-EncodeSans.txt`);
// Python (Pyodide) nặng và ít đổi: đóng gói một lần vào kho đệm rồi chép ra; bản làm thử chỉ trỏ tới kho.
const kho = resolve('node_modules/.cache/chin');
await dongGoiPy(kho);
if (chi) await symlink(`${kho}/py`, `${ra}/py`); else await cp(`${kho}/py`, `${ra}/py`, { recursive: true });
