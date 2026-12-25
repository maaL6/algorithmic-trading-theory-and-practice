import { Chu, Cot, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed } from '../../core/format.js';
import { BANG, NGUON_HAI, TRAN } from './mo-phong.js';
import { GIAY, GO, khung, LENH, LENH_DUNG } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 340;
function ve(t, W) {
  const k = khung(t), l = 50, x = thang(0, 15, l + 8, W - 10), y = thang(1300, 1120, 48, 196), v = thang(100, -100, 222, 316), w = Math.min(22, (W - l) / 18);
  const lenh = k.i < 2 ? LENH : LENH_DUNG, sai = BANG[GO].gia, that = NGUON_HAI[BANG[GO].that][0], xg = x(GO), mo = k.soi ? 1 - 0.65 * k.soi : 1;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.gia}</Chu>
      {(k.i < 2 || k.chay > 0) && <Chu c={`to ${k.tong > 0.05 ? 'up' : k.tong < -0.05 ? 'down' : ''}`} x={W} y={22} g="end">{NHAN.diem(signed(k.tong, 1))}</Chu>}
      {[1120, 1160, 1200, 1240].map((g) => <g key={g}><line class="grid" x1={l} x2={W} y1={y(g)} y2={y(g)} /><Chu x={l - 8} y={y(g) + 5} g="end">{num(g)}</Chu></g>)}
      <line class="ref" x1={l} x2={W} y1={y(TRAN)} y2={y(TRAN)} /><Chu c="tc" x={l + 4} y={y(TRAN) - 7}>{NHAN.tran(num(TRAN))}</Chu>
      <g style={{ opacity: mo }}>
        <Duong ds={k.diem.map((d) => [d.x, d.gia])} x={x} y={y} den={k.den} />
        {k.diem.map((d) => d.x <= k.den && <circle key={d.id} class="dot" cx={x(d.x)} cy={y(d.gia)} r="4.5" style={{ opacity: d.o }} />)}
      </g>
      {k.i === 1 && (
        <g style={{ opacity: k.soi }}>
          <circle class="dot" cx={xg} cy={y(sai)} r="7" /><Chu c="dam" x={xg - 12} y={y(sai) + 5} g="end">{NHAN.mua(num(sai, 1))}</Chu>
          {k.dung > 0 && <line class="mark" x1={xg} x2={xg} y1={y(sai) - 8} y2={y(giua(sai, that, k.dung))} />}
          {k.dung === 1 && <><circle class="dot" cx={xg} cy={y(that)} r="7" /><Chu c="dam" x={xg - 4} y={y(that) - 14} g="end">{NHAN.dung(num(that, 1))}</Chu></>}
        </g>
      )}
      <line class="grid" x1={l} x2={W} y1={v(0)} y2={v(0)} /><Chu x={l - 8} y={v(0) + 5} g="end">0</Chu>
      {(k.i < 2 || k.chay > 0) && lenh.map((n) => n.i + 1 <= k.chay + 1e-9 && (
        <g key={n.i} style={{ opacity: k.i === 1 && n.i !== GO ? mo : 1 }}>
          <Cot x={x(n.i)} w={w} y={v} b={n.lai} c={n.lai > 0 ? 'up' : 'down'} />
          {k.i === 1 && n.i === GO && <Chu c="dam up" x={x(n.i) - w / 2 - 6} y={v(n.lai / 2) + 5} g="end" o={k.soi}>{signed(n.lai, 1)}</Chu>}
        </g>))}
      <Chu x={0} y={H - 4}>{NHAN.cot}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
