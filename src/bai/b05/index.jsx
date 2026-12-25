import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy, XepThe } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, signed } from '../../core/format.js';
import { batNgo, cuaBan, DE_XUAT, DIEM, DUNG, MAY, MAY_MOT_MINH, NHOM, SO_GUI } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b05.css';

const mau = (x) => (x > 0 ? 'up' : x < 0 ? 'down' : '');
const diem = (x) => `${signed(x)} điểm`;
const NGO = {
  gui: 'Bạn tưởng nó sẽ đợi bạn, nhưng nó đã gửi lệnh bằng tiền thật.',
  im: 'Bạn tưởng nó đang lo giúp, nhưng nó không làm gì cả.',
  nham: 'Bạn đoán đúng nó có gửi lệnh hay không, nhưng nhầm ai là người quyết định.',
};

function SapXep({ guess, play, keep }) {
  const xep = play?.xep ?? {}, vang = !!play?.vang, du = MAY.every((m) => xep[m.id]);
  const kq = useRef(null);
  const di = () => { keep({ vang: true }); setTimeout(() => { kq.current?.focus({ preventScroll: true }); kq.current?.scrollIntoView({ block: 'start' }); }, 0); };
  const ngo = MAY.filter((m) => batNgo(m.id, xep[m.id]));
  return (
    <>
      <div class="board-head"><h3>Đọc hướng dẫn sử dụng rồi xếp nhóm</h3><span>Mô phỏng</span></div>
      <p class="lead-in">Với mỗi phần mềm, bạn hỏi hai câu: ai quyết định mua bán, và ai đặt lệnh?</p>
      <XepThe the={MAY} nhom={NHOM} xep={xep} khoa={vang} dung={vang ? DUNG : undefined} onXep={(t, n) => keep({ xep: { ...xep, [t]: n } })} />
      {!vang && (
        <div>
          <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={di}>Ra ngoài từ 9 giờ tới 11 giờ</button></div>
          {!du && <p class="hint" style={{ marginTop: '8px' }}>Bạn cần xếp đủ bảy phần mềm rồi mới ra ngoài được.</p>}
        </div>
      )}
      {vang && (
        <section class="b05-phan" ref={kq} tabIndex={-1} aria-label="Hai giờ bạn đi vắng">
          <h3>11 giờ, bạn quay lại</h3>
          <p class="lead-in"><b>{SO_GUI} phần mềm đã gửi lệnh bằng tiền thật.</b> Lúc đầu bạn đoán {guess}{guess === SO_GUI ? ', vừa đúng' : ''}. {ngo.length ? `Bạn xếp nhầm nhóm ${ngo.length} phần mềm.` : 'Bạn xếp đúng nhóm cả bảy phần mềm.'}</p>
          <ul class="b05-sang">
            {MAY.map((m) => {
              const b = batNgo(m.id, xep[m.id]);
              return (
                <li key={m.id} class={b ? 'b05-ngo' : ''}>
                  <b>{m.ten}</b>
                  <span>{m.gui ? <b>Có gửi lệnh thật</b> : 'Không gửi lệnh'}</span>
                  <div><p>{m.sang}</p>{b && <p><b>{NGO[b]}</b> Nhóm đúng là “{NHOM.find((n) => n.id === m.nhom).ten}”.</p>}<small>Sách xếp vào dạng: {m.sach.toLowerCase()}.</small></div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

function Duyet({ play, keep, unlock, read }) {
  const duyet = play?.duyet ?? [], i = duyet.length, xong = i === DE_XUAT.length;
  const kq = useRef(null), truoc = i ? DE_XUAT[i - 1] : null;
  const chon = (v) => {
    keep({ duyet: [...duyet, v] });
    if (i + 1 === DE_XUAT.length) { unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); }
  };
  const x = DE_XUAT[i], ban = cuaBan(duyet), n = duyet.filter(Boolean).length;
  const bo = DE_XUAT.filter((_, j) => duyet[j] === false);
  const lech = ban - MAY_MOT_MINH;
  return (
    <section class="b05-phan" aria-label="Duyệt đề xuất của Cố Vấn">
      <h3>Bạn giữ lại Cố Vấn và tự duyệt lệnh trong một tuần</h3>
      {!xong && <p class="lead-in">Cố Vấn nghĩ ra lệnh, còn bạn duyệt hoặc bỏ qua. Nó chỉ nhìn giá, trong khi bạn đọc được cả tin tức.</p>}
      {!xong && (
        <div class="b05-de">
          <p class="hint">Đề xuất {i + 1} trên {DE_XUAT.length}, {x.luc}</p>
          <p class="b05-lenh">{x.huong} 1 hợp đồng ở {num(x.gia, 1)}</p>
          <p>{x.tin}</p>
          <div class="b05-hai"><button type="button" class="btn led solid" onClick={() => chon(true)}>Duyệt</button><button type="button" class="btn led" onClick={() => chon(false)}>Bỏ qua</button></div>
        </div>
      )}
      {truoc && !xong && <p role="status">Đề xuất trước bạn {duyet[i - 1] ? 'đã duyệt' : 'đã bỏ qua'}, kết quả là <b class={mau(truoc.kq)}>{diem(truoc.kq)}</b>. Các lệnh bạn duyệt cộng lại tới giờ là <b class={mau(ban)}>{diem(ban)}</b>.</p>}
      {xong && (
        <>
          <div class="stats b05-ba">
            <Stat label="Các lệnh bạn duyệt" value={diem(ban)} tone={mau(ban)} note={`${n} lệnh`} />
            <Stat label="Đủ cả 8 đề xuất" value={diem(MAY_MOT_MINH)} tone={mau(MAY_MOT_MINH)} note="nếu không ai can thiệp" />
            <Stat label="Chênh lệch do bạn" value={diem(lech)} tone={mau(lech)} note={`${signed((lech * DIEM) / 1e6, 1)} triệu đồng`} />
          </div>
          <NhatKy label="Tám đề xuất và quyết định của bạn" cot={['Lúc', 'Kết quả', 'Bạn', 'Tin lúc đó']}
            dong={DE_XUAT.map((d, j) => ({ id: j, tone: duyet[j] ? '' : 'mo', o: [d.luc, <b class={mau(d.kq)}>{signed(d.kq)}</b>, duyet[j] ? 'duyệt' : 'bỏ qua', d.tin] }))} />
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p><b>{n === 8 ? 'Bạn duyệt hết nên kết quả của bạn giống hệt kết quả của Cố Vấn.' : n === 0 ? 'Bạn không duyệt lệnh nào nên kết quả của bạn là 0.' : `Kết quả của bạn là ${diem(ban)}, còn nếu duyệt đủ cả 8 đề xuất thì được ${diem(MAY_MOT_MINH)}.`}</b> {n === 8 ? 'Tám lần bấm duyệt đó không khác gì để nó tự gửi lệnh.' : `Bạn đã bỏ qua ${bo.length} đề xuất, cộng lại là ${diem(bo.reduce((s, d) => s + d.kq, 0))}.`}</p>
            <p style={{ marginTop: '10px' }}>{duyet[5] ? 'Lệnh chiều thứ Tư lỗ 9 điểm vì tin lãi suất. Thuật toán không đọc tin, nên đây là chỗ người duyệt giúp được.' : 'Chiều thứ Tư bạn bỏ qua một lệnh và tránh được 9 điểm lỗ. Thuật toán không đọc tin lãi suất, nên đây là chỗ người duyệt giúp được.'} {duyet[3] ? '' : `Nhưng chiều thứ Ba, sau hai lệnh lỗ liền, bạn ${duyet[5] ? '' : 'cũng '}bỏ qua một lệnh lãi 10 điểm.`} Nếu chỉ nhìn số dư, bạn sẽ không biết lần nào mình chọn đúng, lần nào chọn sai, nên phải ghi lại cả những lệnh đã bỏ qua.</p>
            <div class="actions" style={{ marginTop: '14px' }}><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button><button type="button" class="btn led" onClick={() => keep({ duyet: [] })}>Duyệt lại tuần này</button></div>
          </div>
        </>
      )}
    </section>
  );
}

function BanThu(p) {
  const { play, unlocked } = p;
  return (
    <>
      <div class="lead">
        <h2>Bảy “robot” trên desk của bạn</h2>
        <p>Bạn bỏ qua lời quảng cáo, đọc xem từng phần mềm thật sự làm gì rồi xếp nó vào một trong bốn nhóm. Xếp xong thì bạn ra ngoài hai tiếng và xem chuyện gì xảy ra.</p>
      </div>
      <div class="board">
        <SapXep {...p} />
        {play?.vang && <Duyet {...p} />}
      </div>
      <p class="fine">{!play?.vang ? 'Bảy phần mềm này do web tự đặt ra.' : 'Bảy phần mềm, tám đề xuất và kết quả của chúng đều do web tự đặt ra. Với một hợp đồng, mỗi điểm tương ứng 100.000 đồng, và kết quả đã trừ phí.'}{unlocked && ' Tám lệnh thì quá ít để đánh giá một thuật toán, ở đây chỉ để bạn thấy vì sao phải ghi riêng đề xuất của phần mềm và quyết định của người.'}</p>
      {!unlocked && <p class="fine">{play?.vang ? 'Duyệt xong tám đề xuất, bạn sẽ xem được phần giải thích.' : 'Khi bạn xếp xong và ra ngoài hai tiếng, phần tiếp theo sẽ hiện ra.'}</p>}
    </>
  );
}

export default function Bai05() {
  return (
    <LessonShell id={5}
      intro={
        <div class="prose">
          <p>Có bảy bên chào bán phần mềm cho desk của bạn. Bên nào cũng ghi “robot giao dịch thuật toán”.</p>
          <ul class="b05-rao">{MAY.map((m) => <li key={m.id}><b>{m.ten}</b><span>{m.rao}</span></li>)}</ul>
          <p>Bạn cài thử cả bảy và nối thẳng vào tài khoản thật. Sáng mai bạn phải ra ngoài từ 9 giờ tới 11 giờ và không mang theo điện thoại.</p>
        </div>
      }
      slip={{
        title: 'Trong hai giờ bạn đi vắng, mấy phần mềm vẫn gửi lệnh bằng tiền thật?',
        initial: 7,
        render: ({ value, onChange, disabled }) => <Slider id="phieu-so-may" label="Số phần mềm vẫn gửi lệnh" min={0} max={7} step={1} fmt={(v) => `${v} trên 7`} value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `${g} trên 7 phần mềm vẫn gửi lệnh`,
      }}
      sim={(p) => <BanThu {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{g === SO_GUI ? `Bạn đoán ${g}, và đúng là có ${SO_GUI} phần mềm gửi lệnh.` : `Bạn đoán ${g}, còn thực tế có ${SO_GUI} phần mềm gửi lệnh.`} {g > SO_GUI ? 'Cái nào cũng tự gọi là “robot” nên rất dễ đếm dư.' : g < SO_GUI ? 'Có phần mềm quảng cáo là bạn cầm lái, nhưng nó vẫn tự gửi lệnh.' : 'Tên gọi không nói lên điều gì, phải hỏi xem ai là người đặt lệnh.'} Theo cách chia của sách, trừ Sắt Đá thì sáu phần mềm còn lại đều là bán tự động: máy tính lo phần nhanh, ổn định và chính xác, còn người chịu trách nhiệm chính khi ra quyết định (<Page n="14" />).</p>
          <p><Term k="boloc">Stock screener</Term> hay bị đánh đồng với <Term k="thuattoan">giao dịch thuật toán</Term>. Theo sách, một nhà đầu tư chuyên nghiệp giỏi Excel làm xong một screener trong 2 ngày, còn một hệ thống hoàn chỉnh phải mất nhiều năm (<Page n="14" />).</p>
          <p>Phần mềm cho chỉnh <Term k="thamso">tham số</Term> thì dễ gây hiểu lầm theo chiều ngược lại. Thấy có thanh trượt, bạn tưởng phải có người ngồi chỉnh, trong khi không ai chạm vào thì nó vẫn tự chạy với cấu hình mặc định (<Page n="15" />).</p>
          <p>Với phần mềm đề xuất, bạn cần ghi riêng hai thứ: tín hiệu của thuật toán và quyết định của bạn. Nếu thiếu một trong hai, lúc lỗ bạn sẽ không biết nên sửa thuật toán hay sửa cách mình duyệt lệnh.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="mucTuDong"><p>Nếu bạn chọn mức có người duyệt thì từ giờ mỗi đề xuất phải ghi hai dòng: thuật toán đề xuất gì, và bạn đã làm gì. Trong bài này, bạn biết cả tám đề xuất cộng lại được {diem(MAY_MOT_MINH)} là nhờ web đã ghi cả những lệnh bạn bỏ qua.</p></GhiBan>
          <HienNay k="dnse-ami-tradingview" />
        </>
      }
    />
  );
}
