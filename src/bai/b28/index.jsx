import { useMemo, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Slider, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { money, num, pct } from '../../core/format.js';
import { buoiSang, chaySang, chuHan, dat, DAT_IT_NHAT, DO_PHU, HAN, HAN_PHIEU, HOM_QUA, NHIP, SO_BUOI, TRE_HAI, xsQuaHan } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b28.css';

const S = buoiSang();
const KHONG = HAN.map((h) => chaySang(S, h, false)), CO = HAN.map((h) => chaySang(S, h, true));
const PHUT = KHONG[0].o;
const gio = (p) => `${9 + Math.floor(p / 60)}:${String(p % 60).padStart(2, '0')}`;
const DAT = HAN.map((_, i) => dat(KHONG[i]));

function NhanXet({ k, i, hai }) {
  if (hai && k.chet > 3) return <>{k.hai ? `Thuật toán đã hỏi nguồn thứ hai ${k.hai} lần. Nhưng lúc 10:12, mạng đứt mà giá trong cache vẫn còn hạn, nên nó dùng giá cũ tới ${k.chet} lần.` : 'Có nguồn thứ hai mà thuật toán không hỏi tới lần nào, vì giá trong cache chưa hết hạn và nó cứ thế mà tin.'} <b>Nguồn dự phòng chỉ có ích khi thuật toán biết là nguồn chính đã đứt.</b></>;
  if (hai) return <>Khi giá trong cache hết hạn, thuật toán hỏi nguồn thứ hai. Nguồn này chậm {TRE_HAI} giây nhưng vẫn chạy, nên cả buổi sáng không lúc nào thiếu giá, và giá lệch nhiều nhất chỉ {num(k.lechNhat, 1)} điểm.</>;
  if (HAN[i] >= 3600 * 24) return <>Lúc 9:00, thuật toán tưởng giá đang là {num(HOM_QUA, 1)}, nhưng đó là giá chiều hôm qua. Giá thật đã là {num(1215, 1)}, và không có dòng nào báo lỗi.</>;
  if (k.lechNhat > 3) return <>Giá chiều qua đã hết hạn nên không gây nhầm. Nhưng tới 10:12, mạng đứt lần hai và thuật toán vẫn tin giá cũ thêm mấy phút, đúng lúc thị trường đang rơi mạnh.</>;
  if (k.muOan >= 5) return <>Trung bình {NHIP} giây mới có một giá mới. TTL ngắn quá thì giá vừa về đã hết hạn, nên thuật toán thiếu giá tới {k.muOan} lần dù mạng vẫn tốt.</>;
  return <>Khi mạng tốt, gần như lần nào hỏi cũng có giá. Khi mạng đứt, thuật toán biết là mình không có giá nên đứng yên {k.mu} phút, chứ không đặt lệnh theo giá cũ.{k.chet > 0 && ` Vẫn còn ${k.chet} lần dùng giá cũ, nhưng lúc đó giá mới lệch ${num(k.lechNhat, 1)} điểm.`}</>;
}

function BuoiSang({ guess, play, keep, unlock, unlocked, read }) {
  const dau = HAN.indexOf(HAN_PHIEU[guess]);
  const thu = play?.thu ?? [dau], [i, setI] = useState(play?.nay ?? dau), hai = !!play?.hai;
  const k = (hai ? CO : KHONG)[i];
  const co = thu.some((x) => DAT[x]), tim = co && thu.length > 2; // tìm ra một mức đạt, và đã thấy vài mức không đạt
  // Phải tự thấy cảnh có nguồn thứ hai mà vẫn dùng giá cũ thì mới đủ để đọc giải thích.
  const thay = (v, coHai) => { if (coHai && KHONG[v].chet > 3) unlock(); };
  const tha = (v) => { keep({ nay: v, thu: thu.includes(v) ? thu : [...thu, v] }); thay(v, hai); };
  const bat = (v) => { keep({ hai: v, nay: i, thu }); thay(i, v); };
  const phieu = KHONG[dau], conThu = 3 - thu.length;
  const dem = [['tuoi', 'giá mới', k.tuoi], ['chet', 'giá cũ', k.chet], ['mu', 'không có giá', k.mu], ...(hai ? [['hai', 'hỏi nguồn thứ hai', k.hai]] : [])];

  return (
    <>
      <div class="lead">
        <h2>Đặt TTL cho giá trong cache</h2>
        <p>Mỗi phút một lần, thuật toán hỏi <Term k="bonhotam">cache</Term> xem giá đang là bao nhiêu. Giá còn hạn thì nó dùng, còn quá hạn thì nó coi như không biết giá. Sáng nay mạng đứt hai lần: từ 9:00 tới 9:03 và từ 10:12 tới 10:18.</p>
        <p>Hãy kéo thanh TTL để tìm một mức mà thuật toán không lần nào dùng giá lệch quá 3 điểm, và cũng không bị thiếu giá quá 4 lần trong lúc mạng vẫn tốt.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>150 lần hỏi giá, từ 9:00 tới 11:30</h3><span>Giá và các lần đứt mạng đều là mô phỏng</span></div>
        <div class="controls"><Slider label="TTL" value={i} min={0} max={HAN.length - 1} fmt={(v) => chuHan(HAN[v])} onInput={setI} onChange={tha} /></div>
        <div class="stats">
          <Stat label="Lần dùng giá cũ" value={num(k.chet)} note="mạng đứt mà vẫn tin giá trong cache" />
          <Stat label="Giá lệch nhiều nhất" value={`${num(k.lechNhat, 1)} điểm`} note={`${k.lechNhat > 3 ? 'vượt mức 3 điểm' : 'trong mức 3 điểm'}, tức ${money(Math.round(k.lechNhat * 10) * 1e4)} mỗi hợp đồng`} />
          <Stat label="Thiếu giá dù mạng tốt" value={num(k.muOan)} note={k.muOan > 4 ? 'vượt mức 4 lần' : 'trong mức 4 lần'} />
          <Stat label={<Term k="dophu">Coverage</Term>} value={pct(DO_PHU, 1)} note="của nguồn chính sáng nay" />
        </div>
        <figure>
          <div class="b28-dai" role="img" aria-label={`Trong 150 lần hỏi: ${dem.map(([, t, n]) => `${n} lần ${t}`).join(', ')}.`}>
            {[0, 30, 60, 90, 120].map((a) => [<span key={`g${a}`}>{gio(a)}</span>, <div key={a}>{k.o.slice(a, a + 30).map((x) => <i key={x.p} class={x.loai} />)}</div>])}
          </div>
          <ul class="b28-chu">{dem.map(([c, t, n]) => <li key={c}><i class={c} /><b>{num(n)}</b> {t}</li>)}</ul>
        </figure>
        <p class="b28-loi" aria-live="polite"><NhanXet k={k} i={i} hai={hai} /></p>
        <figure class="solo">
          <figcaption>Đường liền là giá thật, đường đứt là giá trong cache, mỗi phút lấy một lần.</figcaption>
          <LineChart height={210} label="Giá thật mở cửa ở 1.215 trong khi cache vẫn giữ 1.250. Từ 10:12 tới 10:18, giá thật rơi khoảng 11 điểm còn giá trong cache đứng yên."
            series={[{ id: 't', name: 'giá thật', tone: 'white', points: PHUT.map((x) => [x.p, x.that]) }, { id: 'c', name: 'trong cache', tone: 'dash', points: PHUT.map((x) => [x.p, x.tam]) }]}
            tipX={(v) => <em>{gio(v)}</em>}
            x={{ min: 0, max: 149, ticks: [0, 30, 60, 90, 120], fmt: gio, label: 'Giờ' }}
            y={{ min: 1195, max: 1255, ticks: [1200, 1210, 1220, 1230, 1240, 1250], fmt: (v) => num(v), tip: (v) => num(v, 1) }} />
        </figure>
        {!tim && (
          <p class="hint">{co ? `Bạn đã tìm được một mức đạt. Hãy thử thêm ${conThu} mức nữa, ${conThu > 1 ? 'một mức ngắn hẳn và một mức dài hẳn' : 'ngắn hẳn hoặc dài hẳn'}, để xem nó không đạt ở điểm nào.` : `Bạn đã thử ${thu.length} mức nhưng chưa mức nào đạt.${thu.length > 3 ? ` Gợi ý: trung bình ${NHIP} giây mới có một giá mới, nên TTL phải dài hơn hẳn mức đó, nhưng cũng phải ngắn hơn thời gian đủ để giá chạy đi xa.` : ''}`}</p>
        )}
        {tim && (
          <div class="verdict">
            <p><b>TTL {thu.filter((x) => DAT[x]).map((x) => chuHan(HAN[x])).join(', ')} đạt cả hai điều kiện.</b> Bạn đã chọn {chuHan(HAN_PHIEU[guess])}, và {phieu.chet ? `mức này làm thuật toán dùng giá cũ ${phieu.chet} lần, có lúc lệch tới ${num(phieu.lechNhat, 1)} điểm` : phieu.muOan > 4 ? `mức này làm thuật toán thiếu giá ${phieu.muOan} lần dù mạng vẫn tốt` : 'mức này cũng đạt'}.</p>
            <p class="hint">Bây giờ hãy thêm một nguồn thứ hai, để dùng khi giá trong cache hết hạn. Bật nguồn này lên rồi kéo TTL tới {chuHan(HAN[HAN.length - 1])}, xem nó có giúp được gì không.</p>
            <Switch label="Thêm nguồn thứ hai" note={`Chậm ${TRE_HAI} giây, thuật toán chỉ hỏi khi giá trong cache đã hết hạn`} checked={hai} onChange={bat} />
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
          </div>
        )}
        <TableView title="Xem bảng số theo từng mức TTL" head={['TTL', 'Dùng giá cũ', 'Lệch nhiều nhất', 'Thiếu giá dù mạng tốt', 'Thiếu giá theo công thức']}
          rows={[...thu].sort((a, b) => a - b).map((x) => [chuHan(HAN[x]), num(KHONG[x].chet), `${num(KHONG[x].lechNhat, 1)} điểm`, `${num(KHONG[x].muOan)} lần`, `${pct(xsQuaHan(HAN[x]), 1)} số lần hỏi`])} />
      </div>
      <p class="fine">Giả sử giá mới về ngẫu nhiên, trung bình {NHIP} giây một lần (<Page n="187" />), thì xác suất hỏi trúng lúc giá đã hết hạn là <code>exp(−TTL/{NHIP})</code>, với TTL tính bằng giây. Cột cuối của bảng số được tính theo công thức này.{tim && ` Khi thử với ${SO_BUOI} buổi sáng ngẫu nhiên khác, cũng đứt mạng hai lần như vậy, TTL 10 giây, 30 giây hay 1 phút đều đạt ở ít nhất ${DAT_IT_NHAT} buổi.`}</p>
      {!unlocked && <p class="fine">{tim ? 'Thêm nguồn thứ hai rồi kéo TTL tới 24 giờ, phần giải thích sẽ mở ra.' : 'Bạn cần thử ít nhất ba mức TTL và tìm ra một mức đạt thì mới đi tiếp được.'}</p>}
    </>
  );
}

const MO_DAU = {
  nua: 'Nửa giây nghe có vẻ cẩn thận, nhưng trung bình hai giây mới có một giá mới, nên thuật toán thiếu giá 107 trong 150 lần hỏi dù mạng tốt.',
  muoi: 'Mười giây là vừa. Khi mạng tốt thì không lần nào thiếu giá, còn khi mạng đứt thì giá cũ hết hạn trước khi kịp lệch xa.',
  phut: 'Mười phút thì loại được giá chiều qua, nhưng tới lần đứt mạng thứ hai, thuật toán vẫn tin giá cũ và lệch tới 10,9 điểm.',
  ngay: 'Giữ 24 giờ thì lúc nào cũng có giá, nhưng có cả giá chiều qua: thuật toán tưởng 1.250 trong khi thị trường đang ở 1.215.',
};

export default function Bai28() {
  return (
    <LessonShell id={28}
      intro={
        <div class="prose">
          <p>Thuật toán của bạn không hỏi thẳng nguồn dữ liệu mà hỏi qua <Term k="bonhotam">cache</Term>. Cache giữ giá mới nhất và trả lời gần như ngay lập tức.</p>
          <p>9:00 sáng nay, mạng bị đứt. Cache vẫn trả lời mà không báo lỗi gì: hợp đồng tương lai VN30 đang ở giá 1.250,0. Thật ra đó là giá chiều hôm qua, còn sáng nay thị trường mở cửa ở 1.215,0.</p>
          <p>Lúc viết đoạn code này, bạn đã phải tự điền một con số: <Term k="hansudung">TTL</Term>, tức là giá trong cache dùng được bao lâu thì hết hạn.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn đã đặt TTL bao lâu?',
        options: [
          { id: 'nua', text: '0,5 giây, vì giá càng mới thì càng đúng' },
          { id: 'muoi', text: '10 giây, lâu hơn thì coi như không biết giá' },
          { id: 'phut', text: '10 phút, đủ thời gian chờ mạng có lại' },
          { id: 'ngay', text: '24 giờ, để không lúc nào thiếu giá' },
        ],
        say: (g) => `TTL ${chuHan(HAN_PHIEU[g])}`,
      }}
      sim={(p) => <BuoiSang {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Cache trả lời rất nhanh, nhưng không bao giờ báo khi giá nó giữ đã cũ. Vì vậy sách coi việc kiểm tra thời gian của dữ liệu và đặt <Term k="hansudung">TTL</Term> là bắt buộc (<Page n="98" />). TTL phải dài hơn khoảng cách giữa hai lần có giá mới, nhưng ngắn hơn thời gian đủ để giá chạy đi xa.</p>
          <p>Chọn nguồn dữ liệu thì xem hai tiêu chí. <Term k="dotre">Latency</Term> cho biết dữ liệu tới trễ bao lâu. <Term k="dophu">Coverage</Term> cho biết nguồn ghi được bao nhiêu phần, ví dụ 336 trên 360 phút là 93,33% (<Page n="96–97" />). Với giá thời gian thực thì ưu tiên latency, nên phải tính cả chỗ đặt máy chủ. Coverage khó tự đo, nên cần nguồn khác để kiểm tra chéo.</p>
          <p>Hết phiên, chuyển giá xuống database để dùng lâu dài (<Page n="98" />). Nhớ lưu cả tín hiệu và lệnh của thuật toán, nhưng chỉ lưu những gì quan trọng để người vận hành còn theo dõi được (<Page n="96" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="duPhong"><p>Có nguồn thứ hai thì bạn tốn thêm tiền và phải trông thêm một đoạn code. Không có nó thì thuật toán phải biết tự dừng vào lệnh khi thiếu giá.</p></GhiBan>
          <p>Con số 360 phút trong ví dụ của sách chỉ để minh họa. Khi đo coverage cho hợp đồng tương lai VN30, bạn phải chia cho số phút giao dịch thật:</p>
          <HienNay k="gio-giao-dich-phai-sinh" />
        </>
      }
    />
  );
}
