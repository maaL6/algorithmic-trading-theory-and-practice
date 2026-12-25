import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { NHIP } from './mo-phong.js';
import { BAN, DAU, DUONG_GIA, DUT, GIAY, HET1, khung, LECH, MUA, NHO, TB, THAT, TU3, TU_CHOI1 } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300;
// Một làn vị thế: mảng trắng nằm trên vạch 0 là long, mảng xám nằm dưới là short.
function Lan({ ds, den, x, y0, cao }) {
  const o = [];
  for (let n = TU3; n < ds.length && n <= den; n++) { const c = o[o.length - 1]; if (c && c.v === ds[n]) c.b = Math.min(den, n + 1); else o.push({ v: ds[n], a: n, b: Math.min(den, n + 1) }); }
  return o.filter((c) => c.v).map((c) => <rect key={c.a} class={c.v > 0 ? 'trang' : 'xam2'} x={x(c.a)} width={x(c.b) - x(c.a)} y={c.v > 0 ? y0 - cao : y0} height={cao} />);
}
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const x = thang(TU3, DUT, 0, W), cao = 34, lan = [{ id: 'nho', ds: NHO, y0: 88 }, { id: 'that', ds: THAT, y0: 216 }], n = Math.floor(k.nhip);
    return (
      <>
        {lan.map((l) => (
          <g key={l.id}>
            <Chu c="dam" x={0} y={l.y0 - 58}>{NHAN.lan[l.id]}</Chu>
            <Chu c="dam" x={W} y={l.y0 - 58} g="end">{NHAN.giu(l.ds[n])}</Chu>
            <Lan ds={l.ds} den={k.nhip} x={x} y0={l.y0} cao={cao} />
            <line class="grid" x1={0} x2={W} y1={l.y0} y2={l.y0} />
          </g>))}
        {k.nhip >= TU_CHOI1 && <>{[[88, 138], [164, 192]].map(([a, b]) => <line key={a} class="grid" x1={x(TU_CHOI1)} x2={x(TU_CHOI1)} y1={a} y2={b} />)}<Chu c="dam" x={x(TU_CHOI1)} y={209} g="middle">✕</Chu><Chu x={x(TU_CHOI1) + 12} y={209}>{NHAN.tuChoi}</Chu></>}
        {[[TU3, 0, 'start'], [TU_CHOI1, 4, 'end'], [LECH, -4, 'start'], [100, 0, 'middle'], [DUT, 0, 'end']].map(([v, d, g]) => <Chu key={v} x={x(v) + d} y={H - 24} g={g}>{num(v)}</Chu>)}
        <Chu x={W} y={H - 4} g="end">{NHAN.nhip}</Chu>
      </>
    );
  }
  const l = 44, mot = k.i === 0, x = mot ? thang(0, HET1, l, W - 6) : thang(DAU, NHIP, l, W - 6), y = mot ? thang(0, 2100, H - 44, 40) : thang(1840, 2030, H - 44, 40);
  const cat = (ds) => (mot ? ds : ds.slice(DAU - 1)), gia = (n) => DUONG_GIA[Math.min(n, NHIP) - 1][1];
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.gia}</Chu>
      <Luoi y={y} vach={mot ? [0, 500, 1000, 1500, 2000] : [1850, 1900, 1950, 2000]} l={l} W={W} fmt={(v) => num(v)} />
      <Duong ds={cat(DUONG_GIA)} x={x} y={y} den={k.nhip} />
      <Duong ds={cat(TB)} x={x} y={y} den={k.nhip} c="dash" />
      {mot && k.nhip >= MUA && <><circle class="dot" cx={x(MUA)} cy={y(gia(MUA))} r="6.5" /><Chu c="dam" x={x(MUA) - 4} y={y(gia(MUA)) + 24}>{NHAN.mua}</Chu></>}
      {mot && k.nhip >= BAN && <><circle class="dot" cx={x(BAN)} cy={y(gia(BAN))} r="6.5" /><Chu c="dam" x={x(BAN) + 4} y={y(gia(BAN)) + 24}>{NHAN.ban}</Chu></>}
      {mot && k.nhip >= 14 && <Chu x={x(12)} y={y(TB[11][1]) + 22}>{NHAN.tb}</Chu>}
      {!mot && k.nhip >= DUT && <><line class="grid" x1={x(DUT)} x2={x(DUT)} y1={40} y2={H - 44} /><circle class="dot" cx={x(DUT - 1)} cy={y(TB[DUT - 2][1])} r="6.5" /><Chu c="dam" x={x(DUT) + 8} y={58}>{NHAN.treo}</Chu></>}
      {!mot && k.nhip >= 60 && <Chu x={x(DAU) + 4} y={y(1937)}>{NHAN.tb}</Chu>}
      {(mot ? [1, 10, BAN, HET1] : [DAU, DUT, 200, NHIP]).map((v, j) => <Chu key={v} x={x(v)} y={H - 24} g={j === 3 ? 'end' : 'middle'}>{num(v)}</Chu>)}
      <Chu x={W} y={H - 4} g="end">{NHAN.nhip}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
