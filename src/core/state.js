import { EN } from './lang.js';
import { BAI, laBoss } from '../data/bai.js';
import { deskMoi, donDesk } from '../ban/truong.js';
import { donThi, thiMoi } from '../data/tot-nghiep.js';
import { questionById } from '../data/questions.js';
import { GAPS } from './srs.js';

export const KEY = 'chin.tien-do.v1';
export const BROKEN = 'chin.ban-khong-doc-duoc';
export const VERSION = 1;
export const MINUTES = [5, 10, 20, 40];

export const emptyState = () => ({
  app: 'chin',
  version: VERSION,
  lessons: {},
  cards: {},
  desk: deskMoi(),
  thi: thiMoi(),
});

const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const isDay = (x) => {
  const m = typeof x === 'string' && x.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return false;
  const d = new Date(+m[1], m[2] - 1, +m[3], 12);
  return d.getMonth() === m[2] - 1 && d.getDate() === +m[3];
};

// Hàm kiểm của từng bài chạy trên dữ liệu lạ, nên lỗi trong đó cũng chỉ có nghĩa là không hợp lệ.
const dung = (f, x) => { try { return !!f(x); } catch { return false; } };

export const serialize = (s) => JSON.stringify(s, null, 2);

// Dọn từng mục: mục nào hỏng thì bỏ riêng mục đó và đếm lại, phần còn lại giữ nguyên.
function clean(raw) {
  const s = emptyState();
  let dropped = 0;

  for (const [id, l] of Object.entries(raw.lessons)) {
    const bai = Object.hasOwn(BAI, id) ? BAI[id] : null, boss = laBoss(id);
    if (!isObj(l) || !bai) { dropped++; continue; }
    const out = {};
    if (Number.isInteger(l.tries) && l.tries > 0) out.tries = l.tries;
    if (l.done === true) out.done = true;
    if (Number.isFinite(l.best)) out.best = l.best;
    if (boss ? l.stage > 0 : l.guess !== undefined && dung(bai.kiemPhieu, l.guess)) {
      if (!boss) out.guess = l.guess;
      if (Number.isInteger(l.stage) && l.stage >= 0 && l.stage <= 4) out.stage = l.stage;
      if (isObj(l.play)) { if (dung(boss ? (p) => Number.isInteger(p.mo) && p.mo >= 0 && p.mo < bai.vong.length : bai.kiemVan, l.play)) out.play = l.play; else dropped++; }
      if (isObj(l.answers)) {
        out.answers = {};
        for (const [qid, a] of Object.entries(l.answers)) {
          const o = questionById[qid]?.lesson === id && isObj(a) && questionById[qid].options.find((x) => x.id === a.pick);
          if (o) out.answers[qid] = { pick: o.id, ok: !!o.right }; else dropped++;
        }
        if (boss) { // vòng đang mở không được vượt quá số vòng đã trả lời
          const tra = bai.vong.findIndex((v) => !out.answers[v.id]);
          out.play = { mo: Math.min(out.play?.mo ?? 0, tra < 0 ? bai.vong.length - 1 : tra) };
          if (out.stage === 4 && tra >= 0) out.stage = 1;
        } else if (out.stage === 4 && Object.values(questionById).some((q) => q.lesson === id && !out.answers[q.id])) out.stage = 3;
      }
    } else if (l.guess !== undefined || l.stage > 0) dropped++;
    s.lessons[id] = out;
  }

  for (const [id, c] of Object.entries(raw.cards)) {
    if (questionById[id] && isObj(c) && isDay(c.due) && Number.isInteger(c.step) && c.step >= 0 && c.step < GAPS.length) {
      s.cards[id] = { step: c.step, due: c.due, misses: Number.isInteger(c.misses) && c.misses > 0 ? c.misses : 1 };
    } else dropped++;
  }

  const d = donDesk(raw.desk, MINUTES);
  s.desk = d.desk;
  dropped += d.bo;
  const t = donThi(raw.thi);
  s.thi = t.thi;
  dropped += t.bo;
  return { state: s, dropped };
}

export function parseImport(text) {
  let raw;
  try { raw = JSON.parse(text); } catch { return { error: EN ? 'This file isn’t valid JSON. It may have been edited or only partly downloaded.' : 'File này không phải JSON, có thể đã bị sửa hoặc tải dở.' }; }
  if (!isObj(raw) || raw.app !== 'chin') return { error: EN ? 'This isn’t a progress file from this site.' : 'Đây không phải file tiến độ của web này.' };
  if (raw.version !== VERSION) return { error: EN ? `This file is version ${raw.version}, but the site can only read version ${VERSION}.` : `File thuộc phiên bản ${raw.version}, còn web chỉ đọc được phiên bản ${VERSION}.` };
  if (!isObj(raw.lessons) || !isObj(raw.cards) || !isObj(raw.desk)) return { error: EN ? 'The file is missing its lessons, review cards or trading desk.' : 'File bị thiếu phần bài học, câu ôn hoặc desk.' };
  return clean(raw);
}

// Bản lưu không đọc được, hoặc đọc được mà phải bỏ bớt, thì cất nguyên văn sang chỗ khác trước khi ghi đè.
export function load() {
  try {
    const text = localStorage.getItem(KEY);
    if (!text) return emptyState();
    const r = parseImport(text);
    if (r.error || r.dropped) localStorage.setItem(BROKEN, text);
    return r.state ?? emptyState();
  } catch { return emptyState(); }
}

export function save(s) {
  try { localStorage.setItem(KEY, serialize(s)); return true; } catch { return false; }
}
export function brokenCopy() { try { return localStorage.getItem(BROKEN); } catch { return null; } }
export function dropBrokenCopy() { try { localStorage.removeItem(BROKEN); } catch { /* trình duyệt chặn lưu thì cũng không có gì để xóa */ } }
