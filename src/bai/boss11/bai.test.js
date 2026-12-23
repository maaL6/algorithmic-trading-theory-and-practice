import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normal, rng } from '../../core/rng.js';
import ND from './noi-dung.js';

const pa = (v, o) => ND.vong.find((x) => x.id === v).options.find((x) => x.id === o);
const coSo = (chu, so) => assert.ok(chu.includes(so), `thiếu "${so}" trong: ${chu}`);

// Đường đi ngẫu nhiên không có hướng: dấu ở phần f của phiên trùng dấu cuối phiên.
const trung = (f) => 0.5 + Math.asin(Math.sqrt(f)) / Math.PI;

test('boss11: đường ngẫu nhiên trùng dấu 73% lúc 10:48 và khoảng 88% lúc 14:00', () => {
  // Phiên cộng dồn 240 phút: 10:48 là phút 108, 14:00 là phút 210.
  assert.equal(Math.round(trung(108 / 240) * 100), 73);
  assert.equal(Math.round(trung(210 / 240) * 100), 88);
  const r = rng(11); let a = 0, b = 0; const N = 6000;
  for (let k = 0; k < N; k++) {
    let s = 0, s1 = 0, s2 = 0;
    for (let i = 1; i <= 240; i++) { s += normal(r); if (i === 108) s1 = s; if (i === 210) s2 = s; }
    a += s1 * s > 0; b += s2 * s > 0;
  }
  assert.ok(Math.abs(a / N - trung(0.45)) < 0.02 && Math.abs(b / N - trung(0.875)) < 0.02, `${a / N} ${b / N}`);
  coSo(pa('x11-bay-muoi-ba', 'ngau-nhien').why, '73%'); coSo(pa('x11-bay-muoi-ba', 'gio-khac').why, '88%');
});

test('boss11: tiền mất tính từ 30 điểm một hợp đồng', () => {
  const mot = (30 * 100_000) / 1e6; // triệu đồng
  assert.equal(2 * mot, 6);
  assert.equal(pa('x11-o-dung-hinh', 'so-0').von, -2 * mot);
  assert.equal(pa('x11-sang-thang', 'mua-them').von, -4 * mot);
  assert.equal(pa('x11-bay-muoi-ba', 'vao').von, -6 * mot);
  // Vòng 4: ngưỡng 2% vẫn là 300 tỷ, nên cũng đứng im ba tháng như để nguyên, 3 × 1 triệu.
  assert.equal(pa('x11-nguong-cu', 'mot-phan-ba').von, -3); assert.equal(pa('x11-nguong-cu', 'giu').von, -3);
  assert.equal(pa('x11-bay-muoi-ba', 'bon').von, -4 * mot);
});

test('boss11: số trong các vòng', () => {
  assert.equal(9200 + 3100 + 800 - (11900 + 800), 400);
  assert.equal(11900 - 3100, 8800);
  assert.equal(300 / 25000, 0.012); assert.equal(Math.round(0.012 * 15000), 180);
  assert.equal(300 / 15000, 0.02); assert.equal(0.02 * 25000, 500);
});
