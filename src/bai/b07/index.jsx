import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Rich, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { cho, LUAT, saiCua, THU } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b07.css';

const NGUOI = { lai: 'Người làm chiến lược', lenh: 'Người đặt lệnh' };
const SAY = { lai: 'giao cho người làm chiến lược', lenh: 'giao cho người đặt lệnh', 'ca-hai': 'cả hai cùng bàn lại', bam: 'bấm mua một lần' };
const THU1 = {
  lenh: ['Bạn giao đúng người.', 'Người đặt lệnh không hỏi vì sao mua. Anh chia 1.000.000 cổ phiếu thành hàng nghìn lệnh nhỏ, rải từ sáng tới chiều. Cuối ngày quỹ có đủ cổ phiếu, với giá mua sát mức trung bình trong ngày.'],
  lai: ['Bạn giao nhầm người.', 'Người làm chiến lược đánh giá lại công ty, thấy một mã khác đáng mua hơn và xin đổi. Quỹ trả lời là đã chốt rồi. Hết ngày vẫn chưa mua được cổ phiếu nào.'],
  'ca-hai': ['Bạn làm chậm mất nửa ngày.', 'Hai người họp tới trưa xem có nên mua không, trong khi quỹ đã quyết định rồi. Buổi chiều phải mua dồn nên giá bị đẩy lên. Việc này chỉ cần người đặt lệnh.'],
  bam: ['Bạn vừa mua đắt.', 'Lệnh mua một lần lấy hết hàng của những người bán rẻ, rồi phải lấy tiếp của những người bán đắt hơn. Quỹ có đủ cổ phiếu, nhưng giá mua cao hơn hẳn giá lúc bấm nút. Việc này cần người đặt lệnh.'],
};
const n = (ds) => ds.map((x) => `${x}`).join(', ').replace(/, (\d+)$/, ' và $1');

function HopThu({ guess, play, keep, unlock, unlocked, read }) {
  const giao = play?.giao ?? [], den = play?.den ?? 2, luat = play?.luat ?? [];
  const [chac, setChac] = useState(null);
  const ketQua = useRef(null), bang = useRef(null);
  const thu = THU.find((t) => t.id === den);
  const da = giao[den - 2];
  const toi = (r) => setTimeout(() => r.current?.focus({ preventScroll: true }), 0);

  const dua = (ai) => { keep({ den, giao: [...giao, { n: ai, c: chac === 'chac' }] }); setChac(null); toi(ketQua); };
  const tiep = () => { keep({ den: den + 1 }); toi(den === 8 ? bang : ketQua); };
  const thu1Dung = guess === 'lenh';
  const chamXong = giao.map((g, i) => ({ ...g, t: THU[i + 1], ok: g.n === cho(THU[i + 1]) }));
  const dung = chamXong.filter((x) => x.ok).length + (thu1Dung ? 1 : 0);
  const chacMaSai = chamXong.filter((x) => x.c && !x.ok);
  const [mo, d1] = THU1[guess];
  const saiNay = luat.length ? saiCua(luat[luat.length - 1]) : [];

  return (
    <>
      <div class="lead">
        <h2>Bảy email còn lại</h2>
        <p><b>Email 1: {mo}</b> {d1}</p>
      </div>
      {thu && (
        <div class="b07-thu">
          <p class="b07-so">Email {den} trong 8</p>
          <p class="b07-chu"><Rich text={thu.chu} /></p>
          {!da ? (
            <>
              <Segments label="Bạn chắc tới đâu?" value={chac} onChange={setChac} options={[{ v: 'doan', ten: 'Đang đoán' }, { v: 'chac', ten: 'Chắc' }]} />
              <div class="actions">
                <button type="button" class="btn" disabled={!chac} onClick={() => dua('lai')}>Giao người làm chiến lược</button>
                <button type="button" class="btn" disabled={!chac} onClick={() => dua('lenh')}>Giao người đặt lệnh</button>
              </div>
              {!chac && <p class="fine">Bạn chọn mức chắc chắn trước thì mới giao việc được.</p>}
            </>
          ) : (
            <div class="b07-kq" tabIndex={-1} ref={ketQua}>
              <p><b>{da.n === cho(thu) ? `Đúng, đây là việc của ${NGUOI[da.n].toLowerCase()}.` : `Nhầm rồi, đây là việc của ${NGUOI[cho(thu)].toLowerCase()}.`}</b> {da.n === cho(thu) ? thu.dung : thu.sai}</p>
              <button type="button" class="btn" onClick={tiep}>{den === 8 ? 'Đọc xong hộp thư, tìm luật chia việc' : `Mở email ${den + 1}`}</button>
            </div>
          )}
        </div>
      )}
      <div class="b07-ghe">
        {['lai', 'lenh'].map((k) => (
          <section key={k} aria-label={NGUOI[k]}>
            <h3>{NGUOI[k]}</h3>
            <ul>{THU.filter((t) => cho(t) === k && (t.id === 1 || t.id < den || (t.id === den && da))).map((t) => <li key={t.id}><b>{t.id}</b><span>{t.tom}</span></li>)}</ul>
          </section>
        ))}
      </div>
      {!thu && (
        <div class="board">
          <div class="board-head"><h3>Tìm một luật chia đúng cả tám email</h3><span>Tình huống mô phỏng</span></div>
          <p class="lead-in" tabIndex={-1} ref={bang}>Bạn giao đúng {dung} trên 8 email. {chacMaSai.length ? `Có ${chacMaSai.length} email bạn nói chắc mà vẫn nhầm, là email ${n(chacMaSai.map((x) => x.t.id))}.` : 'Không có email nào bạn nói chắc mà lại nhầm.'} Ngày mai sẽ có email mới, nên bạn cần một luật dùng được lâu dài. Hãy chọn một luật để thử trên tám email vừa rồi.</p>
          <div class="b07-luat" role="group" aria-label="Các luật để thử">
            {LUAT.map((l) => {
              const daThu = luat.includes(l.id), sai = saiCua(l.id);
              return <button key={l.id} type="button" class="btn led" aria-pressed={luat[luat.length - 1] === l.id} onClick={() => { keep({ den, luat: [...luat.filter((x) => x !== l.id), l.id] }); if (!sai.length) unlock(); }}>
                <span>{l.ten}</span><small>{daThu ? (sai.length ? `sai ${sai.length} email` : 'đúng cả 8') : 'chưa thử'}</small></button>;
            })}
          </div>
          {luat.length > 0 && <ThuLuat id={luat[luat.length - 1]} />}
          {luat.length > 0 && (
            <div class="verdict">
              {unlocked
                ? <><p>{saiNay.length > 0 && `Luật vừa thử chia nhầm email ${n(saiNay)}. `}<b>Luật dùng được là hỏi xem việc mua bán gì và bao nhiêu đã chốt trước khi thuật toán chạy hay chưa.</b> Nếu đã chốt thì đó là việc đặt lệnh. Nếu chưa thì đó là việc của chiến lược, dù email có nhắc bao nhiêu lần chữ “đặt”.</p>
                  <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div></>
                : <p>Luật này chia nhầm email {n(saiNay)}. Bạn thử luật khác xem.</p>}
            </div>
          )}
        </div>
      )}
      {!unlocked && <p class="fine">Khi tìm ra luật chia đúng cả tám email, bạn sẽ xem được phần giải thích.</p>}
    </>
  );
}

function ThuLuat({ id }) {
  const l = LUAT.find((x) => x.id === id);
  const ten = { lai: 'chiến lược', lenh: 'đặt lệnh' };
  return (
    <div class="b07-bang"><NhatKy label={`Kết quả thử luật: ${l.ten}`} cot={['Email', 'Đúng ra', 'Theo luật', 'Kết quả']}
      dong={THU.map((t) => { const x = l.xep(t), ok = x === cho(t); return { id: t.id, tone: ok ? 'mo' : '', o: [`${t.id}. ${t.tom}`, ten[cho(t)], ten[x], ok ? 'đúng' : <b>nhầm</b>] }; })} /></div>
  );
}

export default function Bai07() {
  return (
    <LessonShell id={7}
      intro={
        <div class="prose">
          <p>Desk của bạn có hai người. Người làm chiến lược quyết định mua bán mã nào, lúc nào và bao nhiêu. Người <Term k="datlenh">đặt lệnh</Term> lo mua bán sao cho được giá tốt nhất.</p>
          <p>Sáng nay hộp thư có tám email. Nếu bạn giao nhầm người thì có khi cả ngày không có lệnh nào được gửi, có khi tiền lại đổ vào một mã chẳng ai chọn. Đây là email đầu tiên:</p>
          <p class="b07-trich">{THU[0].chu}</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn giao email này cho ai?',
        options: [
          { id: 'lai', text: 'Người làm chiến lược, vì mua rẻ hơn cũng là lãi' },
          { id: 'lenh', text: 'Người đặt lệnh, vì chỉ còn chuyện mua thế nào cho khéo' },
          { id: 'ca-hai', text: 'Cả hai, bàn lại từ đầu cho chắc' },
          { id: 'bam', text: 'Không cần ai, bấm mua một lần là xong' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <HopThu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'lenh' && 'Bạn giao đúng email đầu tiên, và lý do đó dùng được cho cả tám email. '}
            {g === 'lai' && 'Mua rẻ hơn thì đúng là đỡ tốn tiền, nên rất dễ gọi nó là lãi. '}
            {g === 'ca-hai' && 'Bàn lại từ đầu nghe có vẻ cẩn thận, nhưng quyết định mua đã có rồi. '}
            {g === 'bam' && 'Bấm một lần thì nhanh, nhưng lệnh lớn sẽ tự đẩy giá lên. '}
            Đầu tư nào cũng có hai giai đoạn: quyết định mua bán gì, rồi đưa lệnh ra thị trường. Mỗi giai đoạn có một nhóm thuật toán riêng (<Page n="22" />).
          </p>
          <p>Nhóm tìm kiếm lợi nhuận quyết định mua bán mã nào, lúc nào, bao nhiêu. <Term k="thucthi">Execution algorithm</Term> nhận quyết định đó rồi lo mua bán với giá tốt nhất có thể, nhất là khi lệnh lớn (<Page n="22–23" />). Một thuật toán hoàn chỉnh có thể có cả hai phần.</p>
          <p>Nhóm đầu được chú ý hơn, nhưng khó tìm ra thuật toán lãi ổn định nên thường chạy ở quy mô nhỏ. Nhóm sau dễ làm và ổn định hơn, các quỹ dùng ở quy mô rất lớn (<Page n="23–24" />).</p>
          <p>Sách kể năm loại execution algorithm (<Page n="23" />): chia lệnh theo quy tắc định sẵn (<Term k="pov">POV</Term>, <Term k="twap">TWAP</Term>, <Term k="vwap">VWAP</Term>), chờ lúc thanh khoản cao, bám giá lúc nhận lệnh, dùng <Term k="khopan">dark pool</Term>, và tự chọn sàn. Loại thứ tư bị sách dịch nhầm thành “chợ đen” (<a href="#/dinh-chinh">Đính chính</a>). Về sau, “thuật toán” trong sách là nhóm tìm kiếm lợi nhuận (<Page n="24" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={<p>Thuật toán bạn sẽ chọn ở bài 12 cũng có hai phần như vậy. Phần chiến lược chính là giả thuyết bạn chọn, còn phần đặt lệnh thì bài 8 sẽ hỏi bạn ngay.</p>}
    />
  );
}
