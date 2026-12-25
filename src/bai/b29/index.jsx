import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider, Switch } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy, XepThe } from '../../ui/hinh.jsx';
import { num } from '../../core/format.js';
import { CACH, demHoi, demMu, du, HAN_MUC, hoiGia, KET_CUC, MA_THAT, NGHI, nghiItNhat, SO_MA, SU_THAT, TONG, TRA_LOI, tronVen, VIEC } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b29.css';

const DOAN = { 'gui-lai': 'gửi lại ngay', hoi: 'hỏi xem lệnh đang ở đâu', thoi: 'coi như chưa đặt được', 'huy-gui': 'hủy rồi gửi lại' };
const giay = (s) => `${num(s, Number.isInteger(s) ? 0 : 1)} giây`;
const phut = (s) => `${num(s / 60, 0)} phút`;

function KetCuc({ d, ten, tien }) {
  return <Bars label={ten} tien={tien} max={TONG} fmt={(v) => num(v)} rows={Object.entries(KET_CUC).map(([k, t]) => ({ id: k, ten: t.ten, note: t.y, v: d[k] }))} />;
}

const CHE = {
  doi: (n) => `Có ${num(n)} lần bạn có hai lệnh mua thay vì một, khớp hết thì giữ gấp đôi số hợp đồng định mua. Khi đó nếu giá giảm 10 điểm thì bạn lỗ 2 triệu đồng thay vì 1 triệu.`,
  lech: (n) => `Có ${num(n)} lần chương trình ghi nhận khác với tài khoản thật. Vị thế nào chương trình không biết thì lúc lỗ nó cũng không cắt.`,
  lo: (n) => `Có ${num(n)} lần tín hiệu xuất hiện mà lệnh không bao giờ được gửi tới nơi.`,
};
const cheBai = (d) => ['doi', 'lech', 'lo'].filter((k) => d[k]).map((k) => CHE[k](d[k])).join(' ');

function GuiLenh({ guess, play, keep, unlock, unlocked, read }) {
  const cach = play?.cach ?? (guess === 'hoi' ? 'gui-lai' : guess), xep = play?.xep ?? {}, chay = play?.chay, lan = play?.lan ?? 0;
  const C = CACH[cach], d = demMu(cach), dHoi = chay && demHoi(chay), xong = chay && tronVen(chay);
  const doi = chay && TRA_LOI.some((t) => chay[t.id] !== xep[t.id]);
  const kq = useRef(null), tien = useTien(lan, 900);
  const chayThu = () => { keep({ chay: xep, lan: lan + 1 }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };

  return (
    <>
      <div class="lead">
        <h2>Một lỗi timeout, ba khả năng</h2>
        <p>Log của bạn chỉ có đúng hai dòng dưới đây. Còn cái lệnh thì đang ở một trong ba tình trạng, và nhìn log bạn không biết được là tình trạng nào.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Log lúc 9:41</h3><span>Mô phỏng, tỷ lệ của ba tình trạng là giả định</span></div>
        <div class="b29-may"><p>09:41:07 gửi lệnh mua 1 hợp đồng, request ID B-0417</p><p>09:41:09 timeout sau 2 giây, không có phản hồi</p></div>
        <Segments label="Nếu chương trình xử lý ngay mà không hỏi lại" value={cach} onChange={(v) => keep({ cach: v })} options={Object.entries(CACH).map(([v, c]) => ({ v, ten: c.ten }))} />
        <NhatKy label={`Kết quả khi chương trình chọn: ${C.ten}`} cot={['Tình trạng thật', 'Số lần', 'Tài khoản có', 'Chương trình tưởng có']}
          dong={MA_THAT.map((t) => ({ id: t, o: [SU_THAT[t].ten, num(SU_THAT[t].lan), C.kq[t][2] === 'dung' ? C.kq[t][0] : <b>{C.kq[t][0]}</b>, C.kq[t][1]] }))} />
        <p class="b29-chu">{guess !== 'hoi' && cach === guess ? <b>Đây là cách bạn đã chọn. </b> : ''}Trong {num(TONG)} lần timeout, {d.dung ? `chỉ ${num(d.dung)} lần kết quả đúng như bạn muốn.` : 'không có lần nào kết quả đúng như bạn muốn.'} {cheBai(d)}</p>
      </div>
      <div class="board b29-hai">
        <div class="board-head"><h3>Cách còn lại: hỏi theo request ID B-0417</h3><span>{guess === 'hoi' ? 'Bạn đã chọn cách này' : 'Viết tiếp khối except'}</span></div>
        <p class="b29-chu">Khi hỏi lại, bạn sẽ gặp một trong bốn kết quả dưới đây. Với từng kết quả, chương trình nên làm gì? Xếp đủ bốn thẻ rồi chạy thử {num(TONG)} lần timeout.</p>
        <XepThe the={TRA_LOI} nhom={VIEC} xep={xep} onXep={(t, n) => keep({ xep: { ...xep, [t]: n } })} khoa={xong} />
        {!xong && <button type="button" class="btn led solid" disabled={!du(xep) || (chay && !doi)} onClick={chayThu}>{chay && !doi ? 'Đổi chỗ một thẻ rồi chạy lại' : `Chạy thử ${num(TONG)} lần timeout`}</button>}
        {dHoi && (
          <div class="verdict" ref={kq} tabIndex={-1}>
            <KetCuc tien={tien} d={dHoi} ten="Kết quả của khối except bạn vừa ghép" />
            <p>{xong ? <><b>Cả {num(TONG)} lần, bạn đều có đúng 1 lệnh và chương trình biết điều đó.</b> Khối except này chỉ gửi lại khi công ty chứng khoán trả lời chắc chắn là không có lệnh nào mang ID đó.</> : <><b>Khối except này vẫn còn lỗ hổng.</b> {cheBai(dHoi)}</>}{doi && ' (Đây là kết quả của lần xếp trước.)'}</p>
            {!xong && lan > 2 && <p class="hint">Gợi ý: trong bốn kết quả, chỉ có một kết quả cho phép gửi lại lệnh. Còn khi câu hỏi cũng bị timeout, bạn chưa biết thêm được gì so với lúc đầu.</p>}
          </div>
        )}
      </div>
      {xong ? <HoiGia play={play} keep={keep} unlock={unlock} unlocked={unlocked} read={read} /> : <p class="fine">Khi cả {num(TONG)} lần đều cho kết quả đúng, bạn sẽ sang việc thứ hai là theo dõi giá.</p>}
    </>
  );
}

function HoiGia({ play, keep, unlock, unlocked, read }) {
  const [i, setI] = useState(play?.nghi ?? 2), thu = play?.thu ?? [2], day = !!play?.day;
  const p = NGHI[i], k = hoiGia(p), song = k.het === null ? 60 : Math.round(k.het / 60);
  const tha = (v) => keep({ nghi: v, thu: thu.includes(v) ? thu : [...thu, v] });
  return (
    <div class="board b29-hai">
      <div class="board-head"><h3>Việc thứ hai: theo dõi giá {SO_MA} mã</h3><span>Hạn mức {num(HAN_MUC)} lượt gọi mỗi giờ, theo mức của DNSE</span></div>
      <p class="b29-chu">Chương trình hỏi giá từng mã qua REST, xong {SO_MA} mã thì nghỉ một lúc rồi hỏi lại từ đầu. Bạn hãy tìm nhịp hỏi sao cho trong suốt một giờ, giá không lúc nào cũ quá 5 giây.</p>
      <div class="controls"><Slider label="Mỗi mã được hỏi lại sau" value={i} min={0} max={NGHI.length - 1} fmt={(v) => giay(NGHI[v])} disabled={day} onInput={setI} onChange={tha} /></div>
      <div class="stats">
        <Stat label="Số lượt gọi mỗi giờ" value={day ? '0' : num(k.luot)} note={day ? 'không cần hỏi nữa' : k.het === null ? 'trong hạn mức' : 'vượt hạn mức'} />
        <Stat label="Dùng hết hạn mức sau" value={day || k.het === null ? 'không hết' : phut(k.het)} />
        <Stat label="Không có giá mới" value={day || k.het === null ? '0 phút' : phut(k.mu)} note="trong mỗi giờ" />
        <Stat label="Giá có lúc cũ tới" value={day ? 'dưới 1 giây' : k.het === null ? giay(k.cuNhat) : phut(k.cuNhat)} note={day ? 'chỉ còn latency của mạng' : 'rồi mới được cập nhật'} />
      </div>
      <figure>
        <figcaption class="hint">Một giờ, mỗi ô là một phút. Ô rỗng là phút mà yêu cầu bị từ chối vì đã hết hạn mức.</figcaption>
        <div class="b29-gio" role="img" aria-label={day ? 'Cả 60 phút đều có giá.' : `${song} phút đầu có giá, ${60 - song} phút sau bị từ chối.`}>{Array.from({ length: 60 }, (_, m) => <i key={m} class={!day && m >= song ? 'mu' : ''} />)}</div>
        <p class="b29-moc" aria-hidden="true"><span>phút 0</span><span>30</span><span>60</span></p>
      </figure>
      <p class="b29-chu" aria-live="polite">{day ? <>Mỗi khi giá đổi, công ty chứng khoán tự đẩy giá mới sang. Bạn không tốn lượt gọi nào mà vẫn biết ngay. Đổi lại, chương trình phải giữ kết nối luôn mở và tự kết nối lại khi bị đứt.</>
        : k.het !== null ? <>Hỏi dày như vậy thì giá rất mới, nhưng chỉ {phut(k.het)} là dùng hết hạn mức. Từ đó tới hết giờ, chương trình không nhận được giá nào nữa.</>
          : <>Nhịp này không vượt hạn mức, nhưng có lúc giá đã cũ tới {giay(k.cuNhat)}, quá mức 5 giây.</>}</p>
      {thu.length < 3 && !day ? <p class="hint">Bạn thử thêm {3 - thu.length} nhịp nữa, dày hơn hoặc thưa hơn đều được.</p> : (
        <div class="verdict">
          {!day && <p>Chia hạn mức cho {SO_MA} mã thì mỗi mã chỉ được hỏi {num(nghiItNhat, 1)} giây một lần. Vì vậy nếu cứ hỏi từng lượt qua REST thì không có nhịp nào đạt yêu cầu.</p>}
          <Switch label="Không hỏi nữa, chuyển sang streaming" note="Giá đổi là được gửi sang ngay, qua FIX hoặc WebSocket" checked={day} onChange={(v) => { keep({ day: v }); if (v) unlock(); }} />
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
        </div>
      )}
    </div>
  );
}

const MO_DAU = {
  'gui-lai': 'Nếu gửi lại ngay thì trong 850 trên 1.000 lần, bạn sẽ có hai lệnh thay vì một, vì thật ra lệnh đầu đã tới nơi.',
  'huy-gui': 'Nếu hủy rồi gửi lại, bạn vẫn giữ gấp đôi ở 600 trên 1.000 lần, vì lệnh đã khớp thì không hủy được nữa.',
  thoi: 'Nếu coi như chưa đặt được thì trong 850 trên 1.000 lần, lệnh đã tới nơi mà chương trình không hề biết.',
  hoi: 'Hỏi lại đúng là việc cần làm đầu tiên. Ba cách xử lý ngay đều sai ở ít nhất 600 trên 1.000 lần.',
};

export default function Bai29() {
  return (
    <LessonShell id={29}
      intro={
        <div class="prose">
          <p>Lúc 9:41:07, code Python của bạn gửi lệnh mua 1 <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30 qua <Term k="api">API</Term> của <Term k="congtychungkhoan">công ty chứng khoán</Term>. Hai giây sau, thư viện báo lỗi timeout mà không có phản hồi nào trả về.</p>
          <p>Trong lúc đó giá vẫn đang chạy. Con trỏ của bạn đang nằm trong khối <code>except TimeoutError:</code> và bạn phải viết dòng tiếp theo.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Dòng tiếp theo sẽ làm gì?',
        options: [
          { id: 'gui-lai', text: 'Gửi lại đúng lệnh đó, chắc chỉ là mạng chập chờn' },
          { id: 'huy-gui', text: 'Gửi lệnh hủy cho chắc, rồi gửi lại' },
          { id: 'thoi', text: 'Coi như chưa đặt được, chờ tín hiệu sau' },
          { id: 'hoi', text: 'Hỏi xem lệnh vừa rồi đang ở đâu' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <GuiLenh {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Timeout chỉ có nghĩa là bạn chưa biết kết quả. Muốn hỏi lại được thì phải gắn cho mỗi lệnh một <Term k="matudat">request ID</Term> trước khi gửi (ý này ngoài sách).</p>
          <p>Sách chia API thành ba loại (<Page n="99" />). Với <Term k="rest">REST</Term>, bạn hỏi thì mới có dữ liệu. Với <Term k="fix">FIX</Term>, có tin mới là bên kia tự gửi sang (<Term k="streaming">streaming</Term>). Sách xếp cả RPC vào nhóm tự gửi, chỗ này chưa đúng (xem <a href="#/dinh-chinh">Đính chính</a>). Thứ chỉ cần biết một lần thì hỏi, còn giá đổi liên tục thì nên dùng streaming.</p>
          <p>Ở Việt Nam, một vòng lấy giá, xem <Term k="vithe">vị thế</Term> rồi đặt lệnh mất khoảng 2 giây, còn ở các thị trường phát triển có thể tới hàng nghìn vòng mỗi giây (<Page n="99" />). Trước lệnh đầu tiên, bạn còn phải lo xác thực, lấy key, kiểm tra tốc độ và bảo mật. Mới bắt đầu thì nên chọn API dễ dùng, ổn định, có người hỗ trợ. Khi giao dịch khối lượng lớn mới cần ưu tiên phí (<Page n="100" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Từ giờ, mọi lệnh thuật toán của bạn gửi đi đều có request ID, và khi bị timeout thì nó hỏi trước rồi mới gửi lại. Năm 2023, sách gợi ý SSI và BSC cho người mới, DNSE cho người giao dịch khối lượng lớn (<Page n="100" />). Còn hiện nay thì như sau:</p>
          <HienNay k="api-noi-nao-mo" />
          <HienNay k="dnse-api-han-muc" />
          <HienNay k="ssi-api-v2-ngung" />
        </>
      }
    />
  );
}
