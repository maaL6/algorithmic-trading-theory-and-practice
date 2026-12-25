// Bấm thử các trang chung của cả hai bản đã đóng gói, mở bằng file:// như người học, trên Chromium và WebKit.
//   node scripts/thu-trang.mjs [--web=dist] [--anh=/thư/mục/ảnh] [--chi=vi|en]
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import * as pw from 'playwright-core';
import { tuongPhan } from './tuong-phan.mjs';

const goc = resolve(new URL('..', import.meta.url).pathname);
const co = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const web = resolve(co('web') ?? join(goc, 'dist')), anh = co('anh'), KEY = 'chin.tien-do.v1';
if (anh) mkdirSync(anh, { recursive: true });
const kho = join(homedir(), 'Library/Caches/ms-playwright');
const tim = (dau, duoi) => { const d = existsSync(kho) && readdirSync(kho).filter((x) => x.startsWith(dau)).sort().at(-1); return d ? join(kho, d, duoi) : undefined; };
const EXE = { chromium: tim('chromium_headless_shell-', 'chrome-headless-shell-mac-arm64/chrome-headless-shell'), webkit: tim('webkit-', 'pw_run.sh') };
const tam = mkdtempSync(join(tmpdir(), 'chin-trang-'));
const BAN = { name: 'Sông Hồng', minutes: 20, toi: 6, moKet: 1, giaThuyet: 'luoi', phi: 0.95, chinh: 'vung', leverage: 1.09, lanTruoc: [] };
const GOC = { app: 'chin', version: 1, lessons: { 2: { guess: 'B', stage: 1 }, 45: { guess: 3, stage: 0 } }, cards: { 'b02-ky-vong-am': { step: 1, due: '2020-01-01', misses: 2 } }, desk: BAN };
// Mọi chữ mà kịch bản bấm vào hoặc đọc lại, theo từng thứ tiếng.
const CHU = {
  vi: { tep: 'vi.html', phan: (n) => `phần ${n}/4`, tiep: 'Học tiếp', xongBai: 'đã xong', on1: '1 câu cần ôn', demBai: /xong 2\/64 bài/, lang: 'vi', doi: 'English', chuong: 'Chương', xuat: 'Xuất tiến độ', xoa: 'Xóa toàn bộ tiến độ', xoaHan: 'Xóa hẳn', thay: 'Thay bằng file này', la: /không phải file tiến độ/, tim: 'Tìm từ', go: 'truot gia', ra: /Slippage/, khongCo: 'Không có từ nào khớp',
    viet: 'Bước này biến ý tưởng thành luật cụ thể mà máy có thể làm theo được.', so: 'So với ba ý chính', sang: (n) => `Sang bước ${n}`, chon: 'Chọn thị trường', trong: 'Chạy backtest in-sample', mo: 'Mở phần out-of-sample với cách này', chay: 'Đưa vào giao dịch thật', bo: 'Bỏ, không chạy', dung: 'Đúng quy trình', trai: 'Trái với tiêu chí', moi: 'Thử thị trường mới', lan: ', lần 2', xong: /đã hoàn thành bài cuối khóa.*Bạn còn 64 bài học và 12 trận boss/, trang: /^tr\. / },
  en: { tep: 'index.html', phan: (n) => `part ${n} of 4`, tiep: 'Up next', xongBai: 'done', on1: '1 to review', demBai: /finished 2 of 64 lessons/, lang: 'en', doi: 'Tiếng Việt', chuong: 'Chapter', xuat: 'Export progress', xoa: 'Erase all progress', xoaHan: 'Erase it', thay: 'Replace with this file', la: /isn’t a progress file/, tim: 'Search', go: 'slippage', ra: /Slippage/, khongCo: 'Nothing matches',
    viet: 'This step turns an idea into concrete rules that a computer can follow.', so: 'Compare with the three main points', sang: (n) => `Go to step ${n}`, chon: 'Choose a market', trong: 'Backtest this in-sample', mo: 'Open the out-of-sample data with this', chay: 'Run it for real', bo: 'Drop it, don’t trade', dung: 'By the book', trai: 'Against the criteria', moi: 'Try a new market', lan: ', attempt 2', xong: /have finished the final project.*still have 64 lessons and 12 boss fights/, trang: /^pp?\. / },
};
const doc = (p) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);

async function trang(p, ten, kt, C, U) {
  for (const h of ['', 'ban', 'on-tap', '64-bai', 'dinh-chinh', 'tien-do', 'cuoi-khoa', 'tu-dien', 'khong-co-trang-nay', 'bai/999']) {
    await p.goto('about:blank'); await p.goto(`${U}#/${h}`); await p.locator('h1').first().waitFor({ timeout: 5000 });
    await p.waitForTimeout(150);
    for (const w of [320, 390, 768, 1280]) {
      await p.setViewportSize({ width: w, height: 860 }); await p.waitForTimeout(60);
      const do1 = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      let x = await do1(); if (x > 0) { await p.waitForTimeout(500); x = await do1(); } // biểu đồ cần một khung hình để vẽ lại theo bề rộng mới
      kt(x <= 0, `#/${h} tràn ngang ${x}px ở bề rộng ${w}`);
      if (w === 390 || w === 1280) for (const nen of ['dark', 'light']) {
        await p.emulateMedia({ colorScheme: nen, reducedMotion: 'reduce' }); await p.waitForTimeout(60);
        for (const x of await tuongPhan(p)) kt(false, `#/${h} chữ khó đọc, nền ${nen}, rộng ${w}: ${x}`);
      }
      if (anh && (w === 390 || w === 1280)) await p.screenshot({ path: join(anh, `${ten}-${w}-${h.replace(/\W/g, '_') || 'nha'}.png`), fullPage: true });
    }
  }
}
// Người học cầm sách phải tìm được đủ 12 chương và 64 bài ở cả trang chủ lẫn trang 64 bài.
async function duChuong(p, ten, kt, C, U) {
  const SO = 'I II III IV V VI VII VIII IX X XI XII'.split(' ').join(); // đủ và đúng thứ tự học
  for (const [h, dau, bai] of [['', '.chuong summary .ten b', '.chuong a[href^="#/bai/"]'], ['64-bai', '.map-group h2', '.map-group a[href^="#/bai/"]']]) {
    await p.goto('about:blank'); await p.goto(`${U}#/${h}`); await p.locator(dau).first().waitFor();
    const so = (await p.locator(dau).allTextContents()).map((t) => t.match(new RegExp(`^${C.chuong} ([IVX]+):`))?.[1]).join();
    kt(so === SO, `#/${h} thiếu chương hoặc sai thứ tự: ${so}`);
    const n = new Set(await p.locator(bai).evaluateAll((a) => a.map((x) => x.hash))).size;
    kt(n === 64, `#/${h} chỉ có ${n} bài`);
  }
  await p.goto('about:blank'); await p.goto(`${U}#/ban`); await p.locator('.map').waitFor();
  kt((await p.locator('.step-name small').allTextContents()).join() === 'II III III IV V V VI VI VII'.split(' ').map((x) => `${C.chuong} ${x}`).join(), 'chín ô trên sơ đồ ghi sai chương');
}
// Lộ trình phải đổi theo tiến độ thật: bài đang dở, bài đã xong, câu cần ôn, và cả bài vừa học xong một phần.
async function loTrinh(p, ten, kt, C, U) {
  const ve = async () => { await p.goto('about:blank'); await p.goto(`${U}#/`); await p.locator('.tuyen').waitFor(); }, hang = (n) => p.locator(`.hang[href="#/bai/${n}"]`), chu = (n) => hang(n).textContent();
  await ve(); let t = await chu(2);
  kt(t.includes(C.phan(2)) && t.includes(C.tiep) && await hang(2).getAttribute('aria-current') === 'step', `bài 2 đang học dở mà lộ trình ghi: ${t}`);
  kt(await p.locator('.hang[aria-current]').count() === 1, 'phải có đúng một bài được ghi là học tiếp');
  kt(await p.locator('.tuyen button').count() === 12 && await p.locator('.hang').count() === 76, 'lộ trình phải đủ 12 chương, 64 bài và 12 trận boss');
  await p.locator('.tuyen-chinh button').nth(7).click(); await p.waitForTimeout(150);
  kt(await hang(45).isVisible() && await p.evaluate(() => document.activeElement?.tagName === 'SUMMARY' && Math.abs(document.activeElement.getBoundingClientRect().top) < innerHeight), 'bấm ga chương VIII mà không mở ra chương đó');
  // Học thật phần đầu của bài 1 rồi quay về.
  await p.goto(`${U}#/bai/1`); await p.locator('.slip input[type=radio]').first().check({ force: true }); await p.locator('.slip-foot .btn').click(); await p.waitForTimeout(150);
  await ve(); t = await chu(1); kt(t.includes(C.phan(2)) && t.includes(C.tiep), `vừa đoán xong ở bài 1 mà lộ trình ghi: ${t}`);
  await p.evaluate((k) => { const s = JSON.parse(localStorage.getItem(k)); for (const n of [1, 2]) s.lessons[n] = { done: true }; localStorage.setItem(k, JSON.stringify(s)); }, KEY);
  await ve(); t = await chu(2); kt(t.includes(C.xongBai) && t.includes(C.on1) && !t.includes(C.tiep), `bài 2 xong, còn câu cần ôn: ${t}`);
  t = await chu(3); kt(t.includes(C.tiep), `xong bài 1 và 2 thì học tiếp bài 3: ${t}`); t = await p.locator('.hero p').innerText(); kt(C.demBai.test(t), `câu đếm tiến độ: ${t}`);
}
async function xuatNhap(p, ten, kt, C, U) {
  await p.goto('about:blank'); await p.goto(`${U}#/tien-do`);
  const nut = (n) => p.getByRole('button', { name: n });
  const [dl] = await Promise.all([p.waitForEvent('download'), nut(C.xuat).click()]);
  const f = join(tam, `${ten}.json`); await dl.saveAs(f);
  const xuat = JSON.parse(readFileSync(f, 'utf8'));
  kt(xuat.desk.giaThuyet === 'luoi' && xuat.desk.toi === 6, 'file xuất thiếu bàn của người học');
  await nut(C.xoa).click(); await nut(C.xoaHan).click(); await p.waitForTimeout(150);
  const s = await doc(p); kt(!Object.keys(s.lessons).length && s.desk.name === '', 'xóa mà chưa sạch');
  await p.locator('input[type=file]').setInputFiles(f); await nut(C.thay).click(); await p.waitForTimeout(150);
  kt(JSON.stringify(await doc(p)) === JSON.stringify(xuat), 'nhập lại không giống lúc xuất');
  const la = join(tam, 'la.json'); writeFileSync(la, '{"app":"khac"}'); await p.locator('input[type=file]').setInputFiles(la); await p.waitForTimeout(150);
  kt(C.la.test(await p.locator('[role=status]').first().innerText()), 'nhập file lạ mà không báo');
}
async function cuoiKhoa(p, ten, kt, C, U) {
  await p.goto('about:blank'); await p.goto(`${U}#/tu-dien`); await p.waitForTimeout(150);
  await p.getByLabel(C.tim).fill(C.go); await p.waitForTimeout(80);
  kt(C.ra.test((await p.locator('.tu-dien dt').allTextContents()).join()), `từ điển: gõ “${C.go}” không ra ${C.ra}`);
  await p.getByLabel(C.tim).fill('zzzz'); await p.waitForTimeout(80);
  kt(await p.getByText(C.khongCo).count(), 'từ điển: tìm không thấy mà không báo');
  await p.goto('about:blank'); await p.goto(`${U}#/cuoi-khoa`);
  for (let n = 1; n <= 9; n++) {
    await p.locator(`#viet-${n}`).fill(C.viet);
    await p.getByRole('button', { name: C.so }).click();
    for (const i of [0, 2]) await p.locator('.y-chinh input').nth(i).check();
    if (n < 9) await p.getByRole('button', { name: C.sang(n + 1) }).click();
  }
  const bang = p.locator('.mot-de');
  for (const [k, gt, chay, dung] of [['A', 'Price momentum', true, true], ['B', 'Grid', true, false], ['C', 'Mean reversion', true, true], ['D', 'Grid', true, true]]) {
    await p.locator('.seg', { hasText: C.chon }).locator('label').nth('ABCD'.indexOf(k)).click();
    await bang.locator('label', { hasText: gt }).click();
    await p.getByRole('button', { name: C.trong }).click();
    await p.getByRole('button', { name: C.mo }).click();
    await p.getByRole('button', { name: chay ? C.chay : C.bo }).click();
    const t = await bang.locator('.verdict').innerText();
    kt(t.includes(dung ? C.dung : C.trai), `thị trường ${k} chấm sai: ${t.slice(0, 80)}`);
  }
  // Nơi quyết sai được làm lại, nhưng trên giá khác và chưa mở gì.
  const cu = await bang.locator('.stats').innerText();
  await p.locator('.seg', { hasText: C.chon }).locator('label').nth(1).click();
  await p.getByRole('button', { name: C.moi }).click(); await p.waitForTimeout(100);
  kt((await bang.locator('h3').innerText()).endsWith(C.lan), 'làm lại mà không ghi là lần thứ hai');
  kt(await p.evaluate(() => document.activeElement?.tagName === 'H3'), 'sang thị trường mới mà không đưa lên đầu bảng');
  await bang.locator('label', { hasText: 'Grid' }).click(); await p.getByRole('button', { name: C.trong }).click();
  kt(await bang.locator('.stats').innerText() !== cu && !(await p.getByRole('button', { name: C.moi }).count()), 'làm lại mà vẫn là giá cũ');
  kt((await doc(p)).thi.de[1].lan === 1 && !(await doc(p)).thi.de[1].mo, 'thị trường mới lưu sai');
  kt(C.xong.test(await p.locator('[role=status]').first().innerText()), 'làm đúng 9 bước và 3/4 thị trường mà chưa báo xong');
  await p.reload(); await p.waitForTimeout(200);
  const lai = await p.locator('[role=status]').first().innerText();
  kt(C.xong.test(lai), `tải lại thì mất bài cuối khóa: ${lai}`);
}

// Đổi thứ tiếng giữa chừng: vẫn ở đúng trang đó, và tiến độ dùng chung.
async function doiTieng(p, ten, kt, C, U) {
  const K = C === CHU.vi ? CHU.en : CHU.vi;
  kt(await p.evaluate(() => document.documentElement.lang) === C.lang, 'thuộc tính lang của trang sai');
  await p.goto('about:blank'); await p.goto(`${U}#/bai/45`); await p.locator('h1').waitFor();
  await p.locator('.doi-tieng').click(); await p.waitForURL((u) => u.href.includes(K.tep)); await p.locator('h1').waitFor();
  kt(p.url().endsWith(`${K.tep}#/bai/45`), `đổi thứ tiếng thì lạc trang: ${p.url()}`);
  kt(await p.locator('.doi-tieng').innerText() === K.doi, 'nút đổi thứ tiếng ghi sai');
  kt((await doc(p)).desk.name === BAN.name, 'đổi thứ tiếng thì mất tiến độ');
  // Đang đọc dở giữa trang thì sang bản kia vẫn ở đúng mục đó.
  await p.goto('about:blank'); await p.goto(`${U}#/64-bai`); await p.locator('h1').waitFor(); await p.waitForTimeout(200);
  const muc = () => p.evaluate(() => { const y = innerHeight / 3; return [...document.querySelectorAll('.map-group')].findIndex((x) => { const r = x.getBoundingClientRect(); return r.top <= y && r.bottom > y; }); });
  await p.locator('.map-group').nth(7).evaluate((x) => scrollTo(0, scrollY + x.getBoundingClientRect().top - 100)); await p.waitForTimeout(100);
  const truoc = await muc();
  await p.locator('.doi-tieng').evaluate((x) => x.click()); await p.waitForURL((u) => u.href.includes(K.tep)); await p.locator('h1').waitFor(); await p.waitForTimeout(400);
  kt(truoc === 7 && await muc() === 7, `đổi thứ tiếng thì mất chỗ đang đọc: mục ${truoc} thành ${await muc()}`);
}

// Nền tối: theo máy khi chưa chọn, bấm thì đổi và nhớ, kể cả sang bản kia, và đặt xong trước khi vẽ.
async function nenToi(p, ten, kt, C, U) {
  const K = C === CHU.vi ? CHU.en : CHU.vi, nen = () => p.evaluate(() => document.documentElement.dataset.nen), ban = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const SANG = 'rgb(225, 229, 230)';
  kt(await nen() === 'sang' && await ban() === SANG, 'máy để nền sáng mà web không sáng');
  await p.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' }); await p.waitForTimeout(100);
  kt(await nen() === 'toi' && await ban() !== SANG, 'máy chuyển sang nền tối mà web không đổi theo');
  await p.locator('.doi-nen').click(); await p.waitForTimeout(80);
  kt(await nen() === 'sang' && await ban() === SANG, 'bấm nút mà nền không đổi');
  await p.reload(); await p.locator('h1').waitFor(); kt(await nen() === 'sang', 'tải lại thì quên nền đã chọn');
  await p.locator('.doi-nen').click(); await p.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' }); await p.waitForTimeout(80);
  kt(await nen() === 'toi', 'đã chọn nền tối mà vẫn chạy theo máy');
  await p.addInitScript(() => { new MutationObserver((m, o) => { if (document.body) { window.__dau = document.documentElement.dataset.nen; o.disconnect(); } }).observe(document, { childList: true, subtree: true }); });
  await p.goto(U.replace(C.tep, K.tep)); await p.locator('h1').waitFor();
  kt(await nen() === 'toi', 'sang bản kia thì mất nền đã chọn');
  kt(await p.evaluate(() => window.__dau) === 'toi', 'trang vẽ rồi mới đổi nền, sẽ nháy trắng');
  kt((await doc(p)).desk.name === BAN.name, 'đổi nền thì mất tiến độ');
}

const viec = ['vi', 'en'].filter((l) => !co('chi') || co('chi') === l).flatMap((l) => ['chromium', 'webkit'].map((may) => [l, may]));
const kq = await Promise.all(viec.map(async ([l, may]) => {
  const C = CHU[l], U = `file://${web}/${C.tep}`, ten = `${l}-${may}`, loi = [], kt = (dung, chu) => { if (!dung) loi.push(chu); };
  if (!EXE[may]) return { ten, loi: ['máy không có trình duyệt này'] };
  // Mỗi việc một trình duyệt: nhiều cửa sổ ẩn danh mở file:// trong cùng một Chromium thì thỉnh thoảng mất localStorage khi tải lại.
  const cho = [trang, duChuong, loTrinh, xuatNhap, cuoiKhoa, doiTieng, nenToi];
  const lam = async () => {
    for (let viec; (viec = cho.shift());) {
      const b = await pw[may].launch({ executablePath: EXE[may] });
      const p = await (await b.newContext({ acceptDownloads: true, reducedMotion: 'reduce', locale: l === 'vi' ? 'vi-VN' : 'en-US' })).newPage();
      p.on('pageerror', (e) => loi.push(`lỗi trang: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && loi.push(`lỗi console: ${m.text().slice(0, 160)}`));
      try {
        await p.goto(U); await p.waitForTimeout(300);
        await p.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(GOC)]); await p.reload(); await p.waitForTimeout(300);
        await viec(p, ten, kt, C, U);
      } catch (e) { loi.push(`${viec.name} đứt giữa chừng: ${e.message.split('\n').slice(0, 3).join(' | ')}`); } finally { await b.close(); }
    }
  };
  await Promise.all([lam(), lam(), lam()]);
  return { ten, loi: [...new Set(loi)] };
}));
rmSync(tam, { recursive: true });
for (const r of kq) { console.log(`${r.loi.length ? '✕' : '✓'} ${r.ten}`); for (const l of r.loi) console.log(`    ${l}`); }
process.exit(kq.some((r) => r.loi.length) ? 1 : 0);
