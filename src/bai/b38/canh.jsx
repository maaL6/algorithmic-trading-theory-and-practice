import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed } from '../../core/format.js';
import { HEN, SO_LOC, SO_PHIEN, tong } from './mo-phong.js';
import { BO, DIEM, GIAY, HAY, khung, KQ, LENH, LOC } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 336, DAY = 156, OC = 7, mau = (x) => (x < 0 ? 'down' : 'up'), s1 = (x) => signed(x, 1);
function ve(t, W) {
  const k = khung(t), b = W / SO_PHIEN, x = (n) => n * b, y = thang(2, -2, 40, giua(140, 250, k.to)), giua2 = x(HEN), yLoc = (n) => 176 + n * OC;
  const dai = Math.max(...DIEM.map(Math.abs)), o = thang(-dai, dai, giua2 + 24, W - 44);
  const hien = (n) => k.moc[n] > 0, lo = tong(LENH.slice(0, Math.min(k.nay, HEN)));
  // Một dải lọc: ô đặc là lệnh được giữ, chỗ trống là lệnh bị bỏ.
  const daiLoc = (m, tu, den, y0, c, cao) => m.slice(tu, den).map((giu, j) => <rect key={j} class={giu ? c : 'o'} x={x(tu + j) + 0.75} width={b - 1.5} y={giu ? y0 : y0 + cao / 2 - 0.75} height={giu ? cao : 1.5} />);
  const so = (x0, g, ten, v, v2) => <><Chu x={x0} y={DAY + 52} g={g}>{ten}</Chu><Chu x={x0} y={DAY + 86} g={g}>{NHAN.khong}</Chu><Chu c={`to ${mau(v)}`} x={x0} y={DAY + 110} g={g}>{s1(v)}</Chu><Chu x={x0} y={DAY + 140} g={g}>{NHAN.co}</Chu><Chu c={`to ${mau(v2)}`} x={x0} y={DAY + 164} g={g}>{s1(v2)}</Chu></>;
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.dau[k.i]}</Chu>
      <line class="cross" x1={0} x2={W} y1={y(0)} y2={y(0)} />
      <line class="mark" x1={giua2} x2={giua2} y1={32} y2={giua(DAY - 12, 250, k.to)} />
      {k.i < 2 && <Chu x={(giua2 + W) / 2} y={y(0) - 10} g="middle">{NHAN.chuaChay}</Chu>}
      {LENH.map((v, n) => { const p = k.moc[n], bo = !LOC[n], cao = Math.max(1, Math.abs(y(v) - y(0)) * p), r = { x: x(n) + 0.75, width: b - 1.5, y: v < 0 ? y(0) : y(0) - cao, height: cao }; return hien(n) && (
        <g key={n}>{bo && k.che > 0 && <rect class="o" {...r} />}<rect class={mau(v)} {...r} style={{ opacity: bo ? 1 - k.che : 1 }} /></g>); })}
      {k.i === 0 && <><Chu x={0} y={H - 44}>{NHAN.tong}</Chu><Chu c={`to ${mau(lo)}`} x={0} y={H - 16}>{NHAN.trieu(s1(lo))}</Chu><Chu x={W} y={H - 16} g="end" o={k.nay >= HEN ? 1 : 0}>{NHAN.thua}</Chu></>}
      {k.i === 1 && BO.map((m, n) => n < k.do && (n !== HAY || k.bay === 0) && (
        <g key={n} style={{ opacity: k.do === SO_LOC && n !== HAY ? 0.6 : 1 }}>{daiLoc(m, 0, HEN, yLoc(n), n === HAY && k.do === SO_LOC ? 'trang' : 'xam2', OC - 2)}
          <rect class={mau(DIEM[n])} x={Math.min(o(0), o(DIEM[n]))} width={Math.abs(o(DIEM[n]) - o(0))} y={yLoc(n)} height={OC - 2} /></g>))}
      {k.i === 1 && k.do > 0 && <line class="cross" x1={o(0)} x2={o(0)} y1={yLoc(0) - 3} y2={yLoc(SO_LOC)} />}
      {k.bay > 0 && k.i === 1 && <><rect class="up" x={o(0)} width={o(DIEM[HAY]) - o(0)} y={yLoc(HAY)} height={OC - 2} /><Chu c="dam up" x={W} y={yLoc(HAY) + 8} g="end">{s1(DIEM[HAY])}</Chu></>}
      {k.bay > 0 && daiLoc(LOC, 0, k.i === 1 ? HEN : k.nay, giua(yLoc(HAY), DAY - 8, k.bay), 'trang', giua(OC - 2, 10, k.bay))}
      {k.i === 1 && <Chu x={0} y={H - 5}>{NHAN.moiDai}</Chu>}
      {k.i === 2 && <>{so(0, 'start', NHAN.daThay(num(HEN)), KQ.dau, KQ.dauLoc)}{k.kq > 0 && <g style={{ opacity: k.kq }}>{so(giua2 + 10, 'start', NHAN.moi(num(SO_PHIEN - HEN)), KQ.sau, KQ.sauLoc)}</g>}</>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
