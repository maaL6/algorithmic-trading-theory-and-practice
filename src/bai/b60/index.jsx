import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';
import { chayDu, chayTuan, dat, KY_QUY, matKhiLoi, MAX, MIN, NGAY, NGAY_LOI, NGAY_NGAN, nguoi, NGUOC, SO_NGUOI, SO_TUAN, soHopDong, THANG, THUA, VONG_NGAY } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import { ConDung } from './con-dung.jsx';
import './b60.css';

const tr = (nghin, d = 1) => `${num(nghin / 1000, d)} triệu`;
const Tien = (p) => <Slider min={MIN} max={MAX} step={1} fmt={(v) => `${num(v)} triệu`} {...p} />;
const Lai = ({ v }) => <span class={v > 0 ? 'up' : 'down'}>{signed(v / 1000, 1)}</span>;

function KeNgay({ d }) {
  if (d.loi) return <>Hệ thống lỗi, mở {d.loi.so} hợp đồng <Lai v={-d.loi.mat} /></>;
  return <span class="b60-vong">{d.vong.map((t, i) => <Lai key={i} v={t ? THANG : THUA} />)}{d.tuChoi && <span>lệnh bị từ chối</span>}</span>;
}
function LoiKe({ d }) {
  const x = d.cuoi - d.dau;
  if (d.loi) return (
    <p><b>10 giờ 12 thứ Năm, hệ thống không nhận được tin khớp lệnh.</b> Nó tưởng lệnh chưa gửi được nên cứ gửi lại cho tới khi tài khoản hết tiền margin. Lúc đó nó đã mở {d.loi.so} hợp đồng. Giá đi ngược {NGUOC} điểm trước khi bạn kịp dừng hệ thống và đóng vị thế bằng tay, nên bạn mất {tr(d.loi.mat)}. {d.loi.so === 1 ? 'Vì tiền chỉ đủ một hợp đồng nên công ty chứng khoán đã từ chối hết các lệnh gửi lại sau đó.' : `Nếu chỉ nạp vừa đủ một hợp đồng thì bạn chỉ mất ${tr(matKhiLoi(KY_QUY))}.`}</p>
  );
  if (d.tuChoi) return <p><b>Công ty chứng khoán từ chối lệnh mở vị thế tiếp theo.</b> Số dư còn {tr(d.cuoi, 2)}, thiếu {KY_QUY - d.cuoi < 1000 ? `${num(KY_QUY - d.cuoi)} nghìn đồng` : tr(KY_QUY - d.cuoi)} nữa mới đủ margin. Thuật toán vẫn chạy và log vẫn ra đều, nhưng tuần chạy thử phải dừng ở {NGAY[d.i]}.{d.vong.length || d.i ? '' : ' Bạn chưa thử được lệnh nào.'}</p>;
  return <p>{d.vong.filter(Boolean).length} lệnh thắng, {d.vong.filter((t) => !t).length} lệnh thua. Cả ngày {x > 0 ? `lãi ${tr(x)}` : x < 0 ? `lỗ ${tr(-x)}` : 'hòa vốn'}.</p>;
}

function ChonLai({ p, keep, unlock, unlocked, chay }) {
  const [t, setT] = useState(p.nap), du = chayDu(t), so = soHopDong(t * 1000), ok = dat(t);
  return (
    <div class="board">
      <div class="board-head"><h3>Tìm số tiền hợp lý hơn</h3><span>Mô phỏng {num(SO_TUAN)} tuần khác nhau</span></div>
      <div class="controls"><Tien id="b60-lai" label="Số tiền nạp" value={t} onInput={setT} /></div>
      <div class="stats b60-ba">
        <Stat label="Chạy đủ 15 lệnh" value={`${num(du)} tuần`} note={`trong ${num(SO_TUAN)} tuần không bị lỗi`} />
        <Stat label="Khi lỗi thì mở được" value={`${num(so)} hợp đồng`} note="tới khi hết tiền margin" />
        <Stat label={`Giá đi ngược ${NGUOC} điểm thì mất`} value={tr(matKhiLoi(t * 1000))} tone={so ? 'down' : undefined} note="đã gồm phí" />
      </div>
      <p class="hint">{ok ? 'Số tiền này đủ đệm để chạy hết tuần, và nếu hệ thống bị lỗi thì cũng chỉ mở được một hợp đồng.' : so > 1 ? `Số tiền này đủ mở ${num(so)} hợp đồng, nên khi bị lỗi, hệ thống sẽ mở đủ chừng đó. Bạn hãy giảm bớt.` : so < 1 ? 'Số tiền này chưa đủ margin cho một hợp đồng.' : `Với số tiền này, chỉ có ${num(du)} trong ${num(SO_TUAN)} tuần chạy được đủ 15 lệnh. Bạn cần đạt từ 950 tuần trở lên.`}</p>
      <div class="actions">
        <button type="button" class={`btn led ${ok ? '' : 'solid'}`} disabled={t === p.nap} onClick={() => chay(t)}>{t === p.nap ? `Đã chạy với ${num(t)} triệu` : `Chạy lại tuần này với ${num(t)} triệu`}</button>
        <button type="button" class={`btn led ${ok ? 'solid' : ''}`} disabled={!ok || unlocked} onClick={() => { keep({ chot: t }); unlock(); }}>{unlocked ? `Đã chốt ${num(p.chot ?? t)} triệu` : `Chốt ${num(t)} triệu`}</button>
      </div>
    </div>
  );
}

function CaNghin({ p, keep, read }) {
  const k = p.tuan ?? 1, d = nguoi(k);
  return (
    <div class="board">
      <div class="board-head"><h3>{num(SO_NGUOI)} người cùng chạy thử thuật toán này</h3><span>Mô phỏng, mỗi người một hợp đồng</span></div>
      <div class="controls"><Segments label="Sau" value={k} options={[{ v: 1, ten: '1 tuần' }, { v: 4, ten: '4 tuần' }, { v: 12, ten: '12 tuần' }]} onChange={(v) => keep({ tuan: v })} /></div>
      <div class="stats b60-ba">
        <Stat label="Đang lãi" value={`${num(d.lai)} người`} note={`trong ${num(SO_NGUOI)} người`} />
        <Stat label="Trung bình mỗi người" value={`${signed(d.tb / 1000, 1)} triệu`} tone="down" note="dù dịch vụ miễn phí" />
        <Stat label="Trung bình mỗi lệnh" value={`${signed((THANG + THUA) / 2)} nghìn`} tone="down" note="đúng bằng phí, thuế và slippage" />
      </div>
      <p class="verdict">{k === 1 ? <><b>Sau tuần đầu có {num(d.lai)} người lãi.</b> Họ chạy đúng thuật toán mà những người lỗ cũng chạy, chỉ là gặp may hơn. Bạn chọn 4 tuần rồi 12 tuần để xem còn lại bao nhiêu người.</> : k === 4 ? <><b>Sau bốn tuần chỉ còn {num(d.lai)} người lãi.</b> Càng nhiều lệnh thì may rủi càng bù trừ cho nhau, còn phí thì lệnh nào cũng phải trả.</> : <><b>Sau mười hai tuần thì không còn ai lãi.</b> Trung bình mỗi người mất gần 18 triệu đồng.</>}</p>
      <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
    </div>
  );
}

function ChayThu({ guess, play, keep, unlock, unlocked, read }) {
  const p = { nap: guess, ngay: 0, lan: [guess], ...play };
  const tuan = chayTuan(p.nap), da = tuan.slice(0, p.ngay), cuoi = da.at(-1), het = p.ngay >= tuan.length;
  const bang = useRef(null);
  const chay = (t) => { keep({ nap: t, ngay: 5, lan: [...p.lan, t].slice(-200) }); setTimeout(() => { bang.current?.focus({ preventScroll: true }); bang.current?.scrollIntoView({ block: 'nearest' }); }, 0); };
  const du = cuoi?.cuoi ?? p.nap * 1000;
  return (
    <>
      <div class="lead">
        <h2>Một tuần chạy thử</h2>
        <p>Mỗi ngày thuật toán vào {VONG_NGAY} <Term k="lenh">lệnh</Term>, mỗi lệnh 1 hợp đồng, <Term k="chotloi">take-profit</Term> và <Term k="catlo">stop-loss</Term> đều cách giá vào 3 <Term k="diem">điểm</Term>. Mỗi điểm là 100.000 đồng. Phí, thuế và <Term k="truotgia">slippage</Term> lấy mất 1 điểm, nên lệnh thắng chỉ được 0,2 triệu, còn lệnh thua mất tới 0,4 triệu.</p>
      </div>
      <div class="board" ref={bang} tabIndex={-1}>
        <div class="board-head"><h3>Bạn nạp {num(p.nap)} triệu đồng</h3><span>Tài khoản mô phỏng</span></div>
        <div class="stats b60-hai">
          <Stat label="Số dư" value={tr(du, 2)} tone={soHopDong(du) ? undefined : 'down'} />
          <Stat label="Margin cho 1 hợp đồng" value={tr(KY_QUY, 2)} note={`số dư đủ mở ${soHopDong(du)} hợp đồng`} />
        </div>
        {da.length > 0 && <NhatKy label="Kết quả từng ngày chạy thử" cot={['Thứ', 'Từng lệnh, triệu đồng', 'Số dư']} dong={da.map((d) => ({ id: d.i, o: [NGAY_NGAN[d.i], <KeNgay d={d} />, num(d.cuoi / 1000, 2)] }))} />}
        {cuoi && <div class="b60-ke" aria-live="polite">{p.nap !== guess && het && !cuoi.tuChoi ? <LoiKe d={tuan.find((d) => d.i === NGAY_LOI) ?? cuoi} /> : <LoiKe d={cuoi} />}</div>}
        {!het && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ ngay: p.ngay + 1 })}>Chạy {NGAY[p.ngay]}</button></div>}
        {het && !cuoi.tuChoi && <p class="verdict"><b>Hết tuần, tài khoản còn {tr(cuoi.cuoi)}, {cuoi.cuoi < p.nap * 1000 ? `lỗ ${tr(p.nap * 1000 - cuoi.cuoi)}` : 'không lỗ'}.</b> Đổi lại, bạn thấy được lệnh gửi đi và khớp thế nào, và phát hiện ra một lỗi của hệ thống.</p>}
      </div>
      {(het || p.lan.length > 1) && <ChonLai p={p} keep={keep} unlock={unlock} unlocked={unlocked} chay={chay} />}
      {unlocked && <CaNghin p={p} keep={keep} read={read} />}
      <p class="fine">Giá trong mô phỏng không có xu hướng nào, nên lệnh nào cũng có khả năng thắng thua ngang nhau. Lỗi của ngày thứ Năm do web cài sẵn. Tiền margin tính ở mức 1.705 điểm với tỷ lệ 17%, và giữ nguyên cả tuần cho dễ theo dõi.</p>
      {!unlocked && <p class="fine">Khi bạn chốt được một số tiền hợp lý thì phần giải thích sẽ mở.</p>}
    </>
  );
}

const CON = [
  { ten: 'Đăng ký ở algotrade.vn/lab', con: false, y: 'Trang đăng ký và trang đăng nhập đều không vào được nữa.' },
  { ten: 'Code xử lý từng tick, tr. 251–255', con: true, y: 'Vẫn có trong sách. Bài 63 dùng lại đoạn code này sau khi sửa lỗi.' },
  { ten: 'Thuật toán SMA để thử hệ thống', con: true, y: 'Bạn sẽ tự viết nó ở bài 61.' },
  { ten: 'Nạp vừa đủ một hợp đồng, tr. 239', con: true, y: 'Lời khuyên này vẫn đúng, chỉ cần cộng thêm một khoản đệm.' },
  { ten: 'Các bước kết nối API của SSI, tr. 244–245', con: false, y: 'SSI đã chuyển sang phiên bản mới, xem bài 62.' },
];

const MO_DAU = (g) => {
  const n = soHopDong(g * 1000);
  if (n < 1) return `Bạn nạp ${num(g)} triệu, chưa đủ margin nên không mở được lệnh nào.`;
  if (n > 1) return `Bạn nạp ${num(g)} triệu, nên khi bị lỗi, hệ thống có đủ tiền để mở ${num(n)} hợp đồng.`;
  return dat(g) ? `Bạn nạp ${num(g)} triệu: đủ đệm để chạy hết tuần mà vẫn chưa đủ cho hợp đồng thứ hai.` : `Bạn nạp ${num(g)} triệu, khoản đệm mỏng tới mức chỉ ${num(chayDu(g))} trong ${num(SO_TUAN)} tuần chạy được hết.`;
};

export default function Bai60() {
  return (
    <LessonShell id={60}
      intro={
        <div class="prose">
          <p>Sách mời bạn dùng thử Algotrade Lab, một dịch vụ miễn phí tự động giao dịch ngay trên tài khoản của bạn, bằng tiền thật. Dịch vụ này nay không vào được nữa, nên bài này dựng lại nó bằng mô phỏng.</p>
          <p>Hệ thống sẽ chạy <Term k="sma">thuật toán SMA</Term> trong 5 ngày trên <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30. Muốn mở một hợp đồng, bạn cần khoảng 29 triệu đồng tiền <Term k="kyquy">margin</Term>. Nhóm làm ra hệ thống cũng nói trước là về lâu dài, thuật toán này thường lỗ.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn nạp bao nhiêu tiền vào tài khoản cho tuần chạy thử?',
        initial: 29,
        render: ({ value, onChange, disabled }) => <Tien id="b60-phieu" label="Số tiền nạp" value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `nạp ${num(g)} triệu đồng`,
      }}
      sim={(p) => <ChayThu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU(g)} Sách khuyên chỉ để tiền vừa đủ mở tối đa 1 hợp đồng (<Page n="239" />). Nhờ vậy, dù hệ thống lỗi thế nào thì nó cũng không mở được nhiều hợp đồng hơn mức tài khoản cho phép. Nhưng bạn hãy cộng thêm một khoản đệm. Thua cả 14 lệnh đầu là mất 5,6 triệu, nên nạp khoảng 35 triệu là yên tâm.</p>
          <p>Sách chọn SMA vì nó đơn giản, và nói thẳng là trong dài hạn thuật toán này có xu hướng lỗ (<Page n="239" />). Đổi lại khoản lỗ đó, bạn được thấy hệ thống xử lý từng <Term k="tick">tick</Term> và gửi lệnh thế nào, có lúc còn nhận được giá trước cả bảng giá bạn xem (<Page n="238" />). Nếu tự xây một hệ thống như vậy, trung bình bạn mất khoảng 6 tháng (<Page n="238" />), còn hệ thống hoàn chỉnh như ở bài 5 thì phải nhiều năm.</p>
          <p>Sách cũng khuyên coi lãi lỗ trong lúc chạy thử là may rủi (<Page n="239" />). Sau một tuần, dù lãi hay lỗ thì cũng chưa kết luận được gì.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <ConDung dong={CON} />
          <HienNay k="algotrade-lab" />
          <HienNay k="tien-mo-mot-hop-dong" />
        </>
      }
    />
  );
}
