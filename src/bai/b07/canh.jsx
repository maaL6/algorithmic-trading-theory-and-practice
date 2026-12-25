import { Chu, taoCanh } from '../../ui/canh-ve.jsx';
import { GIAY, khung, MOC_LON } from './canh.js';
import { CHU, NHAN } from './canh-chu.js';

const H = 352, CAO = 54, GIUA = 206, XA = 88; // GIUA: tâm hàng giữa. XA: từ hàng giữa tới mỗi khay
// Dấu hiệu mà luật đang nhìn, vẽ ở nửa dưới của lá thư.
function Dau({ e, w }) {
  if (e.lo === 0) return e.dat ? <Chu c="nho toi" x={0} y={18} g="middle">{NHAN.chuDat}</Chu> : null;
  if (e.lo === 1) { const d = w - 8; return <><rect class="xam2" x={-d / 2} width={d * (e.sl / 1e6)} y={9} height={9} /><rect class="den" x={-d / 2 + d * (MOC_LON / 1e6) - 0.75} width={1.5} y={5} height={17} /></>; }
  if (e.lo === 2) return <rect class={e.da ? 'den' : 'b07-ho'} x={-8} width={16} y={5} height={15} />;
  return null;
}
function ve(t, W) {
  const k = khung(t), c = W / 8, w = Math.min(44, c - 3);
  return (
    <>
      <Chu c="dam" x={0} y={18}>{NHAN.luat[k.luat]}</Chu><Chu x={0} y={38}>{NHAN.thi}</Chu>
      {[-1, 1].map((d) => <g key={d}><rect class="o" x={0} width={W} y={GIUA + d * XA - CAO / 2 - 5} height={CAO + 10} /></g>)}
      <Chu x={0} y={GIUA - XA - CAO / 2 - 13}>{NHAN.lai}</Chu><Chu x={0} y={GIUA + XA + CAO / 2 + 22}>{NHAN.lenh}</Chu>
      {k.cham && <Chu c="to" x={0} y={GIUA + 32}>{k.sai ? NHAN.nham(k.sai) : NHAN.dung}</Chu>}
      {k.thu.map((e, j) => {
        const x = (j + 0.5) * c, y = GIUA + e.o * XA;
        return (
          <g key={e.id}>
            {e.nham && <rect class="vien" x={x - w / 2 + 1} width={w - 2} y={GIUA + e.dung * XA - CAO / 2 + 1} height={CAO - 2} />}
            <g transform={`translate(${x} ${y})`}><rect class="trang" x={-w / 2} width={w} y={-CAO / 2} height={CAO} /><Chu c="toi" x={0} y={-8} g="middle">{e.nham ? `${e.id} ✕` : e.id}</Chu><Dau e={e} w={w} /></g>
          </g>
        );
      })}
      <Chu c="nho" x={W} y={GIUA + XA + CAO / 2 + 22} g="end">{NHAN.chuGiai[k.luat]}</Chu>
    </>
  );
}
export default taoCanh({ ten: NHAN.ten, cao: H, giay: GIAY, chu: CHU, ve });
