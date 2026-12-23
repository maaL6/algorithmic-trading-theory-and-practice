// Dùng khi chạy test bằng node: tự gom mọi thư mục bài. Khi đóng gói web, build.mjs làm việc này thay.
import { existsSync, readdirSync } from 'node:fs';
const o = new URL('.', import.meta.url), chi = process.env.CHIN_CHI?.split(',');
const out = {};
for (const d of readdirSync(o).sort()) if (/^(b|boss)\d\d$/.test(d) && (!chi || chi.includes(d)) && existsSync(new URL(`${d}/noi-dung.js`, o))) out[d] = (await import(`./${d}/noi-dung.js`)).default;
export default out;
