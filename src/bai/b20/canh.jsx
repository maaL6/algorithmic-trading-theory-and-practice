import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signedPct } from '../../core/format.js';
import { rong } from './mo-phong.js';
import { BTC, GIA, GIAY, HAI, ketQua, khung, SO_LUOT } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 304, CAO = 78, DAT = 124;
const Tien = ({ x, y }) => <g><circle class="dot" cx={x} cy={y} r="20" /><text class="toi nho" x={x} y={y + 5} text-anchor="middle">{NHAN.tien}</text></g>;
const Hang = ({ x, y, ten }) => <g><rect class="b20-hang" x={x - 22} y={y - 16} width={44} height={32} /><text class="dam nho" x={x} y={y + 5} text-anchor="middle">{ten}</text></g>;

function HaiNoi({ k, W }) {
  const btc = k.i === 1, gia = GIA[btc ? 'btc' : 'hai'], BW = Math.min(104, W * 0.35), ten = btc ? NHAN.btc : NHAN.hai, hang = NHAN.hang[btc ? 'btc' : 'hai'];
  // Độ cao vẽ đúng tỷ lệ mức chênh: 50% là 60 điểm ảnh, nên 0,5% gần như bằng phẳng.
  const cao = 60 * (gia[1] / gia[0] - 1) * 2 * (btc ? k.len : 1), yP = DAT - cao, tam = [[BW / 2, DAT + CAO / 2], [W - BW / 2, yP + CAO / 2]];
  const di = (a, b, p, cong) => [giua(a[0], b[0], p), giua(a[1], b[1], p) + cong * Math.sin(Math.PI * p)];
  const daMua = k.mua === 1, daBan = k.ban === 1, h = di(tam[0], tam[1], k.hang, -34), v = di(tam[1], tam[0], k.tien, 34), chan = giua(BW, W - BW, 0.5);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.chenh(num((gia[1] / gia[0] - 1) * 100, btc ? 0 : 1))}</Chu>
      {[[0, DAT, 'start', 0, daMua, NHAN.mua], [W - BW, yP, 'end', 1, daBan, NHAN.ban]].map(([x, y, g, j, xong, lam]) => (
        <g key={j}>
          <rect class="khung" x={x + 1} y={y} width={BW - 2} height={CAO} />
          <Chu x={j ? W : 0} y={y - 30} g={g}>{ten[j]}</Chu><Chu c="to" x={j ? W : 0} y={y - 8} g={g}>{num(gia[j], 1)}</Chu>
          {xong && <Chu c="dam" x={x + BW / 2} y={y + CAO + 20} g="middle">{lam}</Chu>}
        </g>
      ))}
      {/* Mua là tiền đổi thành hàng, bán là hàng đổi thành tiền. Hàng đi đường trên, tiền về đường dưới. */}
      {!daMua && <Tien x={tam[0][0]} y={tam[0][1]} />}
      {daMua && !(btc && daBan) && <Hang x={h[0]} y={h[1]} ten={hang} />}
      {!btc && !daBan && <Hang x={tam[1][0]} y={tam[1][1]} ten={hang} />}
      {k.nay > 0 && <line class="net" x1={chan} x2={chan} y1={DAT + 6} y2={DAT + CAO + 22} style={{ opacity: k.nay, strokeWidth: 6 }} />}
      {daBan && <Tien x={v[0]} y={v[1]} />}
      <Chu x={0} y={H - 32} o={k.xong}>{btc ? NHAN.trenGiay : NHAN.sauPhi}</Chu><Chu c="to up" x={0} y={H - 8} o={k.xong}>{signedPct(rong(btc ? BTC : HAI), 1)}</Chu>
      <Chu x={W} y={H - 32} g="end" o={k.xong}>{NHAN.tienDau}</Chu><Chu c="to" x={W} y={H - 8} g="end" o={k.xong}>{btc ? NHAN.ket : NHAN.ve}</Chu>
    </>
  );
}

function ve(t, W) {
  const k = khung(t);
  if (k.i < 2) return <HaiNoi k={k} W={W} />;
  const a = ketQua(k.tau), x = thang(-0.008, 0.014, 4, W - 4), lo = a.filter((v) => v < 0).length;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.sau(k.tau < 90 ? NHAN.giay(num(k.tau)) : NHAN.phut(num(k.tau / 60)))}</Chu>
      {/* Mỗi chấm là một lượt, luôn nằm ở một độ cao riêng; giá chạy càng lâu thì chấm càng trôi xa. */}
      {a.map((v, j) => <circle key={j} class={`dot ${v < 0 ? 'down' : 'up'}`} cx={x(v)} cy={48 + ((j * 0.618034) % 1) * (H - 128)} r="4.5" style={{ strokeWidth: 1 }} />)}
      <line class="ref" x1={x(0)} x2={x(0)} y1={42} y2={H - 74} />
      <Chu c="tc" x={x(0)} y={H - 56} g="middle">0</Chu><Chu x={W} y={H - 56} g="end">{NHAN.truc}</Chu>
      <Chu c={`to ${lo ? 'down' : ''}`} x={0} y={H - 8}>{NHAN.lo(num(lo))}</Chu><Chu x={W} y={H - 8} g="end">{NHAN.tren(num(SO_LUOT))}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
