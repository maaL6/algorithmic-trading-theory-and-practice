import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, pct } from '../../core/format.js';
import { hoa } from './mo-phong.js';
import { D, DUOC, GIA, GIAY, khung, LAN, M, MAT, O } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 300, CAO = 30;
// Một con đường từ D tới O, điểm mua ở m chia nó thành phần có thể mất (đỏ) và phần có thể được (xanh).
const Duong = ({ x, y, m, mau, con = 1 }) => (
  <>
    <rect class="o" x={x(D)} width={x(O) - x(D)} y={y} height={CAO} />
    <rect class={mau ? 'down' : 'xam2'} x={x(D)} width={x(m) - x(D)} y={y} height={CAO} />
    {con > 0 && <rect class={mau ? 'up' : 'khung'} x={x(m)} width={(x(O) - x(m)) * con} y={y} height={CAO} />}
    <rect class="trang" x={x(m) - 2} width={4} y={y - 7} height={CAO + 14} />
  </>
);
function ve(t, W) {
  const k = khung(t), x = thang(D, O, 2, W - 2);
  if (k.i === 2) {
    return (
      <>
        <Chu c="dam" x={0} y={18}>{NHAN.can}</Chu>
        {k.hang.map((h, j) => {
          const y = giua(64 + Math.max(0, j - 1) * 84, 64 + j * 84, h.ra);
          return h.ra > 0 && (
            <g key={j} style={{ opacity: Math.min(1, h.ra * 1.5) }}>
              <Duong x={x} y={y} m={h.gia} mau />
              {h.ra === 1 && <><Chu c="dam" x={0} y={y - 12}>{NHAN.mua(num(Math.round(h.gia / 100) * 100))}</Chu><Chu c="to" x={W} y={y - 11} g="end">{pct(hoa(h.gia, O, D))}</Chu></>}
            </g>
          );
        })}
        <Chu x={0} y={H - 8}>{NHAN.matDo}</Chu><Chu x={W} y={H - 8} g="end">{NHAN.duocXanh}</Chu>
      </>
    );
  }
  const y = giua(96, 76, k.len), yM = y + 76, yD = y + 142, o = x(D + DUOC) - x(D);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{k.i ? NHAN.sauLan : NHAN.duong}</Chu>
      {k.i > 0 && <Chu c="to" x={W} y={20} g="end" o={k.kq}>{pct(LAN / (LAN + 1))}</Chu>}
      <Duong x={x} y={y} m={k.gia} mau={k.i === 1} con={k.con} />
      <Chu c="dam" x={x(k.gia)} y={y - 14} g={x(k.gia) > W - 60 ? 'end' : x(k.gia) < 60 ? 'start' : 'middle'}>{num(Math.round(k.gia / 100) * 100)}</Chu>
      <Chu x={0} y={y + CAO + 22}>{NHAN.doBe(num(D))}</Chu><Chu x={W} y={y + CAO + 22} g="end">{NHAN.thanh(num(O))}</Chu>
      {k.i === 0 && <><Chu c="to" x={0} y={y + CAO + 78} o={k.con}>{NHAN.daDi(pct(hoa(M, O, D)))}</Chu><Chu x={0} y={y + CAO + 102} o={k.con}>{NHAN.con(num(DUOC))}</Chu></>}
      {k.mat > 0 && <g transform={`translate(0 ${giua(y, yM, k.mat)})`}><rect class="down" x={x(D)} width={x(M) - x(D)} y={0} height={CAO} /></g>}
      {k.mat === 1 && <Chu c="toi" x={x(D) + 10} y={yM + 20}>{NHAN.motLan(num(MAT))}</Chu>}
      {k.duoc.map((p, j) => p > 0 && <rect key={j} class="up" x={giua(x(M), x(D) + j * o, p) + 1} width={o - 2} y={giua(y, yD, p)} height={CAO} />)}
      {k.duoc.map((p, j) => p === 1 && <Chu key={j} c="toi" x={x(D) + (j + 0.5) * o} y={yD + 20} g="middle">{num(DUOC / 1000)}</Chu>)}
      <Chu c="dam" x={0} y={yD + CAO + 24} o={k.kq}>{NHAN.hoaVon(LAN, num(DUOC))}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
