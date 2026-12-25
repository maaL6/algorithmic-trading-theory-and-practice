// Tự đi hết từng bài trên trình duyệt thật, cỡ máy tính và cỡ điện thoại cùng lúc.
//   node scripts/thu.mjs b03 boss01 --anh=/thư/mục/ảnh      đóng gói riêng các bài đó rồi thử
//   node scripts/thu.mjs --het --dist                        thử mọi bài trên dist đã đóng gói
//   thêm --en để thử bản tiếng Anh (dùng noi-dung.en.js và thu.en.mjs), --webkit để chạy bằng nhân của Safari, --nen=toi để chơi ở nền tối, --tuong-phan để đo chữ khó đọc ở từng bước, --dong để chạy với chuyển động thật (mặc định là tắt chuyển động cho nhanh), --phieu=2 để chọn phương án thứ hai trong phiếu, --cham=3 khi máy đang bận
// Mỗi bài có src/bai/bNN/thu.mjs: export async function choi(p, h) để chơi hết phần mô phỏng,
// và nếu phiếu đoán không phải dạng chọn một câu thì thêm export async function phieu(p, h).
import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { cpus, homedir, tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { tuongPhan } from './tuong-phan.mjs';

const goc = resolve(new URL('..', import.meta.url).pathname);
const co = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const coCo = (k) => process.argv.includes(`--${k}`);
const moi = readdirSync(join(goc, 'src/bai')).filter((d) => /^(b|boss)\d\d$/.test(d) && existsSync(join(goc, 'src/bai', d, 'index.jsx'))).sort();
const ds = coCo('het') ? moi : process.argv.slice(2).filter((a) => /^(b|boss)\d\d$/.test(a));
if (!ds.length) { console.error('Cần tên bài, ví dụ: node scripts/thu.mjs b03 boss01'); process.exit(2); }
const wk = coCo('webkit'), en = coCo('en');
if (en) await import('./en-hook.mjs'); // từ đây mọi import đều ưu tiên file .en
// Chữ trên các nút của khung bài, xem src/ui/lesson-shell.jsx và boss-shell.jsx.
const CHU = en ? { chot: /^Lock in my (guess|choice|criteria)$/, vao: 'Start the fight', cau: /^Try \d practice questions/, trang: /\bpp?\.\s?[\dT]/, lui: 'Outdent' }
  : { chot: /^Chốt (dự đoán|lựa chọn|tiêu chí)$/, vao: 'Vào trận', cau: /^Làm \d câu vận dụng/, trang: /tr\.\s?[\dT]/, lui: 'Lùi ra' };
const { chromium, webkit } = createRequire(process.env.CHIN_PW ?? join(goc, 'package.json'))('playwright-core');
const khoTrinhDuyet = join(homedir(), 'Library/Caches/ms-playwright');
const thuMucCr = existsSync(khoTrinhDuyet) && readdirSync(khoTrinhDuyet).filter((d) => d.startsWith(wk ? 'webkit-' : 'chromium_headless_shell-')).sort().at(-1);
const exe = thuMucCr && join(khoTrinhDuyet, thuMucCr, wk ? 'pw_run.sh' : 'chrome-headless-shell-mac-arm64/chrome-headless-shell');

let web = join(goc, 'dist');
if (!coCo('dist')) {
  web = mkdtempSync(join(tmpdir(), 'chin-'));
  process.on('exit', () => rmSync(web, { recursive: true, force: true }));
  execFileSync(process.execPath, ['build.mjs', `--chi=${ds.join(',')}`, `--ra=${web}`, ...(en ? ['--en'] : [])], { cwd: goc, stdio: ['ignore', 'ignore', 'inherit'] });
}
const anh = co('anh');
const chuRa = co('chu'); // thư mục nhận phần chữ người học nhìn thấy ở từng bước, để người khác đọc soát
if (chuRa) mkdirSync(chuRa, { recursive: true });
if (anh) mkdirSync(anh, { recursive: true });
const LOAI = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json' };
const srv = createServer((q, r) => {
  const f = join(web, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(web) || !existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': LOAI[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f));
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const URL0 = `http://127.0.0.1:${srv.address().port}/${!en && coCo('dist') ? 'vi.html' : ''}`;
const KEY = 'chin.tien-do.v1';
const CO_MAY = { may: { viewport: { width: 1280, height: 860 } }, dt: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } };
const ly = (p) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);

const cham = Number(co('cham')) || 1, phieuThu = Number(co('phieu')) || 0;
// Chữ hiện ra màn hình không được dùng ngoặc thẳng (trừ mã nguồn).
async function ngoacThang(p, loi, luc) {
  const x = await p.evaluate(() => {
    const w = document.createTreeWalker(document.querySelector('main') ?? document.body, NodeFilter.SHOW_TEXT), kq = [];
    for (let n; (n = w.nextNode());) if (n.data.includes('"') && !n.parentElement.closest('pre, code, textarea, .o-ma, .nhat-ky, .ma')) kq.push(n.data.trim().slice(0, 60));
    return kq.slice(0, 3);
  });
  if (x.length) loi.push(`ngoặc thẳng trong chữ (${luc}): ${x.join(' | ')}`);
}

function tro(p, sauMoiLan = () => {}) { // các thao tác ngắn cho thu.mjs của từng bài
  const h = {
    cho: (ms = 250) => p.waitForTimeout(ms),
    bam: async (ten, thu = 0) => { await p.getByRole('button', { name: ten }).nth(thu).click({ timeout: 4000 * cham }); await p.waitForTimeout(60); },
    // Bấm nếu có và đang bấm được, không thì thôi. Dùng khi phiếu đoán có thể đã chọn sẵn việc này.
    neu: async (ten, thu = 0) => { const b = (typeof ten === 'string' || ten instanceof RegExp ? p.getByRole('button', { name: ten }) : ten).nth(thu); if ((await b.count()) && (await b.isEnabled())) { await b.click({ timeout: 4000 * cham }); await p.waitForTimeout(60); return true; } return false; },
    chon: async (chu, thu = 0) => { await p.locator('label', { hasText: chu }).nth(thu).click({ timeout: 4000 * cham }); await p.waitForTimeout(60); },
    keo: async (nhan, v) => { // nhan: chữ của thanh kéo, hoặc một locator
      const o = typeof nhan === 'string' || nhan instanceof RegExp ? p.getByLabel(nhan).and(p.locator('input[type=range]')).first() : nhan;
      await o.evaluate((e, x) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, x); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, String(v));
      await p.waitForTimeout(60);
    },
    doiToi: (chu, ms = 15000 * cham) => p.getByText(chu).first().waitFor({ timeout: ms }),
    luu: () => ly(p),
  };
  for (const k of ['bam', 'neu', 'chon', 'keo', 'cho']) { const goc = h[k]; h[k] = async (...a) => { const r = await goc(...a); await sauMoiLan(`${k} ${String(a[0]).slice(0, 40)}`); return r; }; }
  return h;
}

async function tran(p, loi, luc) { // tràn ngang ở bốn bề rộng
  const goc = p.viewportSize();
  for (const w of [320, 390, 768, 1280]) {
    await p.setViewportSize({ width: w, height: 860 });
    await p.waitForTimeout(120);
    const do1 = () => p.evaluate(() => {
      const W = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth <= W) return null;
      const e = [...document.querySelectorAll('main *')].filter((n) => n.getBoundingClientRect().right > W + 1 && !n.closest('.table-scroll,.nhat-ky,.o-ma')).slice(0, 3);
      return e.map((n) => `${n.tagName.toLowerCase()}.${String(n.className?.baseVal ?? n.className).split(' ')[0]} "${(n.textContent ?? '').slice(0, 30)}"`).join('; ') || 'không rõ phần tử';
    });
    let x = await do1(); if (x) { await p.waitForTimeout(500 * cham); x = await do1(); } // biểu đồ vẽ lại ở khung hình sau, máy bận thì chậm hơn 120ms
    if (x) loi.push(`tràn ngang ở ${w}px (${luc}): ${x}`);
  }
  await p.setViewportSize(goc);
}

// Nút chết: tải lại từ trạng thái đã lưu, bấm từng nút trong vùng, xem trang có đổi gì không.
async function nutChet(p, vung, loi, luc) {
  const nap = async () => { await p.reload(); await p.waitForTimeout(150); };
  await nap();
  const n = await p.locator(`${vung} :is(button, [role=button]):visible`).count();
  let bam = 0;
  for (let i = 0; i < Math.min(n, 60); i++) {
    const b = p.locator(`${vung} :is(button, [role=button]):visible`).nth(i);
    if (!(await b.count())) continue;
    const t = await b.evaluate((e) => ({ tat: e.disabled || e.getAttribute('aria-disabled') === 'true' || !!e.closest('.q-options'), ten: (e.getAttribute('aria-label') ?? e.textContent).trim().slice(0, 50) }));
    if (t.tat || t.ten === CHU.lui) continue; // dòng không thụt lề thì lùi ra không đổi gì, đúng như trình soạn mã nào cũng vậy
    await p.evaluate(() => { window.__doi = 0; new MutationObserver((m) => { window.__doi += m.length; }).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true }); window.__cuon = scrollY; window.__o = document.activeElement; });
    const truoc = await p.evaluate(() => location.hash);
    try { await b.click({ timeout: 2500 * cham }); } catch (e) { loi.push(`không bấm được nút "${t.ten}" (${luc}): ${e.message.split('\n')[0]}`); await nap(); continue; }
    await p.waitForTimeout(220);
    // Trang đã ở đáy thì “Đọc vì sao” không cuộn được nữa, nhưng vẫn phải chuyển chỗ đọc sang phần giải thích.
    const doi = await p.evaluate(() => window.__doi > 0 || Math.abs(scrollY - window.__cuon) > 4 || (document.activeElement !== window.__o && !!document.activeElement?.matches('.stage, [tabindex="-1"]')));
    if (!doi && truoc === (await p.evaluate(() => location.hash))) loi.push(`nút chết "${t.ten}" (${luc})`);
    bam++;
    await nap();
  }
  return bam;
}

// Cảnh giải thích: có chuyển động thì tự chạy đúng một lần rồi đứng ở khung cuối; tắt chuyển động thì đứng sẵn ở đó.
async function thuCanh(p, loi, chup) {
  const c = p.locator('.canh'), tua = c.locator('input[type=range]'), nut = c.locator('.canh-chay'), buoc = c.locator('.canh-buoc button');
  const luc = () => tua.evaluate((e) => Number(e.value)), cuoi = Number(await tua.getAttribute('max')), dong = coCo('dong');
  // luot: đang ở giữa chuyển động, phiếu bay ngang qua chữ khác một lát thì không tính là đè.
  const khung = async (ten, luot = false) => {
    const x = await c.evaluate((e, luot) => {
      const s = e.querySelector('svg'), b = s.getBoundingClientRect(), nhin = (n) => { for (let q = n; q !== s; q = q.parentElement) if (Number(getComputedStyle(q).opacity) < 0.05) return false; return true; };
      const chu = [...s.querySelectorAll('text')].filter((n) => n.textContent && nhin(n)).map((n) => ({ n, t: n.textContent, r: n.getBoundingClientRect() }));
      // Chữ nằm trên phiếu hay nhãn có nền riêng thì được phép che chữ vẽ trước nó; hình tô kín vẽ sau cũng che chữ.
      const che = (a, h) => { if (!(a.n.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING) || getComputedStyle(h).fill === 'none') return false; const q = h.getBoundingClientRect(), x = (a.r.left + a.r.right) / 2, y = (a.r.top + a.r.bottom) / 2; return x > q.left && x < q.right && y > q.top && y < q.bottom; };
      const hinh = [...s.querySelectorAll('rect')], thay = chu.filter((a) => !hinh.some((h) => che(a, h)));
      const de = []; thay.forEach((a, i) => thay.slice(i + 1).forEach((q) => { if (a.n.parentElement !== s && a.n.parentElement === q.n.parentElement && a.n.parentElement.querySelector(':scope > rect') && a.n.parentElement.children.length <= 3) return; if (luot && q.n.parentElement.children.length <= 3 && q.n.parentElement.querySelector(':scope > rect')) return; const w = Math.min(a.r.right, q.r.right) - Math.max(a.r.left, q.r.left), h = Math.min(a.r.bottom, q.r.bottom) - Math.max(a.r.top, q.r.top); if (w > 2 && h > 9) de.push(`“${a.t}” đè “${q.t}”`); }));
      return { hong: /NaN|undefined|Infinity/.test(s.outerHTML), tran: chu.filter(({ r }) => r.left < b.left - 2 || r.right > b.right + 2 || r.top < b.top - 8 || r.bottom > b.bottom + 4).map((a) => a.t), de };
    }, luot);
    if (x.hong) loi.push(`cảnh có số hỏng (${ten})`);
    if (x.tran.length) loi.push(`chữ trong cảnh tràn khỏi khung (${ten}): ${x.tran.join(', ')}`);
    if (x.de.length) loi.push(`chữ trong cảnh đè nhau (${ten}): ${x.de.join('; ')}`);
  };
  if (dong) {
    await c.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await p.waitForTimeout(900 * cham);
    const a = await luc(); if (!(a > 0 && a < cuoi)) loi.push(`cảnh không tự chạy khi cuộn tới (giây ${a})`);
    await nut.click(); await p.waitForTimeout(150); const d1 = await luc(); await p.waitForTimeout(300); if (await luc() !== d1) loi.push('bấm Dừng mà cảnh vẫn chạy');
    await nut.click();
    for (let i = 0; i < (cuoi + 6) * 5 * cham && await luc() < cuoi; i++) await p.waitForTimeout(200);
    await p.waitForTimeout(700); if (await luc() !== cuoi) loi.push('cảnh không dừng ở khung cuối');
    await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(200); await c.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(500); if (await luc() !== cuoi) loi.push('cuộn đi rồi cuộn lại thì cảnh chạy lần nữa');
    await buoc.first().click(); await p.waitForTimeout(400); const b = await luc(); if (!(b > 0 && b < cuoi / 2)) loi.push(`bấm bước 1 mà cảnh ở giây ${b}`);
  } else {
    if (await luc() !== cuoi) loi.push('tắt chuyển động mà cảnh không đứng ở khung cuối');
    if (await nut.count()) loi.push('tắt chuyển động mà vẫn có nút chạy');
    for (let i = 0; i < await buoc.count(); i++) { await buoc.nth(i).click(); await p.waitForTimeout(80); if ((await buoc.nth(i).getAttribute('aria-current')) !== 'step') loi.push(`bấm bước ${i + 1} mà không sang bước đó`); await khung(`cuối bước ${i + 1}`); await chup(`4-canh-${i + 1}`, '.canh'); }
  }
  // Dò dọc theo cảnh ở bề rộng đang thử và ở màn hình hẹp nhất.
  const goc = p.viewportSize();
  for (const w of [goc.width, 320]) {
    await p.setViewportSize({ width: w, height: goc.height }); await p.waitForTimeout(150);
    for (let i = 0; i <= 24; i++) { await tua.evaluate((e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }, String((cuoi * i) / 24)); await p.waitForTimeout(30); await khung(`rộng ${w}, giây ${((cuoi * i) / 24).toFixed(1)}`, i < 24); }
  }
  await p.setViewportSize(goc); await p.waitForTimeout(150);
}

async function thuBai(d, may, ctx) {
  const boss = d.startsWith('boss'), so = +d.replace(/\D/g, ''), loi = [], ghi = {};
  const id = boss ? `boss-${so}` : String(so), hash = boss ? `#/boss/${so}` : `#/bai/${so}`;
  const mo = (f) => import(pathToFileURL(join(goc, 'src/bai', d, f)).href);
  if (en) for (const f of ['index.en.jsx', 'noi-dung.en.js', ...(boss ? [] : ['thu.en.mjs'])]) if (!existsSync(join(goc, 'src/bai', d, f))) return { d, may, loi: [`chưa có ${f}`] };
  const nd = (await mo('noi-dung.js')).default, kich = existsSync(join(goc, 'src/bai', d, 'thu.mjs')) ? await mo('thu.mjs') : {};
  const p = await ctx.newPage();
  // Sau mỗi thao tác, bản lưu phải mở lại được: không thì người học tải lại trang là mất ván đang chơi.
  let hongLuu = false;
  const h = tro(p, async (luc) => {
    const l = boss || hongLuu ? null : (await ly(p))?.lessons?.[id];
    if (l?.play && !nd.kiemVan(l.play)) { hongLuu = true; loi.push(`bản lưu không mở lại được sau "${luc}": ${JSON.stringify(l.play).slice(0, 200)}`); }
  });
  p.on('pageerror', (e) => loi.push(`lỗi trang: ${e.message}`));
  p.on('console', (m) => m.type() === 'error' && loi.push(`lỗi console: ${m.text().slice(0, 160)}`));
  const ghiChu = async (ten) => { if (!chuRa || may !== 'may') return;
    const t = await p.evaluate(() => { const d = [...document.querySelectorAll('main details:not([open])')]; d.forEach((e) => { e.open = true; }); const x = document.querySelector('main').innerText; d.forEach((e) => { e.open = false; }); return x; });
    appendFileSync(join(chuRa, `${d}.${en ? 'en' : 'vi'}.txt`), `\n######## ${ten}\n${t.replace(/\n{2,}/g, '\n')}\n`); };
  const chup = async (ten, sel) => { await ghiChu(ten);
    if (coCo('tuong-phan')) for (const x of await tuongPhan(p)) loi.push(`chữ khó đọc: ${x} (${ten})`);
    if (!anh) return; const o = sel ? p.locator(sel).first() : null;
    // Chụp hết bề ngang màn hình: trên điện thoại bảng điện rộng hơn khối chứa nó.
    const clip = o && (await o.count()) ? await o.evaluate((e) => { const r = e.getBoundingClientRect(); return { x: 0, y: r.top + scrollY, width: document.documentElement.clientWidth, height: Math.max(1, r.height) }; }) : null;
    await p.screenshot({ path: join(anh, `${d}-${may}-${ten}.png`), fullPage: true, ...(clip ? { clip } : {}) }); };
  const luaChon = (q) => (may === 'may' ? q.options.find((o) => o.right) : boss ? [...q.options].sort((a, b) => (a.von ?? 0) - (b.von ?? 0))[0] : q.options.find((o) => !o.right));
  const traLoi = async (khung, q) => { const o = luaChon(q); await khung.locator('.q-option', { hasText: o.text }).first().click({ timeout: 4000 * cham }); await p.waitForTimeout(80); };
  try {
    await p.goto(URL0 + hash); await p.waitForTimeout(250);
    if (boss) {
      await chup('1-mo-dau');
      await h.bam(CHU.vao);
      for (let i = 0; i < nd.vong.length; i++) {
        await p.waitForTimeout(350);
        await chup(`2-vong${i + 1}`);
        if (may === 'may' && i === 1) { await p.reload(); await p.waitForTimeout(250); }
        await tran1(p, loi, `vòng ${i + 1}`);
        await traLoi(p.locator('.vong'), nd.vong[i]);
        await ghiChu(`vong-${i + 1}`);
        await p.locator('.sau-vong').click({ timeout: 4000 * cham });
      }
      await p.waitForTimeout(400);
      await chup('3-ket');
      const s = (await ly(p)).lessons[id];
      if (may === 'may' && !s.done) loi.push('trả lời đúng hết mà không thắng');
      const cong = await p.evaluate(() => { const so = (t) => { const c = (t.replace('−', '-').match(/-?[\d.,]+/) ?? ['0'])[0]; return Number(document.documentElement.lang === 'en' ? c.replace(/,/g, '') : c.replace(/\./g, '').replace(',', '.')); }; return { mat: [...document.querySelectorAll('.tran li b')].reduce((s, e) => s + so(e.textContent), 0), dong: document.querySelectorAll('.tran li').length, con: so(document.querySelector('.von-ban b').textContent) }; });
      if (cong.dong !== nd.vong.length || Math.abs(nd.von.dau + cong.mat - cong.con) > 0.01) loi.push(`bảng tổng kết không khớp số vốn: ${JSON.stringify(cong)}`);
      await ngoacThang(p, loi, 'kết trận');
      if (may === 'dt' && s.done) loi.push('chọn toàn phương án tệ nhất mà vẫn thắng');
      if (may === 'dt' && !Object.keys((await ly(p)).cards).length) loi.push('sai mà không vào lịch ôn');
      await tran(p, loi, 'kết trận');
      ghi.nut = await nutChet(p, '.finish', loi, 'kết trận');
    } else {
      await chup('1-phieu');
      if (kich.phieu) await kich.phieu(p, h, may); else { const c = p.locator('.slip .choice'); const n = await c.count(); if (n) await c.nth(phieuThu ? Math.min(phieuThu, n) - 1 : may === 'may' ? 0 : n - 1).click(); }
      await p.getByRole('button', { name: CHU.chot }).click({ timeout: 4000 * cham });
      await p.waitForTimeout(500);
      const s0 = (await ly(p)).lessons[id];
      if (s0?.stage !== 1) loi.push('chốt dự đoán xong mà không sang phần thử');
      await chup('2-moi-vao');
      await tran1(p, loi, 'vừa vào mô phỏng');
      if (!kich.choi) loi.push('thiếu src/bai/' + d + '/thu.mjs');
      else await kich.choi(p, h, may);
      await p.waitForTimeout(200);
      if ((await ly(p)).lessons[id].stage < 2) loi.push('chơi xong mà phần giải thích chưa mở');
      const truoc = JSON.stringify((await ly(p)).lessons[id]);
      await chup('3-da-choi', '.stage.wide');
      await tran1(p, loi, 'chơi xong');
      ghi.nut = await nutChet(p, '.stage.wide', loi, 'mô phỏng');
      // Trả lại đúng trạng thái trước khi bấm thử từng nút.
      await p.evaluate(([k, i, v]) => { const s = JSON.parse(localStorage.getItem(k)); s.lessons[i] = JSON.parse(v); localStorage.setItem(k, JSON.stringify(s)); }, [KEY, id, truoc]);
      await p.reload(); await p.waitForTimeout(250);
      if (JSON.stringify((await ly(p)).lessons[id]) !== truoc) loi.push('tải lại trang thì mất ván đang chơi (kiemVan hoặc kiemPhieu không nhận dữ liệu của chính bài)');
      const chu = await p.locator('.stage .prose').nth(1).evaluate((e) => e.innerText);
      ghi.chu = chu.trim().split(/\s+/).length;
      if (ghi.chu >= 200) loi.push(`giải thích ${ghi.chu} chữ, phải dưới 200`);
      if (!CHU.trang.test(chu)) loi.push('giải thích không ghi số trang sách');
      if (await p.locator('.canh').count()) await thuCanh(p, loi, chup);
      await chup('4-giai-thich', '.stage:has(> .prose):not(:first-of-type)');
      await h.bam(CHU.cau);
      for (const q of nd.cauHoi) await traLoi(p.locator('.question').nth(nd.cauHoi.indexOf(q)), q);
      await p.waitForTimeout(250);
      const s = await ly(p);
      if (!s.lessons[id].done) loi.push('làm hết câu mà bài chưa xong');
      if (may === 'dt' && Object.keys(s.cards).length !== nd.cauHoi.length) loi.push('câu sai không vào lịch ôn đủ');
      await chup('5-xong');
      await tran(p, loi, 'cả bài');
      await ngoacThang(p, loi, 'cả bài');
      ghi.nut += await nutChet(p, '.finish', loi, 'cuối bài');
    }
  } catch (e) { loi.push(`đứt giữa chừng: ${e.message.split('\n').slice(0, 3).join(' | ')}`); await chup('dut').catch(() => {}); }
  await p.close();
  return { d, may, loi: [...new Set(loi)], ...ghi };
}
async function tran1(p, loi, luc) { const x = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (x > 0) loi.push(`tràn ngang ${x}px (${luc})`); }

const br = await (wk ? webkit : chromium).launch({ headless: true, ...(exe && existsSync(exe) ? { executablePath: exe } : {}) });
const viec = ds.flatMap((d) => Object.keys(CO_MAY).map((may) => [d, may])), kq = [];
const luong = Math.min(viec.length, Number(co('luong')) || Math.max(2, Math.min(6, Math.floor(cpus().length / 2))));
await Promise.all(Array.from({ length: luong }, async () => {
  for (let v; (v = viec.shift());) {
    const ctx = await br.newContext({ ...CO_MAY[v[1]], reducedMotion: coCo('dong') ? 'no-preference' : 'reduce', colorScheme: co('nen') === 'toi' ? 'dark' : 'light', locale: en ? 'en-US' : 'vi-VN' });
    kq.push(await thuBai(v[0], v[1], ctx));
    await ctx.close();
  }
}));
await br.close(); srv.close();
kq.sort((a, b) => a.d.localeCompare(b.d) || a.may.localeCompare(b.may));
let hong = 0;
for (const r of kq) {
  hong += r.loi.length;
  console.log(`${r.loi.length ? '✕' : '✓'} ${r.d} ${r.may === 'may' ? 'máy tính' : 'điện thoại'}${r.chu ? `, giải thích ${r.chu} chữ` : ''}${r.nut ? `, bấm thử ${r.nut} nút` : ''}`);
  for (const l of r.loi) console.log(`    ${l}`);
}
console.log(hong ? `${hong} lỗi` : 'Không có lỗi');
process.exit(hong ? 1 : 0);
