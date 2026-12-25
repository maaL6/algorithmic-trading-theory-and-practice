import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct, signed } from '../../core/format.js';
import { SO_TT } from './mo-phong.js';
import { D, GIAY, khung, KY3, O3, RONG } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310, day = H - 34;
function Dong({ k, W }) {
  const x = thang(-RONG, RONG, 0, W), w = W / (2 * RONG), m = new Map(), ds = D.slice(0, k.n);
  for (const v of ds) { const c = Math.floor(v); m.set(c, (m.get(c) ?? 0) + 1); }
  const cao = Math.max(1, ...m.values()), u = Math.min(28, (day - 78) / cao), tang = ds.filter((v) => v > 0).length, xt = Math.min(W - 64, Math.max(64, x(k.tb)));
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.lan(num(k.n))}</Chu>
      <Chu x={W} y={18} g="end">{NHAN.tang(num(tang))}</Chu>
      {[-10, -5, 5, 10].map((v) => <g key={v}><line class="grid" x1={x(v)} x2={x(v)} y1={62} y2={day} /><Chu x={x(v)} y={H - 12} g="middle">{`${signed(v)}%`}</Chu></g>)}
      <Chu x={x(0)} y={H - 12} g="middle">0</Chu>
      {[...m].map(([c, so]) => (u >= 6 ? Array.from({ length: so }, (_, i) => <rect key={`${c}/${i}`} class={c < 0 ? 'down' : 'up'} x={x(c) + 1} width={w - 2} y={day - (i + 1) * u + 1} height={u - 2} />)
        : <rect key={c} class={c < 0 ? 'down' : 'up'} x={x(c) + 1} width={w - 2} y={day - so * u} height={so * u} />))}
      <line class="ref" x1={x(0)} x2={x(0)} y1={62} y2={day} />
      {k.n > 0 && <><line class="net" x1={x(k.tb)} x2={x(k.tb)} y1={54} y2={day} /><Chu c="to" x={xt} y={46} g="middle">{NHAN.tb(`${signed(k.tb, 1)}%`)}</Chu></>}
    </>
  );
}
function Nghin({ k, W }) {
  const x = thang(-KY3, KY3, 0, W), w = W / k.cot.length, y = thang(0, Math.max(...k.cot), day, 84), cao = (v) => (day - y(v)) * k.len;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.nghin(num(SO_TT), num(k.moc))}</Chu>
      <Chu c="to" x={W} y={46} g="end">{pct(k.sai, k.sai < 0.01 ? 1 : 0)}</Chu><Chu x={W} y={66} g="end">{NHAN.sai}</Chu>
      <Chu x={0} y={66}>{NHAN.dung}</Chu>
      {k.cot.map((v, i) => v > 0 && <rect key={i} class={i < k.cot.length / 2 ? 'xam2' : 'trang'} x={i * w + 1} width={w - 2} y={day - cao(v)} height={cao(v)} />)}
      <line class="grid" x1={0} x2={W} y1={day} y2={day} />
      <line class="ref" x1={x(0)} x2={x(0)} y1={54} y2={day} />
      <Chu x={x(0)} y={H - 12} g="middle">0</Chu>
    </>
  );
}
const ve = (t, W) => { const k = khung(t); return k.i < 2 ? <Dong k={k} W={W} /> : <Nghin k={k} W={W} />; };
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
