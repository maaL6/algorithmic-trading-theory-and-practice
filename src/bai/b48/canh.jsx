import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { num } from '../../core/format.js';
import { BANG, gop, LENH } from './mo-phong.js';
import { demDong, GIAY, khung } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 336, DAY = 306, TONG = BANG.reduce((s, d) => s + d.kl, 0);
function ve(t, W) {
  const k = khung(t), l = 58, x = thang(0, 2, l + 6, W - 16), y = thang(1082.6, 1081.4, 62, 176), v = thang(0, TONG, 0, 92), w = Math.min(12, (W - l) / 26);
  const hien = (j) => BANG[j].t <= k.gio, cham = k.i === 0 && BANG.some((d, j) => hien(j) && d.gia >= LENH), yen = k.w && k.p === 1, dong = yen ? gop(k.w) : [];
  return (
    <>
      <Chu c="dam" x={0} y={18}>{k.w ? NHAN.dong(num(k.w, k.w < 0.5 ? 2 : k.w < 1 ? 1 : 0)) : NHAN.that}</Chu>
      <Chu x={W} y={18} g="end">{yen ? NHAN.con(demDong(k.w)) : k.w ? '' : NHAN.lan(BANG.filter((_, j) => hien(j)).length)}</Chu>
      {[1081.5, 1082].map((g) => <g key={g}><line class="grid" x1={l} x2={W} y1={y(g)} y2={y(g)} /><Chu x={l - 8} y={y(g) + 5} g="end">{num(g, 1)}</Chu></g>)}
      <line class="ref" x1={l} x2={W} y1={y(LENH)} y2={y(LENH)} /><Chu c="tc" x={l - 8} y={y(LENH) + 5} g="end">{num(LENH, 1)}</Chu>
      <Chu c={cham ? 'dam' : ''} x={W} y={y(LENH) - 14} g="end">{cham ? NHAN.khop : yen ? NHAN.chuaCham : NHAN.lenh}</Chu>
      {/* Mười lần khớp thật ở lại làm bóng mờ, để thấy mức giá nào đã mất. */}
      {k.i > 0 && <g class="mo"><Duong c="ghost" ds={BANG.map((d) => [d.t, d.gia])} x={x} y={y} />{BANG.map((d) => <circle key={d.id} class="xam2" cx={x(d.t)} cy={y(d.gia)} r="4" />)}</g>}
      {k.i === 0 && <Duong ds={BANG.map((d) => [d.t, d.gia])} x={x} y={y} den={k.gio} />}
      {yen && dong.length > 1 && <Duong ds={dong.map((d) => [d.t, d.gia])} x={x} y={y} />}
      {k.diem.map((d, j) => hien(j) && <circle key={j} class="dot" cx={x(d.t)} cy={y(d.gia)} r={k.w ? 7 : 5.5} />)}
      {k.i === 1 && yen && <Chu c="mark-label dam" x={x(2) - 12} y={y(1082) + 22} g="end">{NHAN.giaCuoi(num(dong[0].gia, 1))}</Chu>}
      <Chu x={0} y={206}>{NHAN.kl}</Chu>
      <line class="grid" x1={l} x2={W} y1={DAY} y2={DAY} />
      {k.diem.map((d, j) => hien(j) && <rect key={j} class="trang" x={x(d.t) - w / 2} width={w} y={DAY - v(d.duoi + d.kl)} height={Math.max(1, v(d.kl) - 1)} />)}
      {k.i === 1 && yen && <Chu c="dam" x={x(2) - w} y={DAY - v(TONG) + 14} g="end">{NHAN.hopDong(num(dong[0].kl))}</Chu>}
      {[0, 1, 2].map((s) => <Chu key={s} x={s === 2 ? W : x(s)} y={H - 8} g={['start', 'middle', 'end'][s]}>{`11:29:${56 + s}`}</Chu>)}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
