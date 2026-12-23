// Tính lại số vốn mất của từng phương án từ tình huống của vòng đó. Một điểm của một hợp đồng là 0,1 triệu đồng.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import B from './noi-dung.js';
import { num } from '../../core/format.js';

const D = 0.1, MARGIN = 25; // triệu đồng: một điểm mỗi hợp đồng, và margin mỗi hợp đồng như ở bài 1
const vong = (id) => B.vong.find((v) => v.id === id);
const mat = (id, o) => -vong(id).options.find((x) => x.id === o).von;
const khop = (id, o, tinh, e = 0.25) => assert.ok(Math.abs(mat(id, o) - tinh) <= e, `${id}/${o}: ghi ${mat(id, o)}, tính ra ${tinh}`);
const co = (chu, ...so) => { for (const s of so) assert.ok(chu.includes(s), `thiếu “${s}” trong: ${chu}`); };

test('boss01, vòng 1: tiền mua thuật toán, cộng tiền lỗ khi chạy nhỏ', () => {
  khop('x01-chen-thanh', 'mua', 10); khop('x01-chen-thanh', 'mua-nho', 10 + 4); khop('x01-chen-thanh', 'thu-them', 5); khop('x01-chen-thanh', 'khong', 0);
});

test('boss01, vòng 3: mua 2 bán 2 mỗi 3 giây, lượt nào cũng kém 0,7 điểm', () => {
  const phut = (60 / 3) * 2 * 0.7 * D;
  assert.ok(Math.abs(phut - 2.8) < 1e-9);
  khop('x01-vong-lap', 'tat', phut); khop('x01-vong-lap', 'tim-loi', 5 * phut);
  assert.ok(2 * MARGIN <= B.von.dau, 'mỗi lượt mua 2 hợp đồng phải đủ margin');
});

test('boss01, vòng 4: trung bình của ba nguồn', () => {
  assert.equal(Math.round((1252 + 1246 + 1246) / 3), 1248);
  co(vong('x01-dung-hinh').options.find((o) => o.id === 'trung-binh').why, num(1248));
});

test('boss01, vòng 5: mua 2 hợp đồng, và desk nào tới được đây cũng đủ margin', () => {
  const v = vong('x01-so-lenh'), GIA = 1250, BAN = [[1250.1, 1], [1270, 2], [1272, 5]], CAN = 2;
  // Vốn thấp nhất có thể còn lại trước vòng 5, khi bốn vòng đầu đều chọn cách tốn nhất.
  const thap = B.vong.slice(0, B.vong.indexOf(v)).reduce((s, x) => s + Math.min(...x.options.map((o) => o.von)), B.von.dau);
  assert.ok(CAN * MARGIN <= thap, `cần ${CAN * MARGIN} triệu margin mà desk có thể chỉ còn ${thap}`);
  let con = CAN, tong = 0;
  for (const [gia, n] of BAN) { const k = Math.min(con, n); tong += k * (gia - GIA) * D; con -= k; }
  khop('x01-so-lenh', 'thi-truong', tong); khop('x01-so-lenh', 'gia-gan', tong); khop('x01-so-lenh', 'chia', (1250.1 - GIA) * D);
  co(v.text, num(GIA, 1), num(1250.1, 1), num(1270));
  for (const o of ['chia', 'thi-truong']) co(v.options.find((x) => x.id === o).why, num(1250.1, 1), '20', '2');
  // Bảng vẽ trong trận phải đúng các mức giá này, ở cả hai bản.
  for (const f of ['index.jsx', 'index.en.jsx']) {
    const [, bang] = readFileSync(new URL(f, import.meta.url), 'utf8').match(/BEN_BAN = (\[\[.*?\]\])/);
    let cong = 0; assert.deepEqual(JSON.parse(bang), BAN.map(([gia, n]) => [gia, n, (cong += n)]), f);
  }
});
