import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { ConDung } from '../b60/con-dung.jsx';
import { dienBien, gio, lamDuoc, LUC_DAU, MOI_PHUT, PHIEU, sachSe, TEP, TOT_NHAT, TRONG, VIEC } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b62.css';

const tr = (nghin) => `${num(nghin / 1000, 1)} triệu`;
const Ma = ({ children, ten }) => <code class={ten ? 'b62-ma b62-ten' : 'b62-ma'}>{children}</code>;

// Người cầm file làm được gì. Hai dòng đầu và dòng ba ứng với hai nửa của API trong sách, tr. 244.
function LamDuoc({ gui }) {
  const q = lamDuoc(gui);
  const dong = [
    ['Tải giá', q.gia, 'phần dữ liệu của API'], ['Xem tiền và vị thế của bạn', q.xem, 'phần giao dịch của API'], ['Đặt, sửa, hủy lệnh trên tài khoản của bạn', q.dat, 'phần giao dịch của API'],
    ['Gọi điện giả làm công ty chứng khoán, đọc đúng số tài khoản của bạn', q.lua, 'không cần tới API'],
  ];
  return (
    <table class="quote b62-quyen">
      <caption class="sr">Người có file này làm được những gì</caption>
      <thead><tr><th scope="col">Người có file này có thể</th><th scope="col">Kết quả</th></tr></thead>
      <tbody>{dong.map(([t, co, y]) => <tr key={t}><th scope="row">{t}<small>{y}</small></th><td>{co ? 'Được' : 'Không'}</td></tr>)}</tbody>
    </table>
  );
}

const KE_1 = {
  ca: 'Cộng tác viên chép luôn file vào repo chung cho tiện chạy, mà repo đó lại để public.',
  'bo-secret': 'Bạn đã xóa API_SECRET nên tưởng thế là hết phần nhạy cảm. Cộng tác viên chép file vào repo chung, repo đó để public, và dòng ACCESS_TOKEN vẫn còn nguyên trong file.',
  'tu-xoa': 'Sau một phút thì tin nhắn tự xóa, nhưng lúc đó file đã nằm trên máy của cộng tác viên. Anh ấy chép nó vào repo chung, mà repo đó lại để public.',
  mau: 'File mẫu của bạn không có gì để lộ. Nhưng sáng nay một người khác trong nhóm đã push file thật của desk lên repo chung, mà repo đó lại để public.',
};
function BuocMot({ guess, tiep }) {
  const gui = guess === 'mau' ? PHIEU.ca : PHIEU[guess];
  return (
    <>
      <div class="lead"><h2>File đã lọt ra ngoài</h2><p>{KE_1[guess]}</p></div>
      <div class="board">
        <div class="board-head"><h3>File config trong repo, 10:02</h3><span>File mô phỏng, mọi key đều là giả</span></div>
        <NhatKy label="Các dòng trong file" cot={['Dòng', 'Giá trị ai cũng đọc được']} dong={TEP.map((d) => ({ id: d.id, tone: gui.includes(d.id) ? undefined : 'mo', o: [<Ma ten>{d.ten}</Ma>, <Ma>{gui.includes(d.id) ? d.gia : 'đã xóa'}</Ma>] }))} />
        <LamDuoc gui={gui} />
        <p class="verdict"><b>10:04, tài khoản của bạn có lệnh lạ.</b> Có những con bot quét các repo public suốt ngày đêm để tìm key. Kẻ lạ bắt tài khoản của bạn mua giá cao rồi bán giá thấp, còn đứng ở phía bên kia mỗi lệnh là tài khoản của chúng. Mỗi phút bạn mất {num(MOI_PHUT)} nghìn đồng.</p>
        <div class="actions"><button type="button" class="btn led solid" onClick={tiep}>Xử lý ngay</button></div>
      </div>
    </>
  );
}

function BuocHai({ p, keep, tiep, dau }) {
  const viec = p.viec ?? [], d = dienBien(viec), cuoi = d.dong.at(-1);
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}><h2>Mỗi phút mất {num(MOI_PHUT)} nghìn đồng</h2><p>Mỗi lúc bạn chỉ làm được một việc, mà việc nào cũng tốn thời gian. Bạn làm gì trước?</p></div>
      <div class="board">
        <div class="board-head"><h3>{gio(LUC_DAU + d.phut)}, {d.xong ? 'đã xử lý xong' : d.chan ? 'lệnh lạ đã dừng' : 'lệnh lạ vẫn đang vào'}</h3><span>Kịch bản mô phỏng</span></div>
        <div class="stats b62-hai">
          <Stat label="Đã mất" value={d.mat ? `${tr(d.mat)} đồng` : '0 đồng'} tone={d.mat ? 'down' : undefined} />
          <Stat label="Key bị lộ" value={d.chan ? 'hết hiệu lực' : 'vẫn dùng được'} />
        </div>
        {d.dong.length > 0 && <NhatKy label="Những việc bạn đã làm" cot={['Lúc', 'Việc', 'Tổng đã mất']} dong={d.dong.map((x) => ({ id: x.id, o: [gio(x.gio), VIEC[x.k].ten, tr(x.mat)] }))} />}
        {cuoi && <p aria-live="polite">{cuoi.y}{d.chan && !d.xong ? ' Giờ bạn cần xem chúng có để lại vị thế nào không.' : ''}</p>}
        {!d.xong && (
          <div class="b62-viec" role="group" aria-label="Chọn việc làm tiếp theo">
            {Object.entries(VIEC).filter(([k, v]) => !viec.includes(k) && !(d.chan && v.dung)).map(([k, v]) => <button key={k} type="button" class="btn led" onClick={() => keep({ viec: [...viec, k] })}><span>{v.ten}</span><small>{v.phut} phút</small></button>)}
            {d.chan && viec.includes('soLenh') && <button type="button" class="btn led" onClick={() => keep({ viec: [...viec, 'soLenh'] })}><span>{VIEC.soLenh.ten}, lần nữa</span><small>1 phút</small></button>}
          </div>
        )}
        {d.xong && (
          <div class="verdict">
            <p><b>Bạn mất {tr(d.mat)} đồng.</b> {d.mat === TOT_NHAT ? 'Đó là mức thấp nhất có thể, vì bạn đã hủy key trước rồi mới làm những việc khác.' : `Nếu hủy key ngay từ đầu thì bạn chỉ mất ${tr(TOT_NHAT)}. Một khi key đã bị copy thì xóa file, đổi mật khẩu hay tắt laptop đều không đụng được tới bản mà kẻ lạ đang giữ.`}</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={tiep}>Soạn lại file cho cộng tác viên</button></div>
          </div>
        )}
      </div>
      <p class="fine">Trong mô phỏng này, bạn hủy key thì access token lấy từ key đó cũng hết hiệu lực theo. Ngoài đời, bạn nên hỏi trước công ty chứng khoán của mình về chuyện này. Số tiền mất mỗi phút do bài đặt ra.</p>
    </>
  );
}

function BuocBa({ p, keep, unlock, unlocked, read, dau }) {
  const gui = p.gui ?? TEP.map((d) => d.id), cham = !!p.cham, dung = sachSe(gui), q = lamDuoc(gui);
  const doi = (id) => keep({ gui: gui.includes(id) ? gui.filter((x) => x !== id) : [...gui, id], cham: false });
  const sai = TEP.filter((d) => gui.includes(d.id) !== (d.nhom === 'chung'));
  return (
    <>
      <div class="lead" ref={dau} tabIndex={-1}><h2>Dòng nào gửi, dòng nào để trống?</h2><p>Cộng tác viên cần chạy ra đúng kết quả như bạn, ngoài ra không cần gì hơn. Bạn chạm vào một dòng để đổi giữa gửi nguyên và để trống. Dòng để trống sẽ ghi “changeme” như file mẫu trong sách (<Page n="247" />).</p></div>
      <div class="board">
        <div class="board-head"><h3>File mẫu</h3><span>Mọi key ở đây đều là giả</span></div>
        <div class="b62-tep"><NhatKy label="Chọn những dòng gửi nguyên giá trị" cot={['Dòng', 'Người nhận thấy']} picked={gui} onPick={unlocked ? undefined : doi} dong={TEP.map((d) => ({ id: d.id, o: [d.ten, gui.includes(d.id) ? d.gia : TRONG] }))} /></div>
        {!unlocked && <div class="actions"><button type="button" class="btn led solid" disabled={cham} onClick={() => { keep({ cham: true, lan: Math.min(999, (p.lan ?? 0) + 1) }); if (dung) unlock(); }}>{cham ? 'Đã gửi thử, bạn sửa rồi gửi lại nhé' : 'Gửi thử file này'}</button></div>}
        {cham && !dung && (
          <div class="verdict" aria-live="polite">
            <p><b>Còn {sai.length} dòng chưa ổn.</b> {q.dat ? 'Ai có file này vẫn đặt được lệnh thay bạn.' : q.xem ? 'Ai có file này vẫn xem được tiền và vị thế của bạn.' : q.lua ? 'Key thì an toàn rồi, nhưng số tài khoản vẫn còn trong file.' : ''} {q.chay ? '' : 'Cộng tác viên cũng chưa chạy ra được kết quả giống bạn.'}</p>
            <ul class="b62-sai">{sai.slice(0, 3).map((d) => <li key={d.id}><Ma>{d.ten}</Ma> {d.y}</li>)}</ul>
          </div>
        )}
        {unlocked && (
          <div class="verdict">
            <p><b>Bạn gửi năm dòng và để trống bốn dòng.</b> Cộng tác viên chạy được thuật toán với đúng tham số của bạn, còn key thì mỗi người tự tạo rồi tự điền trên máy của mình. Trên máy bạn, bốn dòng đó cũng không nên nằm trong code. Bạn hãy để chúng trong biến môi trường, tách hẳn khỏi file tham số.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
          </div>
        )}
      </div>
      {!unlocked && <p class="fine">Phần giải thích sẽ mở khi file bạn gửi không lộ gì mà cộng tác viên vẫn chạy được.</p>}
    </>
  );
}

function LoKhoa({ guess, play, keep, unlock, unlocked, read }) {
  const p = { chang: 1, ...play }, dau = useRef(null);
  const sang = (n) => { keep({ chang: n }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  if (p.chang === 1) return <BuocMot guess={guess} tiep={() => sang(2)} />;
  if (p.chang === 2) return <BuocHai p={p} keep={keep} tiep={() => sang(3)} dau={dau} />;
  return <BuocBa p={p} keep={keep} unlock={unlock} unlocked={unlocked} read={read} dau={dau} />;
}

const NOI = { ca: 'gửi cả file', 'bo-secret': 'xóa dòng API_SECRET rồi gửi', 'tu-xoa': 'gửi cả file qua tin nhắn tự xóa', mau: 'gửi file mẫu, để trống những dòng riêng tư' };
const MO_DAU = {
  ca: 'Bạn gửi cả file. Người nhận có tử tế tới đâu thì key cũng đã ra khỏi tay bạn.',
  'bo-secret': 'Bạn xóa một dòng nguy hiểm nhưng bỏ sót dòng nguy hiểm hơn: access token lấy bằng OTP mới là thứ đặt được lệnh.',
  'tu-xoa': 'Tin nhắn thì tự xóa, nhưng file mà cộng tác viên đã tải về máy thì vẫn còn đó.',
  mau: 'Bạn chọn đúng. File mẫu vẫn giữ các tham số, còn key thì ai chạy người đó tự điền.',
};
const CON = [
  { ten: 'API có hai phần, dữ liệu và giao dịch, tr. 244', con: true, y: 'Vẫn đúng, và cũng là cách chia hợp lý khi bạn cấp quyền cho chương trình.' },
  { ten: 'Dùng OTP để xác nhận, tr. 245', con: true, y: 'Vẫn cần, nhưng nay dùng lúc xin quyền đặt lệnh.' },
  { ten: 'Đăng ký ở chi nhánh, tr. 244', con: false, y: 'SSI nay có trang đăng ký trên mạng, nhưng hai trang hướng dẫn của họ đang ghi khác nhau.' },
  { ten: 'Bấm biểu tượng chìa khóa trên iBoard để nhận bốn chuỗi, tr. 245', con: false, y: 'Nay bạn tạo key ở trang dành cho lập trình viên và chỉ nhận hai chuỗi.' },
];

export default function Bai62() {
  return (
    <LessonShell id={62}
      intro={
        <div class="prose">
          <p>Lúc 9 giờ 40 sáng, bạn vừa tạo xong <Term k="khoaapi">API key</Term> ở công ty chứng khoán. Sau đó bạn nhập <Term k="otp">OTP</Term> để lấy access token, tức là chuỗi cho phép chương trình đặt lệnh. Tài khoản đang có 40 triệu đồng. Key, token và tham số của <Term k="thuattoan">thuật toán</Term> đều nằm chung trong một file config.</p>
          <p>Cộng tác viên của desk nhắn: “Gửi mình file config để mình chạy thử giúp nhé. Trước 10 giờ mình phải push code lên repo chung rồi.”</p>
          <p class="fine">Bài này chỉ dùng key giả. Web không bao giờ hỏi key hay mật khẩu thật của bạn.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn gửi gì cho cộng tác viên?',
        options: [
          { id: 'ca', text: 'Gửi cả file, vì là người quen và chỉ chạy thử một lần' },
          { id: 'bo-secret', text: 'Xóa dòng API_SECRET rồi gửi, các dòng khác giữ nguyên' },
          { id: 'tu-xoa', text: 'Gửi cả file, nhưng bằng tin nhắn tự xóa sau một phút' },
          { id: 'mau', text: 'Gửi file mẫu: giữ các tham số, để trống những dòng riêng tư' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <LoKhoa {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Theo thông tin ngày 31/3/2023 trong sách, <Term k="api">API</Term> của SSI gồm hai phần (<Page n="244" />). Phần dữ liệu cho bạn lấy giá trực tiếp, giá quá khứ dạng <Term k="ohlcv">OHLC</Term> và rổ chỉ số. Phần giao dịch cho bạn đặt, sửa, hủy lệnh, xem tiền và danh mục, theo dõi trạng thái lệnh. Lộ phần đầu thì phiền, còn lộ phần sau là mất tiền. Vì vậy, chương trình nào cần quyền gì thì bạn chỉ cấp đúng quyền đó.</p>
          <p>Bộ key trong sách có bốn chuỗi, tạo trên iBoard và xác nhận bằng OTP. Sách chỉ bảo bạn lưu lại (<Page n="245" />), chứ không nhắc rằng ConsumerSecret và PrivateKey phải giữ kín, cũng không nói nếu lộ thì phải làm gì. Trước khi tạo key, bạn nên xem sẵn cách hủy key.</p>
          <p>Kẻ lạ cũng không cần rút tiền. Chúng chỉ cần bắt tài khoản của bạn mua đắt, bán rẻ cho tài khoản của chúng là tiền đã đổi chủ.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <ConDung dong={CON} />
          <HienNay k="ssi-api-dang-ky" />
          <HienNay k="ssi-api-khoa" />
          <HienNay k="ssi-api-v2-ngung" />
        </>
      }
    />
  );
}
