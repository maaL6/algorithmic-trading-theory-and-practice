import { Chu, Duong, taoCanh, thang } from '../../ui/canh-ve.jsx';
import { giua } from '../../core/nhip.js';
import { num, pct } from '../../core/format.js';
import { DAI_DOAN, SACH } from './mo-phong.js';
import { CUNG, GIAY, K, khung, nam, NHOM, noi, RONG, TEN, VON } from './canh.js';
import { chu, NHAN } from './canh-chu.js';

const H = 318, hang = (i) => 26 + i * 56, CAO = 24;
function ve(t, W) {
  const k = khung(t);
  if (k.i === 2) {
    const x = thang(0, DAI_DOAN - 1, 34, W - 6);
    return NHOM.map((kieu, j) => {
      const o = nam(kieu), y0 = 88 + j * 162, y = thang(0, 120, y0, y0 - 56), den = k.den[j], diem = (a) => a.map((v, i) => [i, v]);
      return den > 0 && (
        <g key={kieu}>
          <Chu c="dam" x={0} y={y0 - 70}>{NHAN.nhom[kieu]}</Chu>
          {den >= DAI_DOAN - 1 && <Chu c="to" x={W} y={y0 - 68} g="end">{NHAN.lo(pct(o.lo, 1))}</Chu>}
          {[K, -K].map((v) => <g key={v}><line class="ref" x1={34} x2={W} y1={y(v)} y2={y(v)} /><Chu c="tc" x={28} y={y(v) + 5} g="end">{num(Math.abs(v))}</Chu></g>)}
          <line class="grid" x1={34} x2={W} y1={y0} y2={y0} /><Chu x={28} y={y0 + 5} g="end">0</Chu>
          <Duong ds={diem(o.muon)} x={x} y={y} den={den} c="ghost" />
          <Duong ds={diem(o.giu)} x={x} y={y} den={den} />
          {o.cam.filter((c) => c <= den).map((c) => <circle key={c} class="dot" cx={x(c)} cy={y(o.muon[c])} r="5" />)}
        </g>
      );
    });
  }
  const vt = k.i ? CUNG : SACH, cho = noi(vt), x = thang(-40, 120, 2, W - 2), net = k.i ? RONG.cung : RONG.sach, day = hang(3) + 14;
  // Mỗi miếng là 10 hợp đồng: trắng là long, xám là short.
  const mieng = (a, b) => { const n = Math.abs(b - a) / 10, d = Math.sign(b - a) * 10; return Array.from({ length: n }, (_, j) => Math.min(a + d * j, a + d * (j + 1))); };
  return (
    <>
      <line class="grid" x1={x(0)} x2={x(0)} y1={8} y2={day + CAO + 6} />
      {TEN.map((c, i) => {
        const [a, b] = cho[i], v = vt[c], goc = mieng(0, v), dich = mieng(a, b), p = k.xuong[i];
        return (
          <g key={c}>
            <Chu c="dam" x={W} y={hang(i) + 17} g="end">{NHAN.viThe(c, v)}</Chu>
            {goc.map((g, j) => <rect key={j} class={v > 0 ? 'trang' : 'xam2'} style={{ opacity: v > 0 ? 0.4 : 0.6 }} x={x(g) + 1} width={x(10) - x(0) - 2} y={hang(i)} height={CAO} />)}
            {p < 1 && goc.map((g, j) => <rect key={`d${j}`} class={v > 0 ? 'trang' : 'xam2'} x={x(giua(g, dich[j], p)) + 1} width={x(10) - x(0) - 2} y={giua(hang(i), day, p)} height={CAO} />)}
          </g>
        );
      })}
      <Chu x={0} y={H - 32}>{NHAN.net}</Chu>
      {TEN.map((c, i) => k.xuong[i] === 1 && mieng(...cho[i]).map((g, j) => {
        const long = vt[c] > 0, mat = !k.i && g >= 0, qua = k.i && g >= VON;
        // Miếng long và miếng short nằm chồng lên nhau thì triệt tiêu, chỉ còn phần short dư ra bên trái.
        return (1 - k.bu > 0 || !mat) && <rect key={`${c}${j}`} class={qua ? 'vien' : long ? 'trang' : 'xam2'} x={x(g) + 1 + (qua ? 1 : 0)} width={x(10) - x(0) - 2 - (qua ? 2 : 0)} y={mat && !long ? day + CAO / 2 : day} height={mat ? CAO / 2 : CAO} style={mat ? { opacity: 1 - k.bu } : undefined} />;
      }))}
      {k.i === 1 && <><line class="ref" x1={x(VON)} x2={x(VON)} y1={day - 26} y2={day + CAO + 10} /><Chu c="tc" x={x(VON)} y={day + CAO + 26} g="middle">{NHAN.von(VON)}</Chu></>}
      {k.i === 0 && <Chu c="to" x={0} y={H - 8} o={k.xong}>{NHAN.hd(num(-net))}</Chu>}
      {k.i === 1 && <Chu c="to" x={0} y={H - 8} o={k.xong}>{NHAN.thieu(num(net), num(net - VON))}</Chu>}
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu, ve });
