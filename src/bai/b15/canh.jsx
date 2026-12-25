import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct, signedPct } from '../../core/format.js';
import { HONG, PHI, THAT } from './mo-phong.js';
import { CAT, DAI, GIAY, giaTri, khung, LAN1, LANH, TUT, YEU } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 320, diem = (gia) => gia.map((v, t) => [t, v]), D = [diem(LANH), diem(YEU), diem(YEU)];
const VET = [30, 45, 60, 75, 90, 105]; // vài phiên để lại vết lò xo, cho khung cuối vẫn thấy giá bị kéo về đâu
const GT = Array.from({ length: DAI + 1 }, (_, t) => [t, giaTri(t)]);
// Lò xo đứng từ y1 tới y2, luôn đủ 7 vòng nên càng xa càng giãn.
const LoXo = ({ x, y1, y2, mo }) => <path class={`net ${mo ? 'mo' : ''}`} style={{ strokeWidth: 1.6 }} d={`M${x} ${y1}${Array.from({ length: 14 }, (_, i) => `L${x + (i % 2 ? 6 : -6)} ${(y1 + ((y2 - y1) * (i + 0.5)) / 14).toFixed(1)}`).join('')}L${x} ${y2}`} />;
const Lenh = ({ l, soi, x, y }) => (soi < l.t0 ? null : (
  <>
    {soi >= l.t1 && <path class={`line ${l.ban < l.mua ? 'down' : 'up'}`} style={{ strokeWidth: 4 }} d={`M${x(l.t0)} ${y(l.mua)}H${x(l.t1)}V${y(l.ban)}`} />}
    <circle class="dot" cx={x(l.t0)} cy={y(l.mua)} r="6" />
  </>
));
function ve(t, W) {
  const k = khung(t), l = 34, x = thang(0, DAI, l, W - 10), y = thang(98000, 50000, 44, H - 40), i = k.i;
  const nay = Math.min(DAI, Math.floor(k.phien)), p = k.phien - nay, g = D[i], gia = g[nay][1] + (nay < DAI ? (g[nay + 1][1] - g[nay][1]) * p : 0);
  const lenh = i === 0 ? LAN1.lenh : CAT.lenh, xong = lenh.filter((a) => k.soi >= a.t1);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.dau[i]}</Chu>
      <Luoi y={y} vach={[55000, 65000, 75000, 85000, 95000]} l={l} W={W} fmt={(v) => num(v / 1000)} />
      <line class="ref" x1={l} x2={W} y1={y(THAT)} y2={y(THAT)} />
      {i > 0 && <Chu c="tc" x={W} y={y(THAT) - 8} g="end" o={k.phien > TUT + 6 ? 1 : 0}>{NHAN.nghi(num(THAT))}</Chu>}
      {i > 0 && <Duong ds={GT} x={x} y={y} den={k.phien} c="dash" />}
      {i > 0 && <Chu x={x(TUT) - 8} y={y(HONG) + 5} g="end" o={k.phien > TUT + 6 ? 1 : 0}>{NHAN.that(num(HONG))}</Chu>}
      {i < 2 && VET.filter((v) => v <= k.phien && (i === 0 || v > TUT + 6) && Math.abs(g[v][1] - (i ? HONG : THAT)) > 3000).map((v) => <LoXo key={v} mo x={x(v)} y1={y(g[v][1])} y2={y(i ? HONG : THAT)} />)}
      {i < 2 && k.phien < DAI && <LoXo x={x(k.phien)} y1={y(gia)} y2={y(k.that)} />}
      <Duong ds={g} x={x} y={y} den={k.phien} dau={i < 2} />
      {i !== 1 && lenh.map((a) => <Lenh key={a.t0} l={a} soi={k.soi} x={x} y={y} />)}
      {i === 0 && k.soi >= lenh[0].t0 && <Chu c="dam" x={x(lenh[0].t0) - 8} y={y(lenh[0].mua) + 24} g="end">{NHAN.mua(num(lenh[0].mua))}</Chu>}
      {i === 2 && xong.map((a, j) => <Chu key={a.t0} c="dam down" x={j < 2 ? x(a.t1) + 7 : W} y={j < 2 ? y(a.mua) + 16 : y(a.ban) + 26} g={j < 2 ? 'start' : 'end'}>{signedPct(a.ban / a.mua - 1 - PHI, 1)}</Chu>)}
      <Chu x={0} y={H - 9}>{i === 2 ? NHAN.soLo(num(xong.length)) : NHAN.truc}</Chu>
      {i !== 1 && <Chu c={`to ${i ? 'down' : 'up'}`} x={W} y={H - 8} g="end" o={k.kq}>{i ? NHAN.lo(pct(-CAT.ret, 1)) : NHAN.lai(pct(LAN1.ret, 1))}</Chu>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
