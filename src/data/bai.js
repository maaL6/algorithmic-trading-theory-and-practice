// Mọi bài và trận boss đã làm, gom từ src/bai/*/noi-dung.js. Mã bài: 1–64, mã boss: 'boss-1'…'boss-12'.
import NOI_DUNG from '#noi-dung';
export const maTu = (thuMuc) => (thuMuc.startsWith('boss') ? `boss-${+thuMuc.slice(4)}` : String(+thuMuc.slice(1)));
export const BAI = Object.fromEntries(Object.entries(NOI_DUNG).map(([d, n]) => [maTu(d), n]));
export const laBoss = (id) => String(id).startsWith('boss-');
