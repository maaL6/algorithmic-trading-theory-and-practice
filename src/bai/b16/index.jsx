import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { num, pct, signed, signedPct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { BieuDoNen } from '../b14/nen.jsx';
import { NGAY, NGAY_HIEN, NSC } from './gia-nsc.js';
import { CHO_TOI, CUOI, DINH, HO_SO, hoa, kyVong, laiMotLan, laiNSC, nenMua, PHI, SACH, SO_LAN, TIN, trungBinh, tyLeLai, vanMay, VON } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b16.css';

const mau = (x) => (x > 0.0005 ? 'up' : x < -0.0005 ? 'down' : 'tc');
const mauT = (x) => (x > 0.05 ? 'up' : x < -0.05 ? 'down' : 'tc');
const tr = (x) => `${signed(x, 1)} triệu`;
const laiLo = (r) => `${r >= 0 ? 'lãi' : 'lỗ'} ${pct(Math.abs(r), 1)}`;
const { O, D } = SACH, TIN_70 = 0.7, GIA_70 = D + TIN_70 * (O - D);
const veDau = (ref) => setTimeout(() => { const y = ref.current?.getBoundingClientRect().top; if (y < 0) ref.current.scrollIntoView({ block: 'start' }); }, 0);

// Được và mất của một thương vụ, vẽ cùng thước.
const DuocMat = ({ o, m, d, max }) => (
  <Bars label="Được và mất trên mỗi cổ phiếu" max={max} fmt={(v) => `${signed(v)} đồng`}
    rows={[{ id: 'd', ten: 'Thành công', note: `giá lên ${num(o)}, ${signedPct(o / m - 1)}`, v: o - m, tone: 'up' }, { id: 'm', ten: 'Đổ bể', note: `giá về ${num(d)}, ${signedPct(d / m - 1)}`, v: d - m, tone: 'down' }]} />
);

function Ca1({ guess, tra, keep }) {
  const [m, setM] = useState(tra ?? 45000), da = tra !== undefined, lech = (tra ?? 0) - GIA_70, can = Math.round(hoa(45000) * 100);
  return (
    <section class="board">
      <div class="board-head"><h3>Phần 1: 5.000 đồng “miễn phí”</h3><span>Giá chào mua 50.000, giá trước khi có tin 20.000</span></div>
      <p class="lead-in">Nếu mua ở 45.000, bạn được 5.000 khi thương vụ thành công. Còn khi thương vụ đổ bể, giá về 20.000 và bạn mất 25.000. Một lần đổ bể lấy mất phần lãi của năm lần thành công, nên muốn hòa vốn thì trong 6 lần phải thành công 5 lần. <b>Tức là cần {pct(hoa(45000))} khả năng thành công, {guess === can ? 'đúng con số bạn đoán' : `còn bạn đoán ${guess}%`}.</b></p>
      <p class="lead-in">Bây giờ ta tính ngược lại. Giả sử bạn đã đọc hết tài liệu và tin rằng thương vụ có 70% khả năng thành công. <b>Giá cao nhất bạn chịu trả là bao nhiêu?</b></p>
      <div class="controls"><Slider label="Giá mua" min={21000} max={49000} step={500} value={m} onInput={setM} fmt={(v) => `${num(v)} đồng`} /></div>
      <DuocMat o={O} m={m} d={D} max={30000} />
      {!da ? <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ tra: m })}>Tôi trả tối đa {num(m)}</button></div> : (
        <div class="verdict b14-loi">
          <p><b>Nếu tin là 70% thì chỉ nên trả tối đa {num(GIA_70)} đồng.</b> {lech === 0 ? 'Bạn trả đúng mức đó.' : lech > 0 ? `Bạn trả ${num(tra)}, mà ở giá đó phải có ${pct(hoa(tra))} khả năng thành công mới hòa vốn. Nếu cứ mua như vậy nhiều lần thì trung bình mỗi lần lỗ ${pct(-kyVong({ O, D, M: tra, p: TIN_70 }), 1)}.` : `Bạn trả ${num(tra)}, thấp hơn mức hòa vốn, nên nếu mua như vậy nhiều lần thì trung bình mỗi lần lãi ${pct(kyVong({ O, D, M: tra, p: TIN_70 }), 1)}, với điều kiện là có người chịu bán cho bạn ở giá đó.`}</p>
          <p>Mua ở {num(m)} đồng thì cần <b>{pct(hoa(m), 1)}</b> khả năng thành công để hòa vốn. Bạn cứ kéo thanh ở trên để xem các mức giá khác. Ví dụ trong sách mua ở 35.000 (<Page n="51" />), nên chỉ cần {pct(hoa(35000))} khả năng thành công là đã hòa vốn. Hình 05 chỉ vẽ trường hợp thương vụ thành công.</p>
        </div>
      )}
    </section>
  );
}

function Ca2({ play, keep }) {
  const goc = useRef(null), chon = play.chon ?? [], i = chon.length, h = HO_SO[i], het = i === HO_SO.length, lan = play.lan ?? 1;
  const chot = (c) => { keep({ chon: [...chon, c] }); veDau(goc); };
  if (!het) return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Phần 2: mua hay bỏ qua sáu thương vụ</h3><span>{h.ten} trên {HO_SO.length}, công ty giả định</span></div>
      <p class="lead-in">Mỗi thương vụ là một công ty đang được chào mua. Nếu mua, bạn sẽ đặt vào đó {VON} triệu đồng. Khả năng thành công là con số bạn tự ước sau khi đọc tài liệu.</p>
      <p class="lead">{h.ke}</p>
      <div class="stats">
        <Stat label="Giá chào mua" value={num(h.O)} />
        <Stat label="Giá hiện tại" value={num(h.M)} />
        <Stat label="Giá nếu đổ bể" value={num(h.D)} />
        <Stat label="Khả năng thành công" value={pct(h.p)} note="bạn tự ước" />
      </div>
      <DuocMat o={h.O} m={h.M} d={h.D} max={Math.max(h.O - h.M, h.M - h.D)} />
      <div class="btn-row"><button type="button" class="btn led" onClick={() => chot('mua')}>Mua</button><button type="button" class="btn led" onClick={() => chot('bo')}>Bỏ qua</button></div>
    </section>
  );
  return <KetCa2 goc={goc} chon={chon} lan={lan} keep={keep} />;
}

function KetCa2({ goc, chon, lan, keep }) {
  const v = vanMay(lan), ban = chon.map((c) => c === 'mua'), nen = HO_SO.map(nenMua), dung = ban.filter((b, i) => b === nen[i]).length;
  const motLan = HO_SO.reduce((a, h, i) => a + (ban[i] ? laiMotLan(h, v[i]) : 0), 0);
  const hang = [{ id: 'ban', ten: dung < 6 ? 'Bạn' : 'Bạn (theo đúng mức hòa vốn)', mua: ban }, { id: 'het', ten: 'Mua cả sáu', mua: HO_SO.map(() => true) }, ...(dung < 6 ? [{ id: 'nen', ten: 'Mua theo mức hòa vốn', mua: nen }] : [])];
  const tyLe = useMemo(() => hang.map((x) => tyLeLai(x.mua)), [chon.join()]);
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Phần 2: mua hay bỏ qua sáu thương vụ</h3><span>Kết quả mô phỏng, seed {lan}</span></div>
      <p class="lead-in"><b>Bạn quyết định đúng {dung} trên 6 thương vụ.</b> Trong lần chạy này, bạn {Math.abs(motLan) < 0.05 ? 'không lãi cũng không lỗ' : `${motLan > 0 ? 'lãi' : 'lỗ'} ${num(Math.abs(motLan), 1)} triệu`}. Đây là hai chuyện khác nhau. Quyết định đúng nghĩa là chỉ mua khi khả năng thành công cao hơn mức hòa vốn, còn lãi hay lỗ trong một lần chạy thì có cả phần may rủi.</p>
      <div class="table-scroll" tabIndex={0} role="region" aria-label="Kết quả của sáu thương vụ">
        <table class="quote b16-bang">
          <thead><tr><th scope="col">Vụ</th><th scope="col">Bạn ước</th><th scope="col">Hòa vốn</th><th scope="col">Nên</th><th scope="col">Bạn</th><th scope="col">Lần này</th></tr></thead>
          <tbody>{HO_SO.map((h, i) => (
            <tr key={h.ten}><th scope="row">{i + 1}</th><td>{pct(h.p)}</td><td>{pct(hoa(h.M, h.O, h.D))}</td><td>{nen[i] ? 'mua' : 'bỏ'}</td><td>{ban[i] ? 'mua' : 'bỏ'} {ban[i] === nen[i] ? '✓' : '✕'}</td>
              <td>{v[i] ? 'thành' : 'đổ bể'}{ban[i] && <b class={mauT(laiMotLan(h, v[i]))}> {signed(laiMotLan(h, v[i]), 1)}</b>}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <div class="actions"><button type="button" class="btn led" onClick={() => keep({ lan: (lan % SO_LAN) + 1 })}>Chạy lại với seed khác</button></div>
      <p>Thương vụ 4 có tới 95% khả năng thành công mà vẫn nên bỏ qua, vì mua ở giá đó phải chắc {pct(hoa(39500, 40000, 25000))} mới hòa vốn. Ngược lại, thương vụ 2 dễ đổ bể hơn là thành công mà vẫn nên mua, vì được thì được 24.000, còn mất thì chỉ mất 6.000.</p>
      <div class="two">
        <figure><figcaption>Lãi trung bình mỗi lần chạy đủ sáu thương vụ</figcaption><Bars label="Lãi trung bình" fmt={tr} rows={hang.map((x, k) => ({ id: x.id, ten: x.ten, note: `${pct(tyLe[k])} số lần chạy có lãi`, v: trungBinh(x.mua), tone: mauT(trungBinh(x.mua)) }))} /></figure>
        <figure><figcaption>Vẫn sáu thương vụ đó, nhưng lần nào bạn cũng ước quá cao 10 điểm phần trăm</figcaption><Bars label="Lãi trung bình khi ước quá cao" fmt={tr} rows={hang.map((x) => ({ id: x.id, ten: x.ten, v: trungBinh(x.mua, 0.1), tone: mauT(trungBinh(x.mua, 0.1)) }))} /></figure>
      </div>
      <p class="hint">Kết quả đã trừ {pct(PHI, 2)} thuế và phí cho mỗi <Term k="vonggiaodich">round trip</Term>. Tỷ lệ có lãi được đếm trên {num(SO_LAN)} lần chạy. Hình thứ hai cho thấy chỉ cần ước sai là lãi giảm mạnh. Theo sách, ước sai mức ảnh hưởng của sự kiện cũng là nguyên nhân thua lỗ phổ biến nhất (<Page n="52" />).</p>
    </section>
  );
}

const TRUC = { y: { min: 76000, max: 100000, ticks: [80000, 85000, 90000, 95000, 100000] }, vach: [8, 31, 51].map((t) => ({ t, ten: NGAY_HIEN[t] })) };
function Ca3({ play, keep, unlock, read }) {
  const goc = useRef(null), den = play.den ?? TIN, ngay = play.ngay, xong = ngay !== undefined, mua = Number.isInteger(ngay);
  const denVe = Math.round(useTron(xong ? CUOI : den, xong, 900)); // chốt xong thì các phiên còn lại hiện dần
  const chot = (x) => { keep({ ngay: x }); unlock(); veDau(goc); };
  const gia = NSC[den][3], da = gia / NSC[TIN - 1][3] - 1;
  return (
    <section class="board" ref={goc}>
      <div class="board-head"><h3>Phần 3: tin chiến tranh</h3><span>NSC, {NGAY_HIEN[xong ? CUOI : den]}/2022</span></div>
      {!xong ? (
        <p class="lead-in">Ngày 24/2/2022, chiến tranh giữa Nga và Ukraine nổ ra. Cả hai nước đều xuất khẩu rất nhiều lúa mì, nên bạn để ý tới NSC, một công ty giống cây trồng. {den === TIN ? 'Hôm nay là 24/2.' : `Hôm nay là ${NGAY_HIEN[den]}, giá đã ${da >= 0 ? 'tăng' : 'giảm'} ${pct(Math.abs(da), 1)} so với trước khi có tin.`} <b>Bạn mua ngay, hay chờ xem tin có thật sự đẩy giá lên không?</b></p>
      ) : (
        <p class="lead-in"><b>{mua ? `Bạn mua ngày ${NGAY_HIEN[ngay]} ở giá ${num(NSC[ngay][3])}. Tính tới 16/5, bạn ${laiLo(laiNSC(ngay))} sau phí.` : 'Bạn không mua nên không lãi cũng không lỗ.'}</b> {ngay !== TIN && `Nếu mua ngay hôm có tin thì ${laiLo(laiNSC(TIN))}. `}{ngay === 12 ? <>Bạn đã mua sau hai phiên liền giá tăng gần hết <Term k="biendo">biên độ</Term>.</> : <>Nếu chờ tới 7/3, sau hai phiên liền giá tăng gần hết <Term k="biendo">biên độ</Term>, thì {laiLo(laiNSC(12))}.</>}</p>
      )}
      <BieuDoNen nen={NSC} ngay={NGAY} den={denVe} {...TRUC} che="chưa mở" dau={mua ? [{ t: ngay, v: NSC[ngay][2], mua: true }] : []} label={`Biểu đồ nến NSC, giá đóng cửa ${num(xong ? NSC[CUOI][3] : gia)} đồng`} />
      {!xong ? (
        <div class="btn-row b16-nut">
          <button type="button" class="btn led solid" onClick={() => chot(den)}>Mua ở {num(gia)}</button>
          <button type="button" class="btn led" disabled={den >= CHO_TOI} onClick={() => keep({ den: den + 1 })}>{den >= CHO_TOI ? 'Không chờ thêm được nữa' : 'Chờ thêm một phiên'}</button>
          <button type="button" class="btn led" onClick={() => chot('khong')}>Không mua mã này</button>
        </div>
      ) : (
        <>
          <figure class="solo">
            <figcaption>Lãi lỗ tính tới 16/5 nếu mua ở giá đóng cửa của từng phiên, đã trừ phí. Vạch vàng là hòa vốn.</figcaption>
            <LineChart height={210} label={`Mua ngày 24/2 thì ${laiLo(laiNSC(TIN))}, mua ngày 4/3 thì ${laiLo(laiNSC(11))}, mua ngày 7/3 thì ${laiLo(laiNSC(12))}`}
              series={[{ id: 'l', name: 'lãi lỗ', tone: 'white', end: false, points: Array.from({ length: CHO_TOI - TIN + 1 }, (_, j) => [TIN + j, laiNSC(TIN + j) * 100]) }]} dots={mua ? [{ x: ngay, y: laiNSC(ngay) * 100, tone: mau(laiNSC(ngay)), big: true }] : []}
              tipX={(x) => <em>Mua ngày {NGAY_HIEN[Math.round(x)]}</em>} x={{ min: TIN, max: CHO_TOI, ticks: [5, 12, 17, 22, 30], fmt: (t) => NGAY_HIEN[t], label: 'Ngày mua' }} y={{ min: -10, max: 12, ticks: [-10, -5, 0, 5, 10], fmt: (x) => `${num(x)}%`, tip: (x) => `${signed(x, 1)}%` }} refs={[0]} />
          </figure>
          <div class="verdict b14-loi">
            <p>Mua vào bất cứ phiên nào từ 4/3 tới hết tháng 3 rồi giữ tới 16/5, ngày cuối cùng trên hình của sách, thì đều lỗ. Ai bán đúng lúc giá lên {num(NSC[DINH][3])} vào ngày {NGAY_HIEN[DINH]} thì vẫn có lãi. Nhưng dù bán vào lúc nào thì mua trước hai phiên tăng mạnh đó vẫn tốt hơn mua sau.</p>
            <p>Đây mới chỉ là một mã, trong một giai đoạn. Sách viết rằng NSC đi lên trong lúc thị trường chung đi xuống, và cũng chỉ nói là chiến tranh “có thể” giải thích một phần (<Page n="51" />).</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
          </div>
          <TableView title="Xem kết quả theo ngày mua" head={['Ngày mua', 'Giá đóng cửa', 'Lãi lỗ tới 16/5']} rows={[5, 6, 7, 8, 9, 10, 11, 12, 13].map((t) => [NGAY_HIEN[t], num(NSC[t][3]), signedPct(laiNSC(t), 1)])} />
        </>
      )}
    </section>
  );
}

function Choi({ guess, play = {}, keep, unlock, read }) {
  return (
    <div class="b14-ca">
      <Ca1 guess={guess} tra={play.tra} keep={keep} />
      {play.tra !== undefined && <Ca2 play={play} keep={keep} />}
      {play.chon?.length === HO_SO.length && <Ca3 play={play} keep={keep} unlock={unlock} read={read} />}
      <p class="fine">Các thương vụ ở phần 1 và phần 2 là giả định để luyện tập. Giá NSC được đọc lại từ Hình 06 của sách (<Page n="52" />) nên có thể lệch chừng 60 đồng. Đây không phải lời khuyên mua bán NSC.</p>
    </div>
  );
}

export default function Bai16() {
  return (
    <LessonShell id={16}
      intro={
        <div class="prose">
          <p>Ba tuần trước, công ty A công bố sẽ mua lại toàn bộ công ty B với giá 50.000 đồng mỗi cổ phiếu, trong khi cổ phiếu B đang ở mức 20.000. Hôm nay bạn mới đọc được tin này thì giá B đã lên 45.000.</p>
          <p>Trong nhóm chat có người bảo: “Mua đi, khi nào <Term k="sapnhap">thương vụ</Term> xong là ăn 5.000 đồng, tiền miễn phí mà.” Nhưng nếu thương vụ đổ bể thì giá B sẽ về lại 20.000.</p>
        </div>
      }
      slip={{
        title: 'Mua ở 45.000 thì thương vụ phải có bao nhiêu phần trăm khả năng thành công mới hòa vốn?',
        initial: 50,
        render: ({ value, onChange, disabled }) => <Slider id="phieu-chac" label="Khả năng thành công" min={0} max={100} value={value} onInput={onChange} disabled={disabled} fmt={(v) => `${v}%`} />,
        say: (g) => `cần ${g}% khả năng thành công`,
      }}
      sim={(p) => <Choi {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 83 ? 'Bạn đoán 83%, đúng con số này. ' : Math.abs(g - 83) <= 4 ? `Bạn đoán ${g}%, rất sát con số đúng là 83%. ` : `Bạn đoán ${g}%, ${g < 83 ? 'thấp hơn' : 'cao hơn'} con số đúng là 83%. `}
            Từ 20.000 lên 50.000 là 30.000 đồng, mà giá đã đi được 25.000, tức là 83% quãng đường. Đó cũng là khả năng thành công mà thị trường đang ngầm tin. Phép tính này không có trong sách.
          </p>
          <p>Chiến lược <Term k="sukien">event-driven</Term> tìm cổ phiếu bị định giá sai quanh một sự kiện lớn, như sáp nhập, phá sản, mua lại cổ phần hay trả <Term k="cotuc">cổ tức</Term> bất thường (<Page n="50" />). Bạn chỉ kiếm được tiền khi ước đúng hơn người khác.</p>
          <p>Vì vậy, nguyên nhân thua lỗ phổ biến nhất là ước sai mức ảnh hưởng của sự kiện (<Page n="52" />). Hiếm hơn nhưng có thể lỗ rất nặng là khi bên thứ ba can thiệp, chẳng hạn một chính phủ đổi chính sách hoặc cấm vận. Thương vụ cũng có thể bị cổ đông hay Ủy ban Chứng khoán chặn lại, hoặc xong rồi mà thủ tục kéo dài tới lúc giá đã giảm.</p>
          <p>Tin càng nhiều người biết thì phần lãi còn lại cho bạn càng ít. Mua NSC ngày 24/2 thì tới 16/5 lãi 9,9%, còn mua muộn bảy phiên thì lỗ 7,8%.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Cách tính mức hòa vốn này dùng được cho mọi lệnh có <Term k="chotloi">take-profit</Term> và <Term k="catlo">stop-loss</Term>: lấy khoản có thể mất chia cho tổng của khoản có thể được và khoản có thể mất. Con số tính ra gọi là <Term k="hoavon">break-even win rate</Term>, và bạn sẽ gặp lại nó ở bài 18.</p>
          <HienNay k="bien-do-hose" />
        </>
      }
    />
  );
}
