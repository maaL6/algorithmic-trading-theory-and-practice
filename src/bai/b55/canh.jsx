import { Chu, Cot, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, pct } from '../../core/format.js';
import { NAM } from './mo-phong.js';
import { GIAY, hetTien, khung, NGUOC, TB, VON, XUOI } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 330, diem = (d) => d.von.map((v, i) => [i, v]);
function TramNguoi({ k, W }) {
  const c = W / 20, b = Math.min(5, c * 0.32);
  return (
    <>
      <Chu c="to" x={0} y={22}>{NHAN.vonLa(num(k.von, 2))}</Chu>
      <Chu c="to" x={0} y={52}>{NHAN.het(k.het)}</Chu>
      {Array.from({ length: 100 }, (_, j) => <g key={j} class={j < 100 - k.het ? 'trang' : 'xam'} transform={`translate(${c * ((j % 20) + 0.5)} ${80 + Math.floor(j / 20) * 45})`}><circle class={j < 100 - k.het ? 'dot' : 'xam'} cx={0} cy={b} r={b} /><rect class={j < 100 - k.het ? 'trang' : 'xam'} x={-b} y={b * 2 + 2} width={b * 2} height={18} /></g>)}
      <Chu x={0} y={H - 8}>{NHAN.moiHinh(hetTien(VON))}</Chu>
    </>
  );
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) return <TramNguoi k={k} W={W} />;
  const l = 34, x = thang(0, NAM, l, W - 8), c = x(1) - x(0), r = thang(0, 0.7, 100, 38), y = thang(0, 8, 306, 176), d = k.i ? NGUOC : XUOI, xong = k.nam >= (d.can ?? NAM);
  const vi = (j) => x(giua(j, NAM - 1 - j, k.dao) + 0.5); // cột của năm j trượt sang năm đối xứng
  return (
    <>
      <Chu c="dam" x={0} y={18}>{k.i ? NHAN.lai2 : NHAN.lai}</Chu><Chu x={W} y={18} g="end" o={k.i || k.nam === NAM ? 1 : 0}>{NHAN.tb(pct(TB))}</Chu>
      <line class="grid" x1={l} x2={W} y1={r(0)} y2={r(0)} /><Chu x={l - 8} y={r(0) + 5} g="end">0</Chu>
      {XUOI.lai.map((v, j) => { const p = k.i ? 1 : Math.min(1, Math.max(0, k.nam - j)); return p > 0 && <Cot key={j} x={vi(j)} w={Math.max(4, c - 4)} y={r} b={v * p} c={v > 0 ? 'up' : 'down'} />; })}
      <Chu c="dam" x={0} y={160}>{NHAN.von}</Chu>
      {[0, 4, 8].map((v) => <g key={v}><line class="grid" x1={l} x2={W} y1={y(v)} y2={y(v)} />{v !== 4 && <Chu x={l - 8} y={y(v) + 5} g="end">{num(v)}</Chu>}</g>)}
      <line class="ref" x1={l} x2={W} y1={y(VON)} y2={y(VON)} /><Chu c="tc" x={l - 4} y={y(VON) + 5} g="end">{num(VON, 2)}</Chu>
      {k.i > 0 && <Duong ds={diem(XUOI)} x={x} y={y} c="ghost" />}
      <Duong ds={diem(d)} x={x} y={y} den={k.i || k.nam < XUOI.can ? k.nam : XUOI.can} dau />
      {xong && <Chu c={`to ${d.can ? 'down' : ''}`} x={W} y={162} g="end">{d.can ? NHAN.can(d.can) : NHAN.con(num(d.von[NAM], 1))}</Chu>}
      {[1, 5, 10, 15, 20].map((n) => <Chu key={n} c="nho" x={x(n)} y={H - 3} g={n === 20 ? 'end' : 'middle'}>{n}</Chu>)}
      <Chu c="nho" x={0} y={H - 3}>{NHAN.nam}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu, ve });
