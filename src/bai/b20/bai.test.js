import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHET, CHO_PHEP, HO_SO, HOI, lech, luot, NEN_KY, PHI_CP, PHI_HD, rong, SO_LUOT, TRA_LOI, TRE, VON, xacSuatLo } from './mo-phong.js';
import ND from './noi-dung.js';

const gan = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} khác ${b}`);
const h = Object.fromEntries(HO_SO.map((x) => [x.id, x]));

test('b20: phần hở và lãi sau phí của bốn hồ sơ', () => {
  gan(h.btc.ho, 150 / 100 - 1); gan(h['hai-san'].ho, 100.5 / 100 - 1); gan(h.cao.ho, 1254 / 1250 - 1); gan(h.thap.ho, (1250 - 1240) / 1250);
  gan(PHI_CP + PHI_HD, 0.00375);
  gan(rong(h.btc) * VON, 495e6, 1); gan(rong(h['hai-san']) * VON, 2e6, 1e-3); gan(rong(h.cao) * VON, -550_000, 1); gan(rong(h.thap), 0.00425);
  assert.deepEqual(HO_SO.filter((x) => NEN_KY(x.id)).map((x) => x.id), ['hai-san']);
  // Hồ sơ hỏng nào cũng có đúng một câu hỏi lộ ra chỗ hỏng.
  for (const x of HO_SO) { assert.equal(Object.keys(TRA_LOI[x.id]).length, HOI.length); if (CHET[x.id]) assert.ok(HOI.some((q) => q.id === CHET[x.id])); }
});

test('b20: ký hồ sơ 4 mà VN30 giảm 3% thì lỗ khoảng 22 triệu', () => {
  gan(VON * ((1250 * 0.97) / 1240 - 1 - PHI_HD), -22.4e6, 0.1e6);
});

test('b20: hai chân lệch nhau càng lâu càng dễ lỗ, mức 5 phút là mức nới nhất còn đạt', () => {
  gan(lech(86400), 0.02); gan(xacSuatLo(300), 0.045, 0.001); gan(xacSuatLo(600), 0.115, 0.001); gan(xacSuatLo(3600), 0.312, 0.001); gan(xacSuatLo(86400), 0.46, 0.001);
  assert.deepEqual(TRE.filter((t) => xacSuatLo(t) <= CHO_PHEP), [1, 60, 300]);
  for (const t of TRE) {
    const l = luot(t);
    gan(l.lo / SO_LUOT, xacSuatLo(t), 0.02);
    gan(l.tb, 0.002, 0.0008);
    assert.ok(l.te > -0.06 && l.tot < 0.06, 'khung trục y đủ chứa');
  }
});

test('b20: số trong câu vận dụng', () => {
  gan(0.5 * Math.SQRT2, 0.7, 0.01); gan(0.45 - 0.52, -0.07); gan(0.07 * 5, 0.35);
});

test('b20: ván chơi lưu lại được và rác bị từ chối', () => {
  assert.ok(ND.kiemVan({ hoi: { btc: ['phi', 'tien'] }, ky: { btc: false, 'hai-san': true }, tre: [3600, 300], luat: 300 }));
  for (const x of [{ hoi: { btc: ['a'] } }, { hoi: { btc: ['phi', 'gio', 'ban'] } }, { ky: { x: true } }, { tre: [5] }, { luat: 7 }]) assert.ok(!ND.kiemVan(x));
});

test('b20: số lượt lỗ trong cảnh là của mô phỏng', async () => {
  const C = await import('./canh.js'), [a, b, c] = C.GIAY;
  for (const t of TRE) assert.equal(C.soLo(t), luot(t).lo);
  assert.equal(C.khung(a + b + c).tau, 3600); assert.equal(C.khung(a + b + 2.6).tau, 300);
  gan(C.GIA.hai[1], 100.5); gan(C.GIA.btc[1], 150); gan(C.DU, 0.002);
  assert.equal(C.khung(a).tien, 1); assert.equal(C.khung(a + b).tien, 0); // tiền ở New York về tới nơi, tiền ở Hàn Quốc thì không
});
