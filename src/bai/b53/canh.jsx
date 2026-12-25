import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed } from '../../core/format.js';
import { LUOT } from './mo-phong.js';
import { DOC, duong, GIAY, khung, TIN } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 330, CAO = 92, TAM = 30 + CAO / 2;
const Hop = ({ x, w, ten, so, c }) => <><Chu x={x + w / 2} y={18} g="middle">{ten}</Chu><rect class={c} x={x + 1} y={30} width={w - 2} height={CAO} /><text class="b53-so" x={x + w / 2} y={TAM + 14} text-anchor="middle">{so ? signed(so) : num(0)}</text></>;
function ve(t, W) {
  const k = khung(t), w = Math.min(150, W * 0.32), a = w, b = W - w, l = 34, x = thang(0, LUOT, l, W - 8), y = thang(2, -2, 178, H - 34), pw = 54;
  const L = k.lenh, xL = L && giua(a + 4, L.hut ? (a + b - pw) / 2 : b - pw - 4, L.p), xong = L && L.p === 1, tin = k.hoi > 0 && k.hoi < 2;
  const xT = giua(a + 16, b - 16, k.hoi < 1 ? k.hoi : 2 - k.hoi);
  return (
    <>
      <Hop x={0} w={w} ten={NHAN.nghi} so={k.nghi} c="vien" /><Hop x={b} w={w} ten={NHAN.that} so={k.that} c="khung" />
      <line class="net mo" x1={a} x2={b} y1={TAM} y2={TAM} />
      {L && L.p > 0 && !(xong && !L.hut) && <g transform={`translate(${xL} ${TAM - 15})`}><rect class={xong ? 'den' : 'trang'} width={pw} height={30} />{xong && <rect class="vien" width={pw} height={30} />}<Chu c={xong ? '' : 'toi'} x={pw / 2} y={20} g="middle">{L.huong > 0 ? NHAN.mua : NHAN.ban}</Chu></g>}
      {L?.hut && xong && <Chu c="dam" x={(a + b) / 2} y={TAM + 38} g="middle">{NHAN.hut}</Chu>}
      {k.i === 2 && <Chu x={(a + b) / 2} y={TAM - 28} g="middle">{NHAN.hoi}</Chu>}
      {tin && <><circle class="dot" cx={xT} cy={TAM} r="15" /><Chu c="toi" x={xT} y={TAM + 5} g="middle">{k.hoi < 1 ? '?' : num(k.that)}</Chu></>}
      {k.i > 0 && !tin && <Chu c="dam" x={(a + b) / 2} y={TAM + 38} g="middle">{k.nghi === k.that ? NHAN.khop : NHAN.lech}</Chu>}
      <Chu x={0} y={158}>{NHAN.truc}</Chu><Chu x={W} y={158} g="end">{NHAN.luot(Math.floor(k.luot + 1e-9), LUOT)}</Chu>
      {[2, 1, -1, -2].map((v) => <g key={v}><line class="grid" x1={l} x2={W} y1={y(v)} y2={y(v)} /><Chu x={l - 8} y={y(v) + 5} g="end">{signed(v)}</Chu></g>)}
      <line class="ref" x1={l} x2={W} y1={y(0)} y2={y(0)} /><Chu c="tc" x={l - 8} y={y(0) + 5} g="end">0</Chu>
      <Duong bac ds={duong(k.i === 2 ? DOC : TIN)} x={x} y={y} den={k.luot} dau />
      <Chu c="tc" x={W} y={H - 8} g="end">{NHAN.vach}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
