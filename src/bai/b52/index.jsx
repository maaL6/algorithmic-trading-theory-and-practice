import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { money, num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BUOC, DIEM, gio, GIU, NGUOI, PHI, PHIEN_1, SO, SO_NGUOI, SO_PHIEN, TIN, TIN_MAU } from './mo-phong.js';
import { BOM, batNham, CAU, CHAT, DAU_HIEU, dongHien, LUOT, timDuoc } from './ho-so.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b52.css';

const MOI = { hoi: [], danh: [] };
const diem = (x) => `${signed(x, 1)} điểm`;
const tien = (x) => `${x < 0 ? 'lỗ' : 'lãi'} ${money(Math.abs(x) * DIEM)}`;
const PHIEU = { nhu: 'lãi gần bằng họ', it: 'lãi, nhưng ít hơn họ', hoa: 'quanh hòa vốn', lo: 'lỗ' };

function Phien({ den, p }) {
  const T = TIN_MAU, pts = PHIEN_1.gia.slice(0, den + 1).map((v, i) => [i, v]);
  return (
    <figure class="solo">
      <figcaption>Giá hợp đồng VN30 trong phiên, tính bằng điểm. Vạch vàng là {num(T.khoe, 1)}, mức giá ghi trong tin.</figcaption>
      <LineChart height={220} den={p === 1 ? undefined : T.t + GIU * p} label={`Giá từ đầu phiên tới ${gio(den)}, lúc ${gio(T.t)} là ${num(T.gia, 1)} điểm.`} series={[{ id: 'g', name: 'điểm', tone: 'white', points: pts }]}
        marks={[{ x: T.t, label: 'có tin' }]} tipX={(v) => <em>{gio(v)}</em>}
        x={{ min: 0, max: 240, ticks: [0, 60, 150, 240], fmt: gio, label: 'Giờ' }} y={{ min: 1685, max: 1705, ticks: [1685, 1690, 1695, 1700, 1705], fmt: (v) => num(v), tip: (v) => num(v, 1) }} refs={[T.khoe]} />
    </figure>
  );
}

function HaiSo({ p }) {
  const ho = [[0, 0]], ban = [[0, 0]];
  let b = 0;
  TIN.forEach((x, i) => { b += x.ban; ho.push([i + 1, (i + 1) * BUOC]); ban.push([i + 1, b]); });
  return (
    <figure class="solo">
      <figcaption>Lãi lỗ cộng dồn qua {SO.tin} tin, tính bằng điểm. <i class="key dash" />kết quả nhóm đăng, <i class="key" />tài khoản của bạn. Vạch vàng là hòa vốn.</figcaption>
      <LineChart height={220} den={p === 1 ? undefined : p * SO.tin} label={`Sau ${SO.tin} tin, nhóm đăng ${diem(SO.nhom)}, tài khoản của bạn ${diem(SO.ban)}.`}
        series={[{ id: 'b', name: 'tài khoản của bạn', tone: 'white', points: ban }, { id: 'h', name: 'nhóm đăng', tone: 'dash', points: ho }]} tipX={(v) => <em>Sau {num(v)} tin</em>}
        x={{ min: 0, max: SO.tin, ticks: [0, 20, 40, 60], fmt: (v) => num(v), label: 'Số tin' }} y={{ min: -60, max: 400, ticks: [0, 100, 200, 300, 400], fmt: (v) => signed(v), tip: (v) => signed(v, 1) }} refs={[0]} />
    </figure>
  );
}

const MA = `if gia - moc >= 5:
    dang(f"Đã LONG ở {gia - 5}!")
    moc = gia
elif moc - gia >= 5:
    dang(f"Đã SHORT ở {gia + 5}!")
    moc = gia`;

function TheoTin({ guess, p, keep }) {
  const T = TIN_MAU, ve = useTien(`${p.gia}/${p.chay}`, 900);
  return (
    <div class="board">
      <div class="board-head"><h3>{p.chay ? `Theo đủ ${SO_PHIEN} phiên, mỗi tin một hợp đồng` : 'Phiên đầu tiên, tin thứ tư trong ngày'}</h3><span>Mô phỏng, giá lên xuống ngẫu nhiên</span></div>
      {!p.chay && <>
        <div class="b52-tin"><b>{gio(T.t)}, Thầy Cuội</b>Đã LONG ở {num(T.khoe, 1)}! Đang lãi {BUOC} điểm, ai vào theo vẫn kịp.</div>
        <Phien den={p.gia ? T.t + GIU : T.t} p={ve} />
        {!p.gia ? <><p>Điện thoại vừa rung là bạn bấm mua ngay. Lệnh của bạn khớp ở giá nào?</p><div class="actions"><button type="button" class="btn led" onClick={() => keep({ ...p, gia: 'cu' })}>{num(T.khoe, 1)}, như trong tin</button><button type="button" class="btn led" onClick={() => keep({ ...p, gia: 'nay' })}>{num(T.gia, 1)}, giá lúc này</button></div></>
          : <><p><b>{p.gia === 'nay' ? 'Đúng vậy.' : 'Mức giá đó đã qua rồi.'}</b> Lệnh của bạn khớp ở {num(T.gia, 1)}. Mười lăm phút sau giá là {num(T.ra, 1)}, bạn đóng vị thế và {tien(T.ban)}, tính cả phí. Trong nhóm, lệnh đó vẫn được ghi là thắng {BUOC} điểm.</p>
            <button type="button" class="btn led solid" onClick={() => keep({ ...p, chay: true })}>Theo tiếp cho hết {SO_PHIEN} phiên</button></>}
      </>}
      {p.chay && <>
        <div class="stats b52-ba">
          <Stat label="Kết quả nhóm đăng" value={`${SO.tin}/${SO.tin} thắng`} note={`${signed(SO.nhom)} điểm`} />
          <Stat label="Tài khoản của bạn" value={tien(SO.ban)} tone="down" note={`thắng ${SO.thang}/${SO.tin} lệnh`} />
          <Stat label={`${num(SO_NGUOI)} người khác cũng theo`} value={`${num(NGUOI.lo)} người lỗ`} note={`trung bình ${tien(NGUOI.tb)}`} />
        </div>
        <HaiSo p={ve} />
        <p>Bạn đã đoán: <b>{PHIEU[guess]}</b>. Tin nào của nhóm cũng “đúng”, vì họ chờ giá chạy xong {BUOC} điểm rồi mới đăng. Cả con bot AI chỉ có chừng này dòng code:</p>
        <pre class="b52-ma" aria-label="Code của con bot">{MA}</pre>
        {!p.tra && <button type="button" class="btn led solid" onClick={() => keep({ ...p, tra: true })}>Mở nhóm chat ra điều tra</button>}
      </>}
    </div>
  );
}

function DieuTra({ p, keep }) {
  const { hoi, danh, nop } = p, r = useRef(null);
  const dong = dongHien(hoi), con = LUOT - hoi.length, thay = timDuoc(danh), nham = batNham(danh);
  const bam = (id) => keep({ ...p, danh: danh.includes(id) ? danh.filter((x) => x !== id) : [...danh, id] });
  const Dong = (d) => {
    const on = danh.includes(d.id), The = nop ? 'div' : 'button', nut = nop ? {} : { type: 'button', 'aria-pressed': on, onClick: () => bam(d.id) };
    return (
      <The class={`b52-dong ${on ? 'b52-chon' : ''}`} {...nut}>
        <small>{d.gio ? `${d.gio}, ` : ''}{d.ai}</small><small>{on ? (nop ? (d.so || d.dang ? '✓ bạn nghi' : '✕ bạn nghi') : '✓ nghi') : nop && d.so ? `dấu hiệu ${d.so}` : ''}</small><span>{d.chu}</span>
      </The>
    );
  };
  // Sau khi nộp chỉ bày những dòng cần giải thích: nghi nhầm, hoặc câu trả lời không lộ ra dấu hiệu nào.
  const giai = dong.filter((d) => !d.so && (danh.includes(d.id) || d.id.startsWith('a-')));
  const doan = (
    <div class="b52-chat">
      {dong.slice(0, CHAT.length).map((d) => <Dong key={d.id} {...d} />)}
      {hoi.map((k) => [<p key={k} class="b52-toi">{CAU[k].hoi}</p>, ...CAU[k].dap.map((d) => <Dong key={d.id} {...d} />)])}
    </div>
  );
  const nopBai = () => { keep({ ...p, nop: true }); setTimeout(() => { r.current?.focus({ preventScroll: true }); r.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <div class="board b52-dau">
      <div class="board-head"><h3>Nhóm chat “Cây Đa AI”</h3><span>Tình huống giả định, tên lấy từ truyện cổ</span></div>
      {!nop && <p class="lead-in">Sách nêu bảy dấu hiệu lừa đảo. Bốn dấu hiệu nằm sẵn trong đoạn chat, còn ba dấu hiệu chỉ lộ ra khi bạn hỏi đúng câu. Hãy chạm vào những dòng bạn nghi, và hỏi thêm {LUOT} câu.</p>}
      {nop && (
        <div class="b52-ket" tabIndex={-1} ref={r}>
          <p><b>Bạn tìm được {thay.length}/7 dấu hiệu{nham ? `, nghi nhầm ${nham} dòng` : ''}.</b> {thay.length < 7 ? 'Dấu ✕ là những dấu hiệu bạn còn bỏ sót.' : nham ? 'Bạn tìm đủ cả bảy, nhưng nghi cả người vô can.' : 'Bạn cũng không nghi oan cho ai.'}</p>
          <ul class="b52-bay">{DAU_HIEU.map((d) => { const co = thay.includes(d.so); return <li key={d.so}><span aria-hidden="true">{co ? '✓' : '✕'}</span><span>{d.so}. {d.ten}</span><Page n={d.trang} /><small>{co || !d.cau || hoi.includes(d.cau) ? d.y : `Muốn thấy thì phải hỏi: “${CAU[d.cau].hoi}”`}</small></li>; })}</ul>
          {giai.length > 0 && <div class="b52-chat">{giai.map((d) => [<Dong key={d.id} {...d} />, <p key={`l${d.id}`} class="b52-loi">{d.loi}</p>])}</div>}
          <details><summary>Xem lại cả đoạn chat</summary>{doan}</details>
          {!p.bom && <div class="actions"><button type="button" class="btn led" onClick={() => keep({ ...p, hoi: [], danh: [], nop: undefined })}>Điều tra lại từ đầu</button></div>}
        </div>
      )}
      {!nop && doan}
      {!nop && <>
        {con > 0 && <><p><b>Hỏi Thầy Cuội, còn {con} lượt.</b> Nếu hỏi trúng chỗ, câu trả lời sẽ lộ ra một dấu hiệu.</p>
          <div class="b52-cau">{Object.entries(CAU).filter(([k]) => !hoi.includes(k)).map(([k, c]) => <button key={k} type="button" class="btn led" onClick={() => keep({ ...p, hoi: [...hoi, k] })}>{c.hoi}</button>)}</div></>}
        <button type="button" class="btn led solid" disabled={con > 0 || !danh.length} onClick={nopBai}>{con > 0 ? `Hỏi hết ${con} lượt rồi mới nộp báo cáo` : danh.length ? `Nộp báo cáo, nghi ${danh.length} dòng` : 'Chạm vào ít nhất một dòng bạn nghi'}</button>
      </>}
    </div>
  );
}

const XEP = {
  lua: ['Cũng là lừa đảo, vì tháng rồi còn lỗ', 'Bạn loại nhầm rồi. Người giao dịch thật thì phải có tháng lỗ. Bờm đưa sao kê đầy đủ, nhận sai khi được chỉ ra lỗi, và không xin ai đồng nào. Nhóm này không có dấu hiệu nào trong số bảy dấu hiệu.'],
  tin: ['Đáng tin, gửi 200 triệu nhờ chạy hộ', 'Khoan đã. Thật thà chưa chắc đã giỏi, và Bờm cũng không được phép nhận tiền giao dịch hộ. Chính Bờm đã từ chối. Không thấy dấu hiệu lừa đảo chỉ có nghĩa là bạn chưa có lý do để loại.'],
  chua: ['Chưa thấy dấu hiệu nào, nhưng vẫn không giao tiền', 'Hợp lý. Bờm có lệnh thua, có sao kê đầy đủ, có sửa lỗi, nên không có gì đáng nghi. Nhưng học cách viết code khác với giao tiền: tháng rồi Bờm vẫn lỗ, và muốn nhận tiền giao dịch hộ thì phải có giấy phép.'],
};
function NhomBom({ p, keep, unlock, unlocked, read }) {
  const r = useRef(null);
  const chon = (k) => { keep({ ...p, bom: k }); unlock(); setTimeout(() => r.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board b52-dau">
      <div class="board-head"><h3>Nhóm thứ hai: “Sổ tay của Bờm”</h3><span>Cũng là tình huống giả định</span></div>
      <div class="b52-chat">{BOM.map((d) => <div key={d.chu} class="b52-tin"><b>{d.ai}</b>{d.chu}</div>)}</div>
      {!p.bom ? <><p>Bạn nghĩ sao về nhóm này?</p><div class="b52-cau">{Object.entries(XEP).map(([k, [chu]]) => <button key={k} type="button" class="btn led" onClick={() => chon(k)}>{chu}</button>)}</div></>
        : <div class="verdict" tabIndex={-1} ref={r}><p><b>Bạn chọn: {XEP[p.bom][0].charAt(0).toLowerCase() + XEP[p.bom][0].slice(1)}.</b> {XEP[p.bom][1]}</p>
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}</div>}
    </div>
  );
}

function VuAn({ guess, play, keep, unlock, unlocked, read }) {
  const p = useMemo(() => ({ ...MOI, ...play }), [play]);
  return (
    <>
      <div class="lead"><h2>Theo tin của nhóm, rồi điều tra</h2><p>Trước hết, bạn cứ theo tin của nhóm như đã định. Sau đó, bạn mở đoạn chat ra để tìm xem họ làm thế nào.</p></div>
      <TheoTin {...{ guess, p, keep }} />
      {p.tra && <DieuTra p={p} keep={keep} />}
      {p.nop && <NhomBom {...{ p, keep, unlock, unlocked, read }} />}
      <p class="fine">Nhóm chat, người và tin nhắn đều do web dựng ra, không nói về tổ chức hay cá nhân nào có thật. Giá là mô phỏng. Mỗi lệnh giữ {GIU} phút, và phí là {num(PHI, 2)} điểm mỗi round trip theo mức cuối năm 2026.{!p.nop && ' Phần giải thích sẽ mở sau khi bạn xem xong nhóm thứ hai.'}</p>
    </>
  );
}

export default function Bai52() {
  return (
    <LessonShell id={52}
      intro={
        <div class="prose">
          <p>Một người bạn thêm bạn vào nhóm chat “Cây Đa AI”. Chủ nhóm tự xưng là Thầy Cuội, có con bot AI chuyên giao dịch hợp đồng VN30. Tuần này bot thắng 23/23 <Term k="lenh">lệnh</Term>, lệnh nào cũng có ảnh chụp màn hình.</p>
          <p>Nhóm mời bạn góp 200 triệu đồng. Nếu chưa tin, bạn có thể theo tin miễn phí trong {SO_PHIEN} phiên: cứ có tin là bạn vào ngay một <Term k="hopdongtuonglai">hợp đồng</Term>, rồi 15 phút sau thoát ra.</p>
        </div>
      }
      slip={{
        title: `Sau ${SO_PHIEN} phiên theo tin của nhóm, tài khoản của bạn ra sao?`,
        options: [
          { id: 'it', text: 'Lãi, nhưng ít hơn họ vì bạn vào chậm hơn một chút' },
          { id: 'nhu', text: 'Lãi gần bằng họ, vì tin nào cũng thắng' },
          { id: 'lo', text: 'Lỗ, dù tin nào của họ cũng thắng' },
          { id: 'hoa', text: 'Quanh hòa vốn, coi như xem cho biết' },
        ],
        say: (g) => PHIEU[g],
      }}
      sim={(p) => <VuAn {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{{ it: 'Bạn đoán lãi ít hơn họ.', nhu: 'Bạn đoán lãi gần bằng họ.', lo: 'Bạn đoán đúng.', hoa: 'Bạn đoán hòa vốn, và nếu chưa trừ phí thì gần đúng như vậy.' }[g]} Tài khoản của bạn {tien(SO.ban)}, còn nhóm thì khoe thắng {SO.tin}/{SO.tin}. Khi tin tới, giá đã đi xong đoạn đó rồi. Phần bạn thật sự giao dịch chỉ là đoạn ngẫu nhiên phía sau, trừ đi phí.</p>
          <p>Sách gọi những người đăng tin kiểu này là nhà giao dịch “cỗ máy thời gian” (<Page n="205" />). Giá tăng 5 điểm rồi thì họ đăng là đã long ở giá cũ, giảm 5 điểm rồi thì đăng là đã short (<Page n="206" />). Vì vậy có hai câu đáng hỏi nhất: có báo trước khi vào lệnh được không, và <Term k="saoke">sao kê</Term> đầy đủ đâu (<Page n="204" />)?</p>
          <p>Bảy dấu hiệu giúp bạn loại nhanh, nhưng không chứng nhận ai là đáng tin. Kẻ lừa đảo thường không biết lập trình (<Page n="207" />), nhưng người biết lập trình vẫn có thể lừa bạn. Những từ như AI, machine learning cũng hay được dùng để đánh lừa người mới (<Page n="204" />). Cuối cùng thì trò nào cũng dựa vào một lời hứa: kiếm tiền nhanh mà không có rủi ro (<Page n="207" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Bạn cũng nên kiểm tra thuật toán của chính mình. Nếu backtest cho lệnh khớp ở đúng mức giá vừa tạo ra <Term k="tinhieu">tín hiệu</Term>, thì nó cũng đang mua trong quá khứ như Thầy Cuội. Giá khớp phải là mức giá có sau tín hiệu.</p>
          <HienNay k="canh-bao-nhom-kin" />
          <HienNay k="giay-phep-tu-van" />
          <HienNay k="canh-bao-robot-ai" />
        </>
      }
    />
  );
}
