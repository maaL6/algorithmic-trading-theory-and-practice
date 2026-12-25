import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num, pct } from '../../core/format.js';
import { CAN, MA } from './mo-phong.js';
import { DUA2, GIAY, khung, KIP_NHAT, NHAT_NHI } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 290, hang = (i) => 62 + i * 54;
function ve(t, W) {
  const k = khung(t), l = 34, x = thang(0, 400, l, W - 10), b = thang(0, 1, l, W - 52);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{[NHAN.motTin, NHAN.nhat, NHAN.kip(CAN)][k.i]}</Chu>
      {k.i === 0 && <Chu x={W} y={18} g="end">{NHAN.ms(num(k.ms))}</Chu>}
      {k.i === 0 && <><line class="ref" x1={x(CAN)} x2={x(CAN)} y1={38} y2={H - 26} /><Chu c="tc" x={x(CAN)} y={H - 8} g="middle">{NHAN.han(CAN)}</Chu></>}
      {MA.map((m, i) => {
        const toi = DUA2[i], xong = k.ms >= toi, y = hang(i);
        return (
          <g key={m}>
            <Chu c="dam" x={0} y={y + 5}>{m}</Chu>
            {k.i === 0 ? <><line class="grid" x1={l} x2={W} y1={y} y2={y} /><rect class={xong ? 'trang' : 'xam2'} x={l} width={x(Math.min(k.ms, toi, 400)) - l} y={y - 2} height={4} /><circle class="dot" cx={x(Math.min(k.ms, toi, 400))} cy={y} r="7" /></>
              : <><rect class={i === (k.i === 1 ? NHAT_NHI : KIP_NHAT) ? 'trang' : 'xam2'} x={l} width={b(k.thanh[i]) - l} y={y - 14} height={28} /><Chu c="dam" x={b(k.thanh[i]) + 8} y={y + 5}>{pct(k.thanh[i])}</Chu></>}
          </g>
        );
      })}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
