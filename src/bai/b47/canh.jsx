import { Chu, Duong, Luoi, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signedPct } from '../../core/format.js';
import { LUAT, NAC, SO_SAP, TIN } from './mo-phong.js';
import { CACH, GIAY, khung, KQ, mieng, NHAN_VAO, nghin, VON } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 306, DAY = 246, CAO = 13;
function Chong({ k, c, x, w, W }) {
  const beta = KQ[c].duong[k.n], m = mieng(beta), s = TIN[k.n], nhan = NHAN_VAO[c][k.n], bay = k.bay > 0, y = (j) => DAY - (j + 1) * CAO;
  const p = k.bay, ngoai = c === 'het' ? x : x + w; // miếng bị từ chối trượt ra ngoài
  return (
    <g>
      <Chu c="dam" x={x} y={18}>{NHAN.cach[c]}</Chu>
      {Array.from({ length: m }, (_, j) => !(bay && nhan && s < 0 && j === m - 1) && <rect key={j} class={j < mieng(1) ? 'xam2' : 'trang'} x={x} width={w} y={y(j) + 1} height={CAO - 2} />)}
      {bay && s > 0 && (nhan ? <rect class="trang" x={x} width={w} y={giua(36, y(m), p) + 1} height={CAO - 2} /> : <rect class="vien" x={giua(x, Math.min(ngoai + 6, W - 10), Math.max(0, p * 2 - 1))} width={w * (1 - Math.max(0, p * 2 - 1))} y={giua(36, y(m) - 8, Math.min(1, p * 2))} height={CAO - 2} />)}
      {bay && s < 0 && nhan && <rect class="xam2" x={x} width={w} y={giua(y(m - 1), 36, p) + 1} height={CAO - 2} style={{ opacity: 1 - p }} />}
      {c === 'hep' && LUAT.hep.map((v) => <g key={v}><line class="ref" x1={x - 6} x2={x + w + 6} y1={DAY - (v / NAC) * CAO} y2={DAY - (v / NAC) * CAO} /><Chu c="tc" x={x + w + 10} y={DAY - (v / NAC) * CAO + 5}>{num(v, 1)}</Chu></g>)}
      <Chu c="to" x={x} y={DAY + 26}>{NHAN.beta(num(beta, 1))}</Chu>
      <Chu x={x} y={DAY + 50}>{NHAN.trieu(num(VON[c][k.n][1], 1))}</Chu>
    </g>
  );
}

function ve(t, W) {
  const k = khung(t);
  if (k.i === 0) {
    const w = Math.min(110, W * 0.33);
    return (
      <>
        <Chong k={k} c="het" x={0} w={w} W={W} /><Chong k={k} c="hep" x={W * 0.52} w={w} W={W} />
      </>
    );
  }
  if (k.i === 1) {
    const l = 34, dai = TIN.length + SO_SAP, x = thang(0, dai, l, W - 44), y = thang(60, 105, H - 40, 44), het = k.ngay === dai;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.von}</Chu>
        <Luoi y={y} vach={[60, 80, 100]} l={l} W={W} fmt={(v) => num(v)} />
        <rect class="xam" x={x(TIN.length)} width={x(dai) - x(TIN.length)} y={36} height={H - 76} style={{ opacity: 0.45 }} />
        <Chu x={(x(0) + x(TIN.length)) / 2} y={H - 14} g="middle">{NHAN.em}</Chu><Chu c="dam" x={W} y={H - 14} g="end">{NHAN.sap}</Chu>
        {CACH.map((c) => <Duong key={c} ds={VON[c]} x={x} y={y} den={k.ngay} dau />)}
        {het && CACH.map((c) => <g key={c}><Chu c="dam" x={W} y={y(VON[c][dai][1]) + 5} g="end">{num(VON[c][dai][1], 1)}</Chu><Chu x={x(TIN.length) - 8} y={y(VON[c][dai][1]) + 5} g="end">{NHAN.voi(num(KQ[c].beta, 1))}</Chu></g>)}
      </>
    );
  }
  const n = nghin(), a = 56, b = W - 62, x = thang(0, 1, a, b), y = thang(-0.25, 0.1, H - 34, 62), het = k.sang === 1;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.giua}</Chu>
      <line class="ref" x1={a} x2={b} y1={y(0)} y2={y(0)} />
      {[[0, NHAN.em, 'start', 0], [1, NHAN.coSap, 'end', W]].map(([v, ten, g, tx]) => <g key={v}><line class="grid" x1={x(v)} x2={x(v)} y1={50} y2={H - 26} /><Chu x={tx} y={H - 6} g={g}>{ten}</Chu></g>)}
      {CACH.map((c) => (
        <g key={c}>
          <circle class="dot" cx={x(0)} cy={y(n[c].em)} r="6" />
          <Duong ds={[[0, n[c].em], [1, n[c].co]]} x={x} y={y} den={k.sang} c={c === 'het' ? '' : 'dash'} dau />
          <Chu c="dam up" x={0} y={y(n[c].em) + (c === 'het' ? -1 : 11)} o={k.hien}>{signedPct(n[c].em, 1)}</Chu>
          {het && <><Chu c="dam down" x={W} y={y(n[c].co) + 5} g="end">{signedPct(n[c].co, 1)}</Chu></>}
        </g>
      ))}
      {het && <><Chu c="dam" x={x(0.7)} y={y(giua(n.hep.em, n.hep.co, 0.7)) - 14}>{NHAN.cach.hep}</Chu><Chu c="dam" x={x(0.62)} y={y(giua(n.het.em, n.het.co, 0.62)) + 24} g="end">{NHAN.cach.het}</Chu></>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu, ve });
