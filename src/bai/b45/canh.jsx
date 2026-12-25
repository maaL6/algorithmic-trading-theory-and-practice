import { Canh } from '../../ui/canh.jsx';
import { rng } from '../../core/rng.js';
import { num } from '../../core/format.js';
import { DESKS } from '../../sim/kelly.js';
import { CAO, dienHinh, GIAY, KELLY, khung } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 320, TREN = 34, DAY = H - 34, LO = -2, HI = 3; // trục đứng: vốn so với lúc đầu, thang log 10, từ 1% tới 1.000 lần
const r = rng(45), LECH = Array.from({ length: DESKS }, () => r() * 2 - 1);
const y = (v) => DAY - ((Math.min(HI, Math.max(LO, Math.log10(v))) - LO) / (HI - LO)) * (DAY - TREN);
const mau = (v) => (v >= 10 ? 'ceil' : v > 1.05 ? 'up' : v >= 0.95 ? 'tc' : v > 0.1 ? 'down' : 'floor');

function Cap({ k, W }) {
  const y1 = (v) => DAY - v * 200, rong = Math.min(120, W * 0.3), x = W / 2 - rong / 2, tot = k.von >= 1;
  return (
    <g>
      <rect class={k.von === 1 ? 'trang' : tot ? 'up' : 'down'} x={x} width={rong} y={y1(k.von)} height={k.von * 200} />
      <line class="ref" x1={x - 50} x2={x + rong + 50} y1={y1(1)} y2={y1(1)} />
      <text class="to" x={W / 2} y={y1(Math.max(1, k.von)) - 12} text-anchor="middle">{NHAN.trieu(num(k.von * 100, k.von > 0.99 && k.von < 1 ? 2 : k.von < 0.99 ? 1 : 0))}</text>
      <text x={W / 2} y={DAY + 22} text-anchor="middle">{NHAN.cap(num(Math.max(1, k.n)))}</text>
    </g>
  );
}
function ve(t, W, doanL) {
  const k = khung(t);
  if (k.cap) return <Cap k={k} W={W} />;
  const l = 62, dai = Math.min(34, W * 0.07), x = (L) => l + dai + ((L - 0.5) / (CAO - 0.5)) * (W - l - 2 * dai - 4);
  const vet = Array.from({ length: 61 }, (_, i) => 1 + (i / 60) * (k.L - 1)).map((L, i) => `${i ? 'L' : 'M'}${x(L).toFixed(1)} ${y(dienHinh(L)).toFixed(1)}`).join('');
  return (
    <g style={{ opacity: k.ro }}>
      {[-2, -1, 0, 1, 2, 3].map((d) => <g key={d}>{d !== 0 && <line class="grid" x1={l} x2={W} y1={y(10 ** d)} y2={y(10 ** d)} />}<text x={l - 8} y={y(10 ** d) + 5} text-anchor="end">{NHAN.truc(d)}</text></g>)}
      <line class="ref" x1={l} x2={W} y1={y(1)} y2={y(1)} />
      <line class="mark" x1={x(doanL)} x2={x(doanL)} y1={TREN} y2={DAY} />
      {k.von.map((v, i) => <circle key={i} class={`b45-cham ${mau(v)}`} cx={x(k.L) + LECH[i] * dai} cy={y(v)} r="2.6" />)}
      <path class="line b45-vet" d={vet} />
      <circle class="dot" cx={x(k.L)} cy={y(dienHinh(k.L))} r="6.5" />
      {[1, 2, 3, 4, 5].map((L) => <text key={L} x={x(L)} y={DAY + 18} text-anchor="middle">{num(L)}</text>)}
      <text class="dam" x={x(doanL) + (doanL > 3.6 ? -7 : 7)} y={DAY - 8} text-anchor={doanL > 3.6 ? 'end' : 'start'}>{NHAN.ban}</text>
      <text class="dam" x={0} y={16}>{NHAN.lev(num(k.L, 2))}</text>
      <text class="to" x={W} y={20} text-anchor="end">{NHAN.lo(k.lo)}</text>
    </g>
  );
}
export default ({ guess, tu }) => { const c = chu(guess); return <Canh ten={NHAN.ten} tu={tu} cao={H} buoc={GIAY.map((s, i) => ({ s, chu: c[i] }))} ve={(t, W) => ve(t, W, guess)} />; };
