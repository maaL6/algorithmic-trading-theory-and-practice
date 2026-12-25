import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed } from '../../core/format.js';
import { GIUA, PHI, PHUT } from './mo-phong.js';
import { GIAY, khung, motVong, so, XA } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 300;
function MotChieu({ k, W }) {
  const p = so().chieu, phut = Math.floor(k.phut), het = k.phut === PHUT, tong = p.dau.ho[phut] + p.dau.treo[phut], om = p.dau.om[phut];
  const x = thang(0, PHUT, 0, W - 8), y = thang(0, 25, 152, 58), o = thang(0, -30, 188, 284), rong = (W - 8) / 60;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.chieu}</Chu>
      <Chu c={`to ${tong < 0 ? 'down' : ''}`} x={W} y={20} g="end">{NHAN.diem(signed(tong, 0))}</Chu>
      <line class="grid" x1={0} x2={W} y1={y(0)} y2={y(0)} />
      <Chu x={0} y={y(0) - 26}>{NHAN.mid}</Chu>
      <Duong ds={p.dau.gia.map((v, i) => [i, v])} x={x} y={y} den={k.phut} dau />
      {het && <Chu c="dam up" x={W} y={y(p.gia) + 34} g="end">{signed(p.gia, 1)}</Chu>}
      <line class="grid" x1={0} x2={W} y1={o(0)} y2={o(0)} />
      {Array.from({ length: 60 }, (_, j) => { const m = (j + 1) * 4; return m <= phut && p.dau.om[m] < 0 && <rect key={j} class="xam2" x={x(m - 4) + 0.5} width={rong - 1} y={o(0)} height={o(p.dau.om[m]) - o(0)} />; })}
      <Chu x={0} y={H - 30}>{NHAN.giu}</Chu><Chu c="dam" x={0} y={H - 10}>{om ? NHAN.short(num(-om)) : '0'}</Chu>
    </>
  );
}

function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) return <MotChieu k={k} W={W} />;
  const p = Math.min(W * 0.54, 380), giuaY = 148, y = (d) => giuaY - (d / XA) * 62, tb = k.i ? so().sat : so().xa, tam = k.phi === 1;
  const c1 = p + 14, cw = Math.min(84, (W - p - 64) / 2), c2 = c1 + cw + 4, day = y(-k.d), hoa = day - (y(0) - y(PHI)), lai = k.con > 0;
  const kx = (j) => (k.i ? p - 6 - (5 - j) * Math.min(22, (p - 122) / 5) : p - (j ? 18 : 48));
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.cach(num(k.d, 1))}</Chu>
      <line class="ref" x1={0} x2={p} y1={giuaY} y2={giuaY} />
      {k.d > 0.35 && <Chu c="tc" x={0} y={giuaY - 7} o={Math.min(1, (k.d - 0.35) * 8)}>{NHAN.mid} {num(GIUA)}</Chu>}
      <line class="net" x1={0} x2={p} y1={y(k.d)} y2={y(k.d)} /><Chu c="dam" x={0} y={y(k.d) - 9}>{NHAN.ban(num(GIUA + k.d, 1))}</Chu>
      <line class="net" x1={0} x2={p} y1={y(-k.d)} y2={y(-k.d)} /><Chu c="dam" x={0} y={y(-k.d) + 20}>{NHAN.mua(num(GIUA - k.d, 1))}</Chu>
      <Chu x={p} y={46} g="end">{NHAN.khachMua}</Chu><Chu x={p} y={H - 46} g="end">{NHAN.khachBan}</Chu>
      {/* Người mua đi từ trên xuống lệnh bán của bạn, người bán đi từ dưới lên lệnh mua. */}
      {k.khach.map((v, j) => v > 0 && <circle key={j} class="dot" cx={kx(j)} cy={giua(j % 2 ? 244 : 56, y(j % 2 ? -k.d : k.d), v)} r="5.5" />)}
      {k.cot > 0 && <><rect class="trang" x={c1} width={cw} y={day - (day - y(k.d)) * k.cot} height={(day - y(k.d)) * k.cot} /><Chu c="nho" x={c1 + cw / 2} y={H - 66} g="middle">spread</Chu></>}
      {k.phi > 0 && <><rect class="xam2" x={c2} width={cw} y={day - (day - hoa) * k.phi} height={(day - hoa) * k.phi} /><Chu c="nho" x={c2 + cw / 2} y={H - 66} g="middle">{NHAN.phi}</Chu></>}
      {tam && <><rect class={lai ? 'up' : 'down'} x={c2} width={cw} y={Math.min(hoa, y(k.d))} height={Math.abs(hoa - y(k.d))} /><Chu c={`dam ${lai ? 'up' : 'down'}`} x={c2 + cw + 5} y={(hoa + y(k.d)) / 2 + 5}>{signed(motVong(k.d), 2)}</Chu></>}
      {tam && <><Chu x={0} y={H - 10}>{NHAN.khop(num(tb.khop))}</Chu><Chu c={`to ${tb.tong > 0 ? 'up' : 'down'}`} x={W} y={H - 8} g="end">{NHAN.diem(signed(tb.tong, 1))}</Chu></>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu, ve });
