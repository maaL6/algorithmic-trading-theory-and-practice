import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { num, signed } from '../../core/format.js';
import { BIEN, chayBuoi, DUT, GIA_NAY, KIEM, LOI_GIAI, MAU, N, NAM_DONG, nhich, NHAT_KY, NHICH, SAN, SO, TRAN, VO_LY } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b63.css';

const vt = (x) => (x ? `${x > 0 ? 'long' : 'short'} ${Math.abs(x)}` : '0');
const tien = (diem) => `${signed(diem / 10, 2)} triệu`; // một điểm là 100.000 đồng

function DocNhatKy({ guess, p, keep, tiep }) {
  const dau = p.dau ?? [], n = nhich(p.lech);
  const bat = VO_LY.filter((d) => dau.includes(d)).length, oan = dau.length - bat;
  const cham = (id) => keep({ dau: dau.includes(id) ? dau.filter((x) => x !== id) : [...dau, id] });
  return (
    <>
      <div class="lead">
        <h2>Một giá mới làm SMA thay đổi được bao nhiêu?</h2>
        <p>Bạn đoán {NOI[guess]}. Mỗi khi có tick mới, SMA nhận thêm một giá mới và bỏ đi giá cũ nhất, còn {num(N - 1)} giá kia giữ nguyên. Giá mới đang là {num(GIA_NAY, 1)}. Giá cũ dù có cách xa tới đâu cũng không thể nằm ngoài <Term k="tranSan">giá trần và giá sàn</Term>.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>SMA {num(N)} tick</h3><span>Giá trần {num(TRAN, 1)}, giá sàn {num(SAN, 1)} (tr. 259)</span></div>
        <div class="controls"><Slider id="b63-lech" label="Giá cũ cách giá mới" min={0} max={BIEN} step={0.5} value={p.lech} fmt={(v) => `${num(v, v % 1 ? 1 : 0)} điểm`} onInput={(v) => keep({ lech: v })} /></div>
        <div class="stats b63-hai">
          <Stat label="SMA thay đổi" value={`${num(n, 4)} điểm`} note={`${num(p.lech, p.lech % 1 ? 1 : 0)} ÷ ${num(N)}`} />
          <Stat label="Hai giá chênh nhau tối đa" value={`${num(BIEN, 1)} điểm`} note={`${num(TRAN, 1)} − ${num(GIA_NAY, 1)}`} />
        </div>
        <p class="hint">{p.lech >= BIEN ? `Ngay cả khi giá cũ nằm ở giá trần, SMA cũng chỉ thay đổi ${num(NHICH, 4)} điểm. Dòng nào thay đổi nhiều hơn mức này thì không thể đúng.` : 'Bạn kéo hết sang phải để xem SMA thay đổi được nhiều nhất là bao nhiêu.'}</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Chín dòng log trong sách</h3><span>Tr. 249 và 257</span></div>
        <p>{p.cham ? 'Cột cuối cho biết hai giá phải chênh nhau bao nhiêu điểm thì SMA mới thay đổi được như vậy.' : 'Bạn hãy đánh dấu những dòng không thể đúng, và nhớ tính cả sai số làm tròn 0,01.'}</p>
        <NhatKy label="Log của thuật toán SMA" picked={dau} onPick={p.cham ? undefined : cham}
          cot={p.cham ? ['SMA trước', 'SMA này', 'Đổi', `× ${num(N)}`] : ['SMA trước', 'SMA này', 'Đổi']}
          dong={NHAT_KY.map((d) => ({ id: d.id, o: [num(d.truoc, 2), num(d.nay, 2), signed(d.doi, 2), ...(p.cham ? [<span>{num(d.can)}{d.vo ? ' ✕' : ''}</span>] : [])] }))} />
        {!p.cham && <div class="actions"><button type="button" class="btn led solid" disabled={!dau.length} onClick={() => keep({ cham: true })}>{dau.length ? `Chấm ${dau.length} dòng đã đánh dấu` : 'Đánh dấu ít nhất một dòng'}</button></div>}
        {p.cham && (
          <div class="verdict" aria-live="polite">
            <p><b>{VO_LY.length} trên {NHAT_KY.length} dòng không thể đúng. Bạn tìm ra {bat} dòng{oan ? ` và đánh dấu nhầm ${oan} dòng` : ''}.</b> Riêng năm dòng ở tr. 249 thì có {NAM_DONG.filter((d) => d.vo).length} dòng sai. Muốn SMA đổi 0,70 điểm thì hai giá phải chênh nhau 1.400 điểm, trong khi hôm đó chúng chỉ chênh nhau được nhiều nhất {num(BIEN, 1)} điểm.</p>
            <p class="b63-cach">Dòng đổi 0,06 là khó thấy nhất. Trừ sai số làm tròn đi rồi, dòng này vẫn cần hai giá chênh nhau 100 điểm. Còn một dấu hiệu nữa là số ở cột “SMA này” của một dòng phải bằng số ở cột “SMA trước” của dòng kế tiếp, vậy mà ở tr. 249 có {DUT} trên {NAM_DONG.length - 1} cặp không khớp. Sách không giải thích vì sao. Nếu gặp chuyện này khi chạy thật, bạn nên dừng thuật toán rồi cho hàm SMA tính thử vài giá tự cộng được, như ở bài 61.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={tiep}>Xem phần code quản lý vị thế</button></div>
          </div>
        )}
      </div>
      <p class="fine">Có một dòng được in ở cả hai trang nên ở đây chỉ chép một lần. Sách không cho biết log này của ngày nào, nên web giả định nó cùng ngày với giá trần và giá sàn ở tr. 259.{p.cham && ' Nếu khác ngày thì chỉ cần xem lại hai dòng đổi 0,06 và 0,10, còn các dòng đổi từ 0,19 trở lên vẫn không thể đúng.'}</p>
    </>
  );
}

const TEN = { chep: 'Code gốc', sua: 'Code của bạn' };
function MotBuoi({ p, keep, read }) {
  const ban = p.ban ?? 'chep', c = chayBuoi(false), s = chayBuoi(true), b = ban === 'chep' ? c : s;
  const lech = c.dong.filter((d) => d.san !== d.may).length;
  return (
    <div class="board">
      <div class="board-head"><h3>Cùng một đoạn giá, {SO} hợp đồng</h3><span>Mô phỏng, chưa trừ phí</span></div>
      <div class="stats b63-hai">
        <Stat label={TEN.chep} value={tien(c.lai)} tone="down" note={`cuối buổi vẫn ${vt(c.san)}`} />
        <Stat label={TEN.sua} value={tien(s.lai)} tone="up" note="cuối buổi không còn vị thế" />
      </div>
      <div class="controls"><Segments label="Xem từng tick của" value={ban} options={[{ v: 'chep', ten: TEN.chep }, { v: 'sua', ten: TEN.sua }]} onChange={(v) => keep({ ban: v })} /></div>
      <NhatKy label={`Từng tick, ${TEN[ban].toLowerCase()}`} cot={['Tick', 'Giá', 'Lệnh gửi', 'Trên sàn', 'Trong code']}
        dong={b.dong.map((d, i) => ({ id: i, tone: d.san === d.may ? undefined : 'b63-lech', o: [i + 1, num(d.gia, 1), d.gui ? `${d.gui[0] === 'BUY' ? 'mua' : 'bán'} ${d.gui[1]}` : '', vt(d.san), <span>{vt(d.may)}{d.san === d.may ? '' : ' ✕'}</span>] }))} />
      <p class="verdict"><b>Code gốc ghi sai vị thế ở {lech} trên {c.dong.length} tick.</b> Nó mua 3 hợp đồng mà tưởng chỉ có 1, gửi hai lệnh cắt lỗ cho cùng một vị thế, rồi tin là mình đang short trong khi trên sàn vẫn đang long. Lúc giá rơi, nó còn mua thêm để “chốt lời”. Vậy mà nếu chỉ đọc từng dòng log của nó thì bạn không thấy gì lạ.</p>
      <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
    </div>
  );
}

function SuaMa({ p, keep, unlock, unlocked, read, dau }) {
  const ma = useRef(p.ma), kq = useRef(null);
  const xong = () => { keep({ ma: ma.current?.slice(0, 8000), dat: true }); unlock(); setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}>
        <h2>Ba lỗi trong phần quản lý vị thế</h2>
        <p>Desk của bạn muốn dùng lại code ở <Page n="251–255" /> và tăng từ 1 lên {SO} hợp đồng. Dưới đây là phần quản lý vị thế, đã viết gọn lại. <Term k="lailochuachot">Unrealized P&L</Term> được tính từ giá khớp thật, không tính từ giá lúc có tín hiệu (<Page n="247" />). Bạn bấm Chạy, đọc lỗi rồi sửa. Nhớ giữ nguyên tên class, tên hàm và tên các biến có sẵn.</p>
      </div>
      <OMa khoa="b63-may" tieuDe="Class quản lý vị thế" mau={MAU} kiem={KIEM} daLuu={p.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={p.dat} daTruot={p.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={24}
        goiY={[
          <>TypeError nói là thiếu tham số nào? Trong sách cũng vậy, hàm khai báo bốn tham số mà chỗ gọi chỉ truyền ba. Nếu tham số đó không dùng vào việc gì thì gọn nhất là bỏ nó đi.</>,
          <><code>self.pending</code> được ghi lại nhưng chưa có chỗ nào đọc. Khi còn lệnh chưa khớp thì <code>on_price</code> nên dừng ngay ở dòng đầu.</>,
          <>Trong <code>on_fill</code>, trước hết bạn hãy hỏi lần khớp này cùng chiều hay ngược chiều với vị thế đang giữ. Cùng chiều thì cộng, ngược chiều thì trừ.</>,
          <>Bạn chỉ cập nhật <code>entry</code> khi mở vị thế. Nếu mới đóng được một phần thì phần còn lại vẫn tính theo giá vào cũ.</>,
        ]} />
      {p.dat && <div class="b63-kq" ref={kq} tabIndex={-1}><MotBuoi p={p} keep={keep} read={read} /></div>}
      {!unlocked && <p class="fine">Khi code đạt cả bảy test thì phần giải thích sẽ mở. Nếu bí, bạn có thể xem gợi ý, và sau ba lần chạy chưa đạt thì lời giải cũng mở.</p>}
      {p.dat && <p class="fine">Trong bảng so sánh, code gốc đã được thêm tham số còn thiếu, nếu không thì nó dừng ngay ở tick đầu tiên. Ở đoạn mô phỏng này, mỗi lệnh khớp 1 hợp đồng sau 2 tick và khớp phần còn lại sau 3 tick. Web dựng sẵn đoạn giá để cả ba lỗi cùng lộ ra. Nếu bạn chỉ giao dịch 1 hợp đồng và lệnh khớp ngay thì sẽ không thấy lỗi thứ hai và thứ ba.</p>}
      <p class="fine">Code ở tr. 251–252 còn bỏ qua mọi tin khớp sau tin đầu tiên của cùng một lệnh. Vì vậy, khi một lệnh khớp thành nhiều lần thì số hợp đồng cũng bị đếm thiếu.</p>
    </>
  );
}

function TrucMay({ guess, play, keep, unlock, unlocked, read }) {
  const p = { chang: 1, lech: 0, ...play }, dau = useRef(null);
  const tiep = () => { keep({ chang: 2 }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  if (p.chang === 1) return <DocNhatKy guess={guess} p={p} keep={keep} tiep={tiep} />;
  return <SuaMa p={p} keep={keep} unlock={unlock} unlocked={unlocked} read={read} dau={dau} />;
}

const NOI = { khong: 'không dòng nào sai', mot: 'một dòng sai', bon: 'bốn dòng sai', nam: 'cả năm dòng sai' };
const MO_DAU = {
  khong: 'Bạn nghĩ năm dòng đều ổn. Các con số trông gần nhau thật, nhưng trung bình của 2.000 giá không thể đổi tới 0,65 điểm chỉ sau một tick.',
  mot: 'Bạn nghi một dòng, nhưng còn ba dòng nữa cũng không thể đúng.',
  bon: 'Bạn đoán đúng. Ở bốn dòng, SMA thay đổi nhiều hơn mức có thể.',
  nam: 'Bạn nghi cả năm dòng. Thật ra giá đứng yên thì SMA vẫn đổi được, vì có một giá cũ bị loại ra. Chỉ có bốn dòng sai, do SMA đổi quá nhiều.',
};

export default function Bai63() {
  return (
    <LessonShell id={63}
      intro={
        <div class="prose">
          <p>Lúc 9 giờ 55, thuật toán SMA của desk đang chạy với 100 triệu đồng trên <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30. <Term k="sma">SMA</Term> ở đây là trung bình của 2.000 <Term k="tick">tick</Term> gần nhất. Bạn mở <Term k="nhatkymay">log</Term> và đọc năm dòng cuối.</p>
          <div class="board b63-dau">
            <div class="board-head"><h3>logs.log, 09:55</h3><span>Chép từ tr. 249, giá đứng yên ở 1.038,7</span></div>
            <NhatKy label="Năm dòng log" cot={['Giờ', 'SMA trước', 'SMA này']} dong={NAM_DONG.map((d) => ({ id: d.id, o: [d.gio, num(d.truoc, 2), num(d.nay, 2)] }))} />
          </div>
          <p>Đồng nghiệp của bạn bảo: “Log ra đều, hệ thống vẫn chạy tốt.” Bạn là người có quyền dừng thuật toán.</p>
        </div>
      }
      slip={{
        title: 'Trong năm dòng này, có mấy dòng không thể đúng?',
        options: [
          { id: 'khong', text: 'Không dòng nào, cứ để thuật toán chạy' },
          { id: 'mot', text: 'Một dòng' },
          { id: 'bon', text: 'Bốn dòng' },
          { id: 'nam', text: 'Cả năm dòng, vì giá đứng yên thì SMA cũng phải đứng yên' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <TrucMay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Sách in log ra để bạn biết cách theo dõi thuật toán (<Page n="249" />). Khi đọc log, bạn nên xét xem từng con số có thể đúng hay không, vì log ra đều chỉ cho biết chương trình còn chạy. Các lỗi này đều có ở trang <a href="#/dinh-chinh">Đính chính</a>.</p>
          <p>Trong sách có một hàm bị in cụt (<Page n="253" />), và một chỗ gọi hàm thiếu tham số nên chương trình dừng ở tín hiệu đầu tiên (<Page n="254–255" />). Khi có khớp lệnh, code lấy trị tuyệt đối của số đang giữ trừ số vừa khớp (<Page n="252" />). Cách này chỉ đúng khi lệnh nào cũng khớp hết trong một lần. Việc tránh gửi trùng lệnh thì sách giao cho một thư viện riêng không in ra, nên code trong bài phải tự làm.</p>
          <p>Từ 14:29:50, nếu còn vị thế thì chương trình đóng bằng lệnh <Term k="atc">ATC</Term> (<Page n="255" />). Muốn đổi tham số, bạn sửa file config, lưu lại rồi khởi động lại <Term k="nhan">kernel</Term> (<Page n="250" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <HienNay k="gio-giao-dich-phai-sinh" />
          <HienNay k="lenh-atc-som" />
        </>
      }
    />
  );
}
