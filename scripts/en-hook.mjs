// Chạy node bằng nội dung tiếng Anh: NODE_OPTIONS="--import=$PWD/scripts/en-hook.mjs" node --test
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { banAnh } from './en-file.mjs';
globalThis.__CHIN_EN__ = true;
process.env.CHIN_LANG = 'en';
registerHooks({
  resolve(ten, ctx, tiep) {
    const r = tiep(ten, ctx);
    if (!r.url.startsWith('file:') || r.url.includes('/node_modules/')) return r;
    const u = new URL(r.url), en = banAnh(fileURLToPath(u), ctx.parentURL?.startsWith('file:') ? fileURLToPath(ctx.parentURL.split('?')[0]) : null);
    return en ? { ...r, url: pathToFileURL(en).href + u.search } : r;
  },
});
