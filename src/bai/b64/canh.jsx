import { Chu, Cot, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct, signed } from '../../core/format.js';
import { CAT, PHI } from './mo-phong.js';
import { BANG, CAN, DAI, DAI_MAU, DUOC, DUONG_CAN, GIAY, khung, LUOT, MAT, MAU_THANG, MAU_THUA, THUC, TP } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 310, l = 34;
const Muc = ({ y, W, v, tu = l }) => <><line class={v ? 'net mo' : 'grid'} x1={tu} x2={W} y1={y(v)} y2={y(v)} /><Chu c={v ? 'dam' : ''} x={tu - 8} y={y(v) + 5} g="end">{v ? signed(v) : '0'}</Chu></>;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const x = thang(3, 10, 44, W - 26), y = thang(0.2, 0.7, H - 52, 46), thuc = BANG.map((b) => [b.tp, b.thuc]), xong = k.tp >= 10;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.truc}</Chu>
        {[0.2, 0.4, 0.6].map((v) => <g key={v}><line class="grid" x1={44} x2={W} y1={y(v)} y2={y(v)} /><Chu x={36} y={y(v) + 5} g="end">{pct(v)}</Chu></g>)}
        {BANG.map((b) => <Chu key={b.tp} x={x(b.tp)} y={H - 30} g="middle">{b.tp}</Chu>)}
        <Chu x={W / 2} y={H - 6} g="middle">{NHAN.trucX}</Chu>
        <Duong ds={DUONG_CAN} x={x} y={y} den={k.tp} c="tc" />
        <Duong ds={thuc} x={x} y={y} den={k.tp} />
        {BANG.filter((b) => b.tp <= k.tp).map((b) => <g key={b.tp}><line class="net mo" x1={x(b.tp)} x2={x(b.tp)} y1={y(b.can)} y2={y(b.thuc)} /><circle class="dot tc" cx={x(b.tp)} cy={y(b.can)} r="6" /><circle class="dot" cx={x(b.tp)} cy={y(b.thuc)} r="6" /></g>)}
        <Chu c="tc" x={x(5) + 10} y={y(0.5) - 12} o={k.tp > 5 ? 1 : 0}>{NHAN.can}</Chu>
        <Chu c="dam" x={x(5) - 4} y={y(BANG[2].thuc) + 28} o={xong ? 1 : 0} g="middle">{NHAN.thuc}</Chu>
      </>
    );
  }
  const y = thang(5, -5, 40, H - 30);
  if (k.i === 0) {
    const xb = W - Math.min(150, W * 0.38), x = thang(0, DAI_MAU, l, xb - 14), w = Math.min(46, (W - xb) / 2 - 8), x1 = xb + (W - xb) * 0.25, x2 = xb + (W - xb) * 0.75, xong = k.den >= DAI_MAU;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.motLan}</Chu>
        {[TP, 0, -CAT].map((v) => <Muc key={v} y={y} W={xb - 8} v={v} />)}
        <Duong ds={MAU_THANG.ds} x={x} y={y} den={k.den} dau /><Duong ds={MAU_THUA.ds} x={x} y={y} den={k.den} dau />
        {xong && <>
          <line class="grid" x1={xb} x2={W} y1={y(0)} y2={y(0)} />
          <Cot x={x1} w={w} y={y} b={DUOC} c="up" /><Cot x={x1} w={w} y={y} a={DUOC} b={TP} c="xam2" o={1 - k.phi * 0.55} />
          <Cot x={x2} w={w} y={y} b={-CAT} c="down" />{k.phi > 0 && <Cot x={x2} w={w} y={y} a={-CAT} b={-CAT - PHI * k.phi} c="down" />}
          {k.phi === 1 && <><Chu c="to up" x={x1} y={y(0) + 24} g="middle">{signed(DUOC)}</Chu><Chu c="to down" x={x2} y={y(0) - 10} g="middle">{signed(MAT)}</Chu></>}
          {k.phi > 0 && <Chu x={x1} y={y(TP) - 9} g="middle">{NHAN.phi(PHI)}</Chu>}
        </>}
        <Chu x={l} y={H - 6}>{NHAN.truPhi}</Chu>
      </>
    );
  }
  const x = thang(0, DAI, l, W - 10);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.nhieuLan(LUOT.length)}</Chu>
      {[TP, 0, -CAT].map((v) => <Muc key={v} y={y} W={W} v={v} />)}
      {LUOT.map((v, j) => <Duong key={j} ds={v.ds} x={x} y={y} den={k.den} c="ghost" />)}
      {LUOT.map((v, j) => v.dai <= k.den && <circle key={j} class={`dot ${v.thang ? 'up' : 'down'}`} cx={x(v.dai)} cy={y(v.thang ? TP : -CAT)} r="6" />)}
      <Chu c="dam up" x={W} y={y(TP) - 12} g="end">{NHAN.thang(k.thang)}</Chu>
      <Chu c="dam down" x={W} y={y(-CAT) + 24} g="end">{NHAN.thua(k.thua)}</Chu>
      <Chu c="dam" x={l} y={H - 6} o={k.tong}>{NHAN.tong(pct(CAN), pct(THUC))}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
