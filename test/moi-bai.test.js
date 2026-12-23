// Luật chung cho mọi bài và trận boss trong src/bai/. CHIN_CHI=b03,b04 để chỉ kiểm vài bài.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import NOI_DUNG from '#noi-dung';
import { TERMS as CHUNG } from '../src/data/glossary.js';
import { CHUONG, LESSONS } from '../src/data/lessons.js';

const goc = new URL('../src/bai/', import.meta.url);
const chu = (x) => JSON.stringify(x);
const EN = globalThis.__CHIN_EN__ === true;
const rac = [undefined, null, '', 'zzz', -999, 1e12, [], {}, { a: 1 }, NaN];

for (const [d, b] of Object.entries(NOI_DUNG)) {
  const boss = d.startsWith('boss'), so = +d.replace(/\D/g, '');
  const cau = b.cauHoi ?? b.vong;
  test(`${d}: nội dung đúng khuôn`, () => {
    assert.ok(Number.isInteger(b.phut) && b.phut >= 4 && b.phut <= (d.startsWith('boss') ? 14 : 12), 'phut');
    const dau = boss ? `x${d.slice(4)}-` : `${d}-`;
    for (const q of cau) {
      assert.ok(q.id.startsWith(dau) && /^[a-z0-9-]+$/.test(q.id), `id ${q.id} phải bắt đầu bằng ${dau}`);
      assert.ok(q.options.length >= 3 && q.options.length <= 5, `${q.id}: 3–5 phương án`);
      assert.equal(q.options.filter((o) => o.right).length, 1, `${q.id}: đúng một đáp án`);
      assert.equal(new Set(q.options.map((o) => o.id)).size, q.options.length, q.id);
      for (const o of q.options) {
        assert.ok(o.text && o.why?.length > 40, `${q.id}/${o.id}: thiếu lời giải riêng`);
        assert.ok(!/\[\[/.test(o.text + o.why), `${q.id}/${o.id}: thuật ngữ bấm được không đặt trong nút`);
      }
      assert.equal(new Set(q.options.map((o) => o.why)).size, q.options.length, `${q.id}: lời giải trùng nhau`);
    }
    assert.equal(new Set(cau.map((q) => q.id)).size, cau.length);
    // tom: ý chính và việc sẽ làm, hiện ở trang 64 bài.
    if (!boss) for (const [k, dai] of [['y', 420], ['choi', 300]]) assert.ok(b.tom?.[k]?.length > 40 && b.tom[k].length <= dai, `tom.${k} phải có 40–${dai} ký tự, đang có ${b.tom?.[k]?.length ?? 0}`);
    // Đáp án đúng mà lúc nào cũng dài nhất thì đoán được không cần nghĩ.
    const dai = cau.filter((q) => { const r = q.options.find((o) => o.right).text.length; return q.options.every((o) => o.right || o.text.length < r); });
    assert.ok(dai.length <= Math.ceil(cau.length / 2), `đáp án đúng dài nhất ở ${dai.length}/${cau.length} câu`);
    for (const [k, v] of Object.entries(b.thuatNgu ?? {})) { assert.ok(/^\w+$/.test(k) && v.length === 2, k); assert.ok(!(k in CHUNG), `thuật ngữ ${k} đã có trong bảng chung`); }
    for (const [, k] of chu(b).matchAll(/\[\[([^|\]]+)\|/g)) assert.ok(k in CHUNG || k in (b.thuatNgu ?? {}), `thuật ngữ [[${k}|…]] không có`);
  });
  if (boss) test(`${d}: luật thắng thua`, () => {
    const c = CHUONG[so - 1];
    assert.ok(b.vong.length >= 5 && b.vong.length <= 11 && b.ten && b.khiThang && b.moDau.length);
    // Màn hình thua tự kể hai lựa chọn sai tốn nhất của người vừa đánh. khiThua (nếu có) phải đúng với mọi người thua,
    // nên không được chỉ vào một vòng hay nói “tốn nhất”.
    if (b.khiThua !== undefined) assert.ok(b.khiThua.length > 40 && !/vòng \d|rounds? \d|(tốn|mất)[^.]*nhất|most expensive|cost (you )?the most|bạn (đã )?(mất|thua)|you lost/i.test(b.khiThua), `khiThua nói thay cho người chơi: ${b.khiThua}`);
    for (const v of b.vong) {
      assert.ok(v.tom && v.bai.length && v.bai.every((x) => x >= 1 && x <= 64), v.id);
      const dung = v.options.find((o) => o.right).von;
      for (const o of v.options) assert.ok(Number.isFinite(o.von) && o.von <= 0 && (o.right || o.von < dung), `${v.id}/${o.id}: sai phải mất nhiều hơn đúng`);
    }
    const dungHet = b.vong.reduce((s, v) => s + v.options.find((o) => o.right).von, b.von.dau);
    const nang = b.vong.map((v) => Math.min(...v.options.map((o) => o.von)) - v.options.find((o) => o.right).von).sort((x, y) => x - y);
    assert.ok(dungHet >= b.von.dat, 'đúng hết phải thắng');
    assert.ok(dungHet + nang[0] + nang[1] < b.von.dat, 'sai hai vòng nặng nhất phải thua');
    assert.ok(dungHet + nang[nang.length - 1] >= b.von.dat, 'sai một vòng nhẹ vẫn thắng được');
    const cham = new Set(b.vong.flatMap((v) => v.bai).filter((x) => x >= c.tu && x <= c.den)).size;
    assert.equal(cham, c.den - c.tu + 1, `trận mới chạm ${cham} bài của chương`);
  });
  else test(`${d}: phiếu, ván chơi và mã nguồn`, () => {
    assert.ok(cau.length >= 2 && cau.length <= 3, '2–3 câu vận dụng');
    for (const x of rac) for (const f of ['kiemPhieu', 'kiemVan']) { if (f === 'kiemVan' && (x === null || typeof x !== 'object' || Array.isArray(x) || !Object.keys(x).length)) continue; let ok = false; try { ok = b[f](x); } catch { /* ném lỗi cũng là từ chối */ } assert.ok(!ok, `${f} nhận cả rác: ${chu(x)}`); }
    assert.ok(existsSync(new URL(`${d}/thu.mjs`, goc)), 'thiếu thu.mjs');
    // Ít nhất một chỗ dẫn trang nằm trong khoảng trang của bài, theo đúng ấn bản.
    const l = LESSONS[so - 1], jsx = readFileSync(new URL(`${d}/index${EN ? '.en' : ''}.jsx`, goc), 'utf8');
    const tr = [...jsx.matchAll(/<Page n="([^"]+)"/g)].flatMap((m) => m[1].match(/\d+/g) ?? []).map(Number);
    assert.ok(tr.some((n) => n >= l.from && n <= l.to), `không có <Page> nào trong khoảng trang ${l.from}–${l.to} của bài`);
  });
  test(`${d}: luật trình bày`, () => {
    for (const f of readdirSync(new URL(`${d}/`, goc)).filter((x) => /\.(jsx|css)$|^(noi-dung|chu)(\.en)?\.js$/.test(x))) {
      const s = readFileSync(new URL(`${d}/${f}`, goc), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
      assert.ok(!/ · /.test(s), `${f}: dùng dấu "·" để nối`);
      assert.ok(!/→|\p{Extended_Pictographic}/u.test(s.replace(/[✓✕]/g, '')), `${f}: có mũi tên hoặc emoji`);
      assert.ok(!/Math\.random|Date\.now|new Date\(\)/.test(s), `${f}: mô phỏng phải có seed cố định`);
      assert.ok(!/#(c77dff|45dcf5|ffd21a|28c76f|e93434|ff6259)/i.test(s), `${f}: gọi thẳng mã màu bảng điện, hãy dùng lớp up, down, tc, ceil, floor`);
      assert.ok(!/text-transform:\s*uppercase|linear-gradient/.test(s), `${f}: viết hoa cả chữ hoặc gradient`);
      if (f.endsWith('.css')) for (const m of s.matchAll(/(^|\})\s*([^@{}]+)\{/g)) for (const c of m[2].split(',')) assert.ok(c.trim().startsWith(`.${d}-`) || c.trim().startsWith(`.board .${d}-`), `${f}: bộ chọn "${c.trim()}" phải bắt đầu bằng .${d}-`);
    }
  });
}
