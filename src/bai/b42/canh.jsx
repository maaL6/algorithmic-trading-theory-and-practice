import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { MUON } from './mo-phong.js';
import { BANG, GIAY, khung, LAT, LO, MUA_DAU, PHI, S, THIEU } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 324, tr = (x) => num(x / 1e6, 1);
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const x = thang(0, 8e6, 0, (W - 20) / 2 - 34), g = (W + 20) / 2, mot = (v, x0, p) => <><rect class="trang" x={x0} width={x(v) * p} height={18} y={0} />{p === 1 && <Chu c="dam" x={x0 + x(v) + 6} y={15}>{tr(v)}</Chu>}</>;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.len}</Chu><Chu c="dam" x={g} y={18} o={k.xuong ? 1 : 0}>{NHAN.xuong}</Chu>
        {BANG.map((b, i) => <g key={b.c} transform={`translate(0 ${46 + i * 64})`}><Chu x={0} y={12}>{NHAN.cach[b.c]}</Chu><g transform="translate(0 20)">{mot(b.len, 0, k.len)}{k.xuong > 0 && mot(b.xuong, g, k.xuong)}</g></g>)}
      </>
    );
  }
  const l = 44, x = thang(0, MUON, l, W - 2), day = H - 82, y = thang(0, 800, day, 58), tong = S.delay + S.trading * k.lat[LAT.length - 1] + S.opportunity * k.lo + S.fee * k.phi, r = (a) => ({ x: x(a.tu) + 1, width: x(a.tu + a.kl) - x(a.tu) - 2 });
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.truc}</Chu>
      {(k.i === 0 ? k.lat[LAT.length - 1] === 1 : k.phi === 1) && <Chu c="to down" x={W} y={20} g="end">{NHAN.trieu(tr(tong))}</Chu>}
      {[0, 400, 800].map((v) => <g key={v}><line class="grid" x1={l} x2={W} y1={y(v)} y2={y(v)} /><Chu x={l - 8} y={y(v) + 5} g="end">{v ? `+${v}` : '0'}</Chu></g>)}
      {LAT.map((a, j) => k.lat[j] > 0 && <g key={j}><rect class="xam2" {...r(a)} y={y(MUA_DAU * k.lat[j])} height={day - y(MUA_DAU * k.lat[j])} /><rect class="trang" {...r(a)} y={y(a.them * k.lat[j])} height={y(MUA_DAU * k.lat[j]) - y(a.them * k.lat[j])} /></g>)}
      {k.lo > 0 && <rect class="down" x={x(MUON - THIEU) + 1} width={x(THIEU) - x(0) - 2} y={y(LO * k.lo)} height={day - y(LO * k.lo)} />}
      {k.phi > 0 && <rect class="xam" x={x(0) + 1} width={x(S.kl) - x(0) - 2} y={day + 2} height={(y(0) - y(PHI)) * k.phi} />}
      {k.lo === 1 && <Chu c="dam" x={x(MUON - THIEU / 2)} y={y(LO) - 8} g="middle">{tr(S.opportunity)}</Chu>}
      {k.phi === 1 && <Chu c="dam" x={x(S.kl / 2)} y={day + 24} g="middle">{NHAN.phi(tr(S.fee))}</Chu>}
      <Chu x={l} y={H - 4}>{k.i ? NHAN.daMua(num(S.kl)) : NHAN.chuGiai}</Chu>
      {k.i > 0 && <Chu x={W} y={H - 4} g="end">{NHAN.thieu(num(THIEU))}</Chu>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
