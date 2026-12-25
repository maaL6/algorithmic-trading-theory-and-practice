import { Chu, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, signed, signedPct } from '../../core/format.js';
import { CACH, GIA, KHUNG, LENH, THUONG } from './mo-phong.js';
import { DAY_GIA, GIAY, khung } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 316, NEN = 112, DAY = H - 44;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const x = thang(-0.004, 0.024, 0, W - 58), xong = k.p === 1;
    return (
      <>
        <Chu c="dam" x={0} y={18}>{k.p > 0 ? NHAN.nghinNgay : NHAN.motNgay}</Chu>
        <line class="ref" x1={x(0)} x2={x(0)} y1={36} y2={H - 28} />
        <Chu c="tc" x={x(0)} y={H - 8} g="middle">VWAP</Chu><Chu x={W} y={H - 8} g="end">{NHAN.dat}</Chu>
        {k.dong.map((d, j) => {
          const y = 48 + j * 60;
          return (
            <g key={d.c} style={{ opacity: k.hien }}>
              <Chu x={x(0) + 10} y={y + 8}>{NHAN.cach[d.c]}</Chu>
              <rect class="xam" x={x(d.a)} width={Math.max(0, x(d.b) - x(d.a))} y={y + 18} height={14} />
              <circle class="dot" cx={x(d.cham)} cy={y + 25} r="7" />
              {(k.p === 0 || xong) && <Chu c="dam" x={W} y={y + 30} g="end">{signedPct(d.cham, 2)}</Chu>}
            </g>
          );
        })}
      </>
    );
  }
  const o = W / 5, w = o - 8, x = (j) => o * j + 4, cao = (v) => v * 0.5, yGia = (v) => NEN - v * 0.28, dinh = (j) => DAY - cao(THUONG[j]);
  const q = k.i ? CACH.kl : CACH.dau, lon = Math.max(...k.day), du = k.i ? k.day[4] === DAY_GIA.kl[4] : k.day[0] === DAY_GIA.dau[0];
  let chong = 0; // năm miếng xếp thành một khối trước khi tách ra
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.day}</Chu>
      {du && <Chu c="to" x={W} y={20} g="end">{signed(lon)}</Chu>}
      {k.i === 1 && <><line class="mark" x1={x(0)} x2={W - 4} y1={yGia(DAY_GIA.dau[0])} y2={yGia(DAY_GIA.dau[0])} /><Chu x={W - 4} y={yGia(DAY_GIA.dau[0]) - 5} g="end" o={k.tach}>{NHAN.don(signed(DAY_GIA.dau[0]))}</Chu></>}
      <line class="ref" x1={0} x2={W} y1={NEN} y2={NEN} /><Chu c="tc" x={W} y={NEN + 18} g="end">{num(GIA)}</Chu>
      {k.day.map((v, j) => v > 0 && <g key={j}><rect class="xam" x={x(j)} width={w} y={yGia(v)} height={NEN - yGia(v)} /><rect class="trang" x={x(j)} width={w} y={yGia(v) - 3} height={4} /></g>)}
      {THUONG.map((v, j) => <g key={j}><rect class="xam" x={x(j)} width={w} y={dinh(j)} height={cao(v)} /><Chu c="nho" x={x(j) + w / 2} y={DAY + 17} g="middle">{KHUNG[j].split(' ')[0]}</Chu></g>)}
      {q.map((v, j) => {
        if (!v) return null;
        const h = cao(v), yKhoi = dinh(0) - cao(LENH) - 22 * k.nhac + chong; chong += h;
        const yRieng = dinh(j) - h - 22 * k.nhac;
        return <rect key={j} class="trang" x={giua(x(0), x(j), k.tach)} width={w} y={giua(yKhoi, yRieng, k.tach)} height={h} />;
      })}
      <Chu x={0} y={H - 6}>{NHAN.chuGiai}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu, ve });
