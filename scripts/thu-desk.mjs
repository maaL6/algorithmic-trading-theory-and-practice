// Thử các đường nối giữa bài học và desk trên bản đã đóng gói, cho cả hai thứ tiếng: quyết định ở bài đổi kết quả ở desk và ngược lại.
//   node scripts/thu-desk.mjs [--web=dist] [--anh=/thư/mục/ảnh] [--chi=vi|en]
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { DUONG } from '../src/data/lessons.js';
import { BAI } from '../src/data/bai.js';
import { QD as QDvi } from '../src/ban/chu.js';
import { QD as QDen } from '../src/ban/chu.en.js';

const goc = resolve(new URL('..', import.meta.url).pathname), co = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const web = resolve(co('web') ?? join(goc, 'dist')), anh = co('anh'), KEY = 'chin.tien-do.v1';
if (anh) mkdirSync(anh, { recursive: true });
const kho = join(homedir(), 'Library/Caches/ms-playwright'), cr = existsSync(kho) && readdirSync(kho).filter((d) => d.startsWith('chromium_headless_shell-')).sort().at(-1);
const b = await chromium.launch({ executablePath: join(kho, cr, 'chrome-headless-shell-mac-arm64/chrome-headless-shell') });

const TL = (id) => Object.fromEntries(BAI[id].cauHoi.map((q) => [q.id, { pick: q.options.find((o) => o.right).id, ok: true }]));
const S0 = { app: 'chin', version: 1, lessons: {}, cards: {}, desk: { name: '', minutes: 10, toi: 0, moKet: 0, lanTruoc: [] } };
const xong = (ds) => Object.fromEntries(ds.map((d) => [d, { stage: 4, done: true }]));
const D = (x) => ({ ...S0.desk, giaThuyet: 'quan-tinh', phi: 0.95, chinh: 'vung', boiDung: 1.5, cachDat: 'chia', doTre: 0.5, loi: 0, ...x });

const CHU = {
  vi: { tep: 'index.html', QD: QDvi, n: (x) => x, batDau: 'Bắt đầu bài 1:', bai: (n) => `bài ${n}:`, cuoi: 'Làm bài cuối khóa', chay9: 'Chạy bước 9', dungLai: 'Thuật toán bị dừng ở phiên', tre: 'Dữ liệu trễ 5 giây chỉ làm tốn thêm 0,05 điểm', scalping: 'Scalping mà trễ như vậy', lo: 'lệnh không khớp', khopIt: 'chưa đủ để tin vào giá khớp', lo7: 'Chưa đủ để kết luận.', dat: '✓ Đạt', chay4: 'Đi tiếp, chạy bước 4', o1: 'đang ở bước 1', cap: 'N = 26, ngưỡng 1,25%', lanDau: 'Bước 5 hứa', khac: 'Khác lần trước', nguongLev: 'không nhân với leverage 2,17 lần', hoi9: 'Bước 9 chạy với leverage mấy lần?', khongLev: 'Không dùng leverage', nang: 'Quyết định nào ảnh hưởng nhiều nhất?', khongDung: 'Bước 9, không dùng leverage', mo: (n) => `${n} lần (ở bước 6)`, rieng: 'mỗi giả thuyết có một thị trường mô phỏng riêng', chay6: 'Chạy bước 6', loi: 'còn 3 lỗi nên con số ở bước 5 bị sai', ai: 'xem lại một trong hai', dung: 'Dùng cặp', chuaRo: 'Hiện chưa kết luận được', vua: 'Điều đó vừa xảy ra', ve: 'Quay về bước 1',
    ngoaiNguong: 'drawdown đã vượt ngưỡng', tru0: 'không trừ đồng nào', ton: (x) => `tốn ${x} điểm`, choDaLa: 'slippage 0,39 điểm đã là 0,64 điểm', doi: 'bước 9 kết thúc ở', hong6: 'bước 6', lev: 'Leverage dự định 1,09 lần' },
  en: { tep: 'en.html', QD: QDen, batDau: 'lesson 1:', bai: (n) => `lesson ${n}:`, cuoi: 'Do the final project', chay9: 'Run step 9', dungLai: 'The algorithm was stopped on day', tre: 'Data that arrives 5 seconds late only costs you 0.05 points', scalping: 'A scalper couldn’t trade', lo: 'orders that never filled', khopIt: 'aren’t enough to trust the measured price', lo7: 'Too early to tell.', dat: '✓ Passed', chay4: 'Go on and run step 4', o1: 'is at step 1', cap: 'N = 26, threshold 1.25%', lanDau: 'Step 5 promised', khac: 'Different from last time', nguongLev: 'isn’t multiplied by your 2.17x leverage', hoi9: 'How much leverage does step 9 run with?', khongLev: 'No leverage', nang: 'Which decision mattered most?', khongDung: 'Step 9, no leverage', mo: (n) => `${n} times (in step 6)`, rieng: 'Each hypothesis has its own simulated market', chay6: 'Run step 6', loi: 'still has 3 errors, so step 5 was wrong', ai: 'Take another look at one of the two', dung: 'Use', chuaRo: 'You can’t tell yet', vua: 'That has just happened', ve: 'Back to step 1',
    ngoaiNguong: 'drawdown went past', tru0: 'your backtest deducted nothing', ton: (x) => `costs ${x.replace(',', '.')} points`, choDaLa: 'slippage of 0.39 still make 0.64 points', doi: 'step 9 ended at', hong6: 'step 6', lev: '1.09x' },
};

async function thu(l) {
  const C = CHU[l], U = `file://${web}/${C.tep}`, loi = [];
  let dem = 0;
  const kt = (d, c) => { dem++; if (!d) loi.push(c); };
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage(); p.setDefaultTimeout(6000);
  p.on('pageerror', (e) => loi.push(`lỗi trang: ${e.message}`));
  const mo = async (s, h) => { await p.goto('about:blank'); await p.goto(U); await p.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(s)]); await p.goto('about:blank'); await p.goto(`${U}#/${h}`); await p.locator('h1').first().waitFor(); await p.waitForTimeout(200); };
  const doc = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY), chup = (o, ten) => anh && o.screenshot({ path: join(anh, `${l}-${ten}.png`) });
  const keHoach = () => p.locator('.today .plan').innerText().catch(() => ''), cuoi = () => p.locator('.ban-chay').last().innerText(), nut = (n) => p.getByRole('button', { name: n, exact: true });
  const muc = (k) => p.locator('.ho-so li', { hasText: C.QD[k].ten }), chonMuc = (k, v) => muc(k).getByLabel(C.QD[k].o[v][0]).check();
  let t, s;
  const viec = {
    async 'trang chính gợi ý đúng bài'() {
      await mo({ ...S0, desk: { ...S0.desk, minutes: 5 } }, ''); t = await keHoach(); kt(t.includes(C.batDau), `mới tinh, 5 phút: ${t}`);
      await mo({ ...S0, lessons: xong(DUONG.slice(0, DUONG.indexOf('12'))) }, ''); t = await keHoach(); kt(t.includes(C.bai(12)), `xong bài 11, 10 phút: ${t}`);
      await mo({ ...S0, lessons: xong(DUONG) }, ''); t = await keHoach(); kt(t.includes(C.cuoi), `xong 76 mục: ${t}`);
    },
    async 'bài 45 ghi leverage vào desk'() {
      await mo({ ...S0, lessons: { 45: { stage: 4, done: true, guess: 2, play: { levels: [1, 2] }, answers: TL('45') } }, desk: D({ toi: 9, boiDung: 1 }) }, 'bai/45');
      await p.locator('fieldset.keep').last().getByLabel(l === 'vi' ? /2,17/ : /2\.17/).check(); await p.waitForTimeout(150); s = await doc();
      kt(s.desk.leverage === 2.17 && s.desk.toi === 8, `bài 45: chọn leverage thì bước 9 phải chạy lại, đang có ${s.desk.leverage}, bước ${s.desk.toi}`);
      await nut(C.chay9).click(); await p.waitForTimeout(150); t = await cuoi(); kt(t.includes(C.dungLai), `bài 45: chạy lại phải thấy thuật toán bị dừng: ${t.slice(-300)}`); await chup(p.locator('.ban-chay').last(), 'b45');
    },
    async 'bước 8: dữ liệu trễ gần như không tốn gì, limit order thì lỡ lệnh'() {
      await mo({ ...S0, desk: D({ toi: 8, doTre: 5, cachDat: 'cho' }) }, 'ban'); t = await p.locator('.ban-chay').nth(-2).innerText();
      kt(t.includes(C.tre) && t.includes(C.scalping) && t.includes(C.dat), `bước 8 trễ 5 giây vẫn phải đạt: ${t.slice(-700)}`); kt(t.includes(C.lo) && t.includes('90%') && /69%/.test(t) && t.includes(C.khopIt), `bước 8 với limit order: ${t.slice(-700)}`); await chup(p.locator('.ban-chay').nth(-2), 'buoc8');
    },
    async 'không đạt ở bước 8 vì trừ thiếu phí, rồi quay về bước 1'() {
      await mo({ ...S0, desk: D({ toi: 8, phi: 0.25, cachDat: 'mot-lan', boNeu: 'phi', moKet: 1 }) }, 'ban'); t = await cuoi(); kt(t.includes(C.chuaRo) && !t.includes(C.vua), `bước 8 trừ thiếu phí: ${t.slice(-600)}`);
      await nut(C.ve).last().click(); await p.waitForTimeout(150); s = await doc(); kt(s.desk.phi === undefined && s.desk.oDau === true && s.desk.lanTruoc.length === 1 && s.desk.lanTruoc[0].cachDat === 'mot-lan', 'quay về bước 1 thì phải chọn lại mức chi phí');
      const o = p.locator('.buoc-mot'); t = await o.innerText(); kt(t.includes(C.o1) && t.includes(C.ton('1,20')), `bảng bước 1 phải nói vì sao không đạt: ${t}`); await chup(o, 'buoc1');
      kt(await o.evaluate((e) => e === document.activeElement && Math.abs(e.getBoundingClientRect().top) < 80), 'bấm quay về thì phải thấy ngay bảng bước 1'); kt(await nut(C.chay4).isDisabled(), 'chưa chọn mức chi phí thì chưa chạy được bước 4');
      kt((await o.locator('.nen-xem').count()) === 2, 'phải đánh dấu chi phí và cách đặt lệnh'); await o.getByRole('button', { name: C.QD.phi.o[0.95][0] }).click(); await nut(C.chay4).click(); await p.waitForTimeout(150); s = await doc();
      kt(s.desk.toi === 4 && s.desk.oDau === undefined && s.desk.phi === 0.95 && s.desk.cachDat === 'mot-lan', 'đi tiếp từ bước 1 phải chạy bước 4 và giữ các quyết định khác');
    },
    async 'bước 5 hiện đúng thuật toán của mình, đổi được cặp khác'() {
      await mo({ ...S0, desk: D({ toi: 5 }) }, 'ban'); const o = p.locator('.ban-chay').nth(-2); t = (await o.innerText()).replace(/\u00a0/g, ' '); kt(t.includes(C.cap), `bước 5 phải hiện N và ngưỡng: ${t.slice(0, 400)}`);
      kt((await o.locator('.heat-cell').count()) === 175 && (await o.locator('.ban-dang').count()) === 1 && (await o.locator('.ban-dinh').count()) === 1, 'heatmap 25 × 7 phải đánh dấu ô của mình và đỉnh');
      await o.locator('[data-o="14-3"]').click(); await o.getByRole('button', { name: new RegExp(`^${C.dung} N`) }).click(); await p.waitForTimeout(150); s = await doc(); kt(s.desk.chinh === 'o-14-3' && s.desk.toi === 5, `chọn ô khác thì phải lưu ô đó, đang có ${s.desk.chinh}`);
    },
    async 'bước 7 lỗ thì không ghi là đạt'() {
      await mo({ ...S0, desk: D({ toi: 7, giaThuyet: 'hoi-quy', chinh: 'dinh' }) }, 'ban'); t = await p.locator('.ban-chay').nth(-2).innerText(); kt(t.includes(C.lo7) && !t.includes(C.dat), `bước 7 lỗ: ${t.slice(-500)}`);
    },
    async 'đếm out-of-sample riêng từng giả thuyết, nhắc lỗi dữ liệu, nhắc hai câu trả lời lệch nhau'() {
      await mo({ ...S0, desk: D({ toi: 6, loi: 3, moKet: 5, aiTra: 'qua-da' }) }, 'ban'); t = await p.locator('main').innerText(); kt(t.includes(C.mo(5)) && t.includes(C.loi) && t.includes(C.ai), 'trang desk thiếu số lần mở, lỗi dữ liệu hoặc câu nhắc ở mục Lãi đến từ ai');
      await mo({ ...S0, desk: D({ toi: 5, moKet: { luoi: 2 } }) }, 'ban'); t = await cuoi(); kt(t.includes(C.rieng), `giả thuyết mới thì phần out-of-sample chưa mở: ${t}`); await nut(C.chay6).click(); await p.waitForTimeout(150); s = await doc(); kt(s.desk.moKet.luoi === 2 && s.desk.moKet['quan-tinh'] === 1, 'đếm sai số lần mở');
    },
    async 'không đạt ở bước 8 vì cả hai lý do'() {
      await mo({ ...S0, desk: D({ toi: 8, giaThuyet: 'hoi-quy', phi: 0, boiDung: 1, cachDat: 'mot-lan' }) }, 'ban'); t = await cuoi(); kt(t.includes(C.ngoaiNguong) && t.includes(C.ton('1,20')) && t.includes(C.tru0), `bước 8, hai lý do: ${t.slice(-600)}`);
      await mo({ ...S0, desk: D({ toi: 8, phi: 0.25, cachDat: 'cho', boNeu: 'sut' }) }, 'ban'); t = await cuoi(); kt(t.includes(C.ton('0,64')) && t.includes(C.choDaLa), `bước 8, chỉ đặt limit order: ${t.slice(-600)}`);
      await muc('cachDat').getByRole('button').click(); await chonMuc('cachDat', 'chia'); s = await doc(); kt(s.desk.toi === 7 && s.desk.lanTruoc[0]?.hong === 8 && !s.desk.lanTruoc[0].doi, 'sửa trong hồ sơ khi đang không đạt: lịch sử phải ghi bước 8');
    },
    async 'đổi quyết định trong hồ sơ'() {
      await mo({ ...S0, desk: D({ toi: 9 }) }, 'ban'); await muc('phi').getByRole('button').click(); await chonMuc('phi', 1.5); await chonMuc('phi', 0.95); s = await doc();
      kt(s.desk.boiDung === undefined && s.desk.lanTruoc.length === 1, 'đổi qua đổi lại: phải chốt lại ngưỡng dừng, lịch sử có ghi'); t = await p.locator('.lich-su').innerText(); kt(t.includes(C.lanDau) && t.includes(C.doi), `lịch sử phải có kết quả từng bước: ${t}`);
    },
    async 'bước 9: hỏi leverage, so lời hứa, quyết định nào nặng nhất, rồi lần thử mới'() {
      await mo({ ...S0, desk: D({ toi: 8 }) }, 'ban'); t = await cuoi(); kt(t.includes(C.hoi9), `trước bước 9 phải hỏi leverage: ${t}`); await p.locator('.ban-chay').last().getByRole('button', { name: C.khongLev }).click(); await nut(C.chay9).click(); await p.waitForTimeout(150); s = await doc(); kt(s.desk.toi === 9 && s.desk.leverage === 1, 'chọn leverage xong phải chạy được bước 9');
      await mo({ ...S0, desk: D({ toi: 9, leverage: 2.17, boiDung: 1, boNeu: 'sut' }) }, 'ban'); t = await cuoi(); kt(t.includes(C.dungLai) && t.includes(C.nguongLev) && t.includes(C.khongDung), `bước 9 với leverage 2,17: ${t.slice(-900)}`);
      await nut(C.nang).click(); await p.waitForTimeout(400); kt((await p.locator('.ban-chay').last().locator('.nhat-ky').nth(1).locator('tbody tr').count()) === 6, 'phải thử đổi đủ sáu quyết định'); await chup(p.locator('.ban-chay').last(), 'buoc9');
      await nut(C.ve).last().click(); await p.waitForTimeout(150); s = await doc(); kt(s.desk.leverage === null && s.desk.lanTruoc[0].leverage === 2.17 && s.desk.lanTruoc[0].dung > 0, 'leverage không được đi theo sang lần thử mới');
      await mo({ ...S0, desk: D({ toi: 6, chinh: 'thu', lanTruoc: [{ giaThuyet: 'luoi', chinh: null, hong: 6 }, { giaThuyet: 'quan-tinh', chinh: 'vung', phi: 0.25, hong: 8, b5: 0.48 }] }) }, 'ban'); t = await p.locator('.lich-su').innerText(); kt(t.includes(C.khac) && t.includes(C.lanDau), `lịch sử phải nói khác gì, kể cả với bản lưu cũ: ${t}`);
    },
    async 'desk hiện lại trong bài và sơ đồ'() {
      await mo({ ...S0, lessons: { 55: { stage: 4, done: true, guess: { von: 3.75, can: 40 }, play: { van: true }, answers: TL('55') } }, desk: D({ toi: 6, chinh: 'thu' }) }, 'bai/55'); t = await p.locator('main').innerText(); kt(t.includes(C.hong6), 'bài 55 phải nói desk đang không đạt ở bước 6');
      await mo({ ...S0, desk: D({ toi: 9, leverage: 1.09 }) }, 'ban'); t = await p.locator('.map').innerText(); kt(t.toLowerCase().includes(C.lev.toLowerCase()) || /1[.,]09/.test(t), 'sơ đồ phải hiện leverage 1,09'); await chup(p.locator('.map'), 'so-do');
      await mo({ ...S0, desk: D({ toi: 6, chinh: 'thu', boNeu: 'ngoai-mau' }) }, 'ban'); await chup(p.locator('.map'), 'so-do-khong-dat');
      await mo({ ...S0, lessons: { 'boss-2': { stage: 1, play: { mo: 8 }, answers: Object.fromEntries(BAI['boss-2'].vong.slice(0, 8).map((v) => [v.id, { pick: v.options.find((o) => o.right).id, ok: true }])) } } }, 'boss/2'); kt(await p.locator('h1').count(), 'boss 2 không mở được giữa trận'); await chup(p, 'boss2');
    },
  };
  for (const [ten, f] of Object.entries(viec)) try { await f(); } catch (e) { loi.push(`${ten}, đứt giữa chừng: ${e.message.split('\n').slice(0, 3).join(' | ')}`); }
  return { l, loi, dem };
}
const kq = await Promise.all(['vi', 'en'].filter((l) => !co('chi') || co('chi') === l).map(thu));
await b.close();
for (const r of kq) { console.log(`${r.loi.length ? '✕' : '✓'} ${r.l}, ${r.dem} phép thử`); for (const x of r.loi) console.log(`    ${x.replace(/\s*\n\s*/g, ' / ')}`); }
process.exit(kq.some((r) => r.loi.length) ? 1 : 0);
