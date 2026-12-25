import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, pct, signed } from '../../core/format.js';
import { CAT, CO_N, CO_TP, diemCua, hoaVon, ketQua, phanNgay, PHI, SO_NGAY, tongTruc, TRUC, VIEC, VONG } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b64.css';

const TEN_NGAY = { khong: 'Không xu hướng', co: 'Có xu hướng' };
const tone = (x) => (x > 0 ? 'up' : 'down');
const tienDong = (d) => `${num(Math.abs(d) / 10, 2)} triệu đồng`;
const Diem = ({ v }) => <span class={v > 0 ? 'up' : v < 0 ? 'down' : 'tc'}>{signed(v, 1)}</span>;
const DAU = { bon: 4, nam: 5, muoi: 10, khong: 4 };
const NOI = { bon: 'take-profit 4 điểm', nam: 'take-profit 5 điểm', muoi: 'take-profit 10 điểm', khong: 'không mức nào hết lỗ khi giá không có xu hướng' };

// Một câu đọc kết quả vừa chạy, tùy kiểu ngày và bộ tham số.
function loiKetQua(kieu, n, tp, k, phan) {
  if (kieu === 'khong') return `Mỗi round trip bạn lỗ xấp xỉ 1 điểm, tức là mất gần đúng khoản phí và slippage. ${tp <= 4 ? 'Take-profit gần thì bạn thắng nhiều lần hơn nhưng mỗi lần được ít' : 'Take-profit xa thì mỗi lần thắng bạn được nhiều hơn nhưng lại thắng ít lần hơn'}, nên hai thứ bù nhau.`;
  if (phan !== null) return `Bộ này có lãi, vì SMA ${num(n)} tick đi theo được những đoạn giá chạy dài. Nhưng bạn không chọn được hôm nay là kiểu ngày nào. Khi xen với ngày không xu hướng, phải có chừng ${pct(phan)} số ngày có xu hướng mạnh như thế này thì bạn mới hòa vốn.${tp === 5 ? ` Lãi ở đây cũng rất mỏng: phí hay slippage tăng thêm ${num(k.moiVong, 2)} điểm mỗi round trip là hết.` : ''}`;
  if (n < 2000) return `Giá có xu hướng mà bạn vẫn lỗ, còn lỗ nặng hơn. SMA ${num(n)} tick quá ngắn, nên thuật toán đổi chiều theo từng nhịp giá đi ngược rồi bị xu hướng chính đẩy tới stop-loss.`;
  return 'Bạn thắng hơn nửa số round trip mà vẫn lỗ. Take-profit đặt quá gần, nên bạn thoát ra khi giá mới chạy được một đoạn ngắn.';
}

function KetQua({ bo }) {
  const [kieu, n, tp] = [bo[0], +bo[1], +bo[2]], k = ketQua(kieu, n, tp), can = hoaVon(tp), phan = kieu === 'co' ? phanNgay(n, tp) : null;
  return (
    <>
      <div class="stats b64-ba">
        <Stat label="Break-even win rate" value={pct(can)} note={`(${CAT} + ${PHI}) ÷ (${CAT} + ${tp})`} />
        <Stat label="Win rate thực tế" value={pct(k.thang)} note={`trong ${num(k.so)} round trip`} />
        <Stat label="Trung bình mỗi round trip" value={`${signed(k.moiVong, 2)} điểm`} tone={tone(k.moiVong)} note="đã trừ phí và slippage" />
      </div>
      <p class="b64-ke" aria-live="polite">{loiKetQua(kieu, n, tp, k, phan)}</p>
    </>
  );
}

function ThuThamSo({ guess, p, keep }) {
  const lan = p.lan, bo = `${p.kieu}-${p.n}-${p.tp}`, roi = lan.includes(bo), cuoi = lan.at(-1)?.split('-');
  const co = (k) => lan.filter((b) => b.startsWith(`${k}-`)).length;
  const lai = lan.some((b) => { const [k, n, t] = b.split('-'); return ketQua(k, +n, +t).moiVong > 0; });
  const du = co('khong') >= 2 && (lai || lan.length >= 8);
  const nhac = co('khong') < 2 ? 'Bạn hãy chạy ít nhất hai bộ tham số với ngày không xu hướng.' : !co('co') ? 'Giờ bạn đổi sang ngày có xu hướng.' : lai ? 'Bạn đã tìm được một bộ có lãi. Bạn có thể thử thêm, hoặc sang phần giám sát.' : 'Chưa bộ nào có lãi. Bạn thử đổi SMA hoặc đặt take-profit xa hơn xem sao.';
  return (
    <>
      <div class="lead">
        <h2>Tìm một bộ tham số có lãi</h2>
        <p>{guess === 'khong' ? 'Bạn cho rằng khi giá không có xu hướng thì không mức nào hết lỗ.' : `Bạn đoán ${NOI[guess]} thì hết lỗ.`} Stop-loss giữ ở {CAT} điểm. Phí và <Term k="truotgia">slippage</Term> là {PHI} điểm mỗi round trip, và mỗi ngày thuật toán chạy nhiều nhất {VONG} round trip. Bạn chỉnh ba thứ còn lại.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Chạy {SO_NGAY} ngày</h3><span>Giá mô phỏng</span></div>
        <div class="controls b64-chinh">
          <Segments label="Kiểu ngày" value={p.kieu} options={Object.entries(TEN_NGAY).map(([v, ten]) => ({ v, ten }))} onChange={(v) => keep({ kieu: v })} />
          <Segments label="SMA mấy tick" value={p.n} options={CO_N.map((v) => ({ v, ten: num(v) }))} onChange={(v) => keep({ n: v })} />
          <Segments label="Take-profit mấy điểm" value={p.tp} options={CO_TP.map((v) => ({ v, ten: String(v) }))} onChange={(v) => keep({ tp: v })} />
        </div>
        <div class="actions"><button type="button" class={`btn led ${roi ? '' : 'solid'}`} disabled={roi} onClick={() => keep({ lan: [...lan, bo] })}>{roi ? 'Bộ này chạy rồi, bạn đổi một mục nhé' : `Chạy ${SO_NGAY} ngày với bộ này`}</button></div>
        {cuoi && <KetQua bo={cuoi} />}
        {lan.length > 0 && (
          <NhatKy label="Các bộ tham số đã chạy" cao={250} cot={['Ngày', 'SMA', 'Take-profit', 'Win rate', 'Mỗi round trip']}
            dong={[...lan].reverse().map((b) => { const [k, n, t] = b.split('-'), r = ketQua(k, +n, +t); return { id: b, o: [TEN_NGAY[k], num(+n), t, pct(r.thang), <span class={tone(r.moiVong)}>{signed(r.moiVong, 2)}</span>] }; })} />
        )}
        {lan.length > 0 && !p.vao && (
          <div class="verdict">
            <p>{nhac}</p>
            {du && <div class="actions"><button type="button" class="btn led solid" onClick={() => keep({ vao: true })}>Sang phần giám sát</button></div>}
          </div>
        )}
      </div>
      <p class="fine">Xu hướng trong mô phỏng này khá mạnh: mỗi đoạn dài từ 50 đến 117 phút, giá đi trung bình chừng 9 tới 21 điểm rồi đổi chiều. Đây là giả định của bài, không phải số đo từ thị trường.</p>
    </>
  );
}

function GiamSat({ p, keep, unlock, unlocked, read }) {
  const truc = p.truc, i = Math.min(p.xem, TRUC.length - 1), t = TRUC[i], c = truc[i], het = p.xem >= TRUC.length;
  const dau = useRef(null);
  const chon = (v) => { const moi = [...truc, v]; keep({ truc: moi }); if (moi.length === TRUC.length) unlock(); };
  const sang = () => { keep({ xem: p.xem + 1 }); setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  const dung = truc.filter((v, k) => v === TRUC[k].dung).length;
  return (
    <>
      <div class="lead b64-truc" ref={dau} tabIndex={-1}>
        <h2>Giám sát hệ thống trong một ngày</h2>
        <p>Thuật toán giao dịch 1 <Term k="hopdongtuonglai">hợp đồng</Term>. Bên trái là log của thuật toán, bên phải là tài khoản của bạn trên màn hình công ty chứng khoán. Mỗi điểm là 100.000 đồng.</p>
      </div>
      {!het ? (
        <div class="board">
          <div class="board-head"><h3>{t.gio}</h3><span>Tình huống {i + 1} trên {TRUC.length}, mô phỏng</span></div>
          <div class="b64-doi">
            <div><h4>Log của thuật toán</h4><ul>{t.log.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h4>Công ty chứng khoán</h4><ul>{t.cty.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <p>{t.hoi} Bạn làm gì?</p>
          {!c ? (
            <div class="b64-viec">{Object.entries(VIEC).map(([v, ten]) => <button key={v} type="button" class="btn led" onClick={() => chon(v)}>{ten}</button>)}</div>
          ) : (
            <div class="verdict" aria-live="polite">
              <p><b>{VIEC[c]}: <Diem v={diemCua(i, c)} /> điểm. {c === t.dung ? 'Bạn chọn đúng.' : `Lẽ ra nên ${VIEC[t.dung].toLowerCase()}.`}</b> {t.kq[c][1]}</p>
              {c !== t.dung && <p class="b64-nen">Nếu làm vậy thì kết quả là {signed(diemCua(i, t.dung), 1)} điểm. {t.kq[t.dung][1]}</p>}
              <div class="actions"><button type="button" class="btn led solid" onClick={sang}>{i + 1 < TRUC.length ? 'Xem tình huống tiếp theo' : 'Xem tổng kết cả ngày'}</button></div>
            </div>
          )}
        </div>
      ) : (
        <div class="board">
          <div class="board-head"><h3>Tổng kết cả ngày</h3><span>Đơn vị: điểm</span></div>
          <NhatKy label="Năm tình huống" cot={['Lúc', 'Bạn chọn', 'Nên chọn', 'Lãi lỗ']} dong={TRUC.map((x, k) => ({ id: x.id, o: [x.gio, `${truc[k] === x.dung ? '✓' : '✕'} ${VIEC[truc[k]]}`, VIEC[x.dung], <Diem v={diemCua(k, truc[k])} />] }))} />
          <p class="verdict"><b>Bạn chọn đúng {dung}/{TRUC.length} lần, cả ngày lỗ {tienDong(tongTruc(truc))}.</b> {dung === TRUC.length ? 'Đúng cả năm lần mà vẫn lỗ, vì giám sát tốt không biến một thuật toán lỗ thành lãi. Nó chỉ giữ cho khoản lỗ không phình ra.' : `Chọn đúng cả năm lần thì vẫn lỗ ${tienDong(tongTruc(TRUC.map((x) => x.dung)))}, vì giám sát tốt chỉ chặn được những khoản lỗ lớn, chứ không biến một thuật toán lỗ thành lãi.`} Nếu lần nào cũng để yên, bạn mất {tienDong(tongTruc(TRUC.map(() => 'yen')))}. Nếu lần nào cũng tự đóng trong khi thuật toán vẫn chạy, bạn mất {tienDong(tongTruc(TRUC.map(() => 'tay')))}, và cả năm lần đều không nên làm như vậy.</p>
          {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
        </div>
      )}
      {!unlocked && <p class="fine">Phần giải thích sẽ mở khi bạn xử lý xong năm tình huống. Diễn biến sau mỗi lựa chọn do bài đặt sẵn.</p>}
    </>
  );
}

function CaHai({ guess, play, keep, unlock, unlocked, read }) {
  const p = { kieu: 'khong', n: 2000, tp: DAU[guess], lan: [], truc: [], xem: 0, ...play };
  return (
    <>
      <ThuThamSo guess={guess} p={p} keep={keep} />
      {p.vao && <GiamSat p={p} keep={keep} unlock={unlock} unlocked={unlocked} read={read} />}
    </>
  );
}

const MO_DAU = {
  bon: 'Bạn làm đúng như sách, và trong mô phỏng mức này lỗ ở cả hai kiểu ngày.',
  nam: 'Bạn đã nhớ bù chi phí cho cả lần thua. Phép tính đó đúng nếu bạn vẫn thắng một nửa, mà take-profit xa hơn thì khó giữ được.',
  muoi: 'Bạn muốn để lãi chạy. Cách này chỉ có lợi khi giá có xu hướng và SMA đủ dài.',
  khong: 'Bạn đoán đúng. Khi giá không có xu hướng, chỉnh kiểu gì bạn cũng mất xấp xỉ khoản phí.',
};

export default function Bai64() {
  return (
    <LessonShell id={64}
      intro={
        <div class="prose">
          <p>Bây giờ là 8 giờ 40 sáng. Tuần trước, <Term k="sma">thuật toán SMA</Term> của desk chạy 10 round trip, thắng 5 và thua 5. <Term k="chotloi">Take-profit</Term> và <Term k="catlo">stop-loss</Term> đều đặt ở 3 điểm, vậy mà cả tuần lỗ 1 triệu đồng.</p>
          <p>Bạn lỗ vì phí, thuế và slippage: mỗi round trip tốn 1 điểm, tức 100.000 đồng. Đồng nghiệp bảo: “Cứ đặt take-profit cao hơn stop-loss 1 điểm là bù được thôi.” Từ giờ tới 9 giờ, bạn vẫn sửa được tham số.</p>
        </div>
      }
      slip={{
        title: 'Stop-loss vẫn là 3 điểm. Take-profit bao nhiêu thì hết lỗ?',
        options: [
          { id: 'bon', text: '4 điểm, bằng stop-loss cộng chi phí' },
          { id: 'nam', text: '5 điểm, để bù chi phí cho cả lần thắng lẫn lần thua' },
          { id: 'muoi', text: '10 điểm, để lãi chạy' },
          { id: 'khong', text: 'Không mức nào, nếu giá không có xu hướng' },
        ],
        say: (g) => NOI[g],
      }}
      sim={(p) => <CaHai {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Sách khuyên đặt take-profit bằng stop-loss cộng chi phí (<Page n="256" />). Với 3 điểm và 1 điểm, thắng bạn được 3, thua bạn mất 4, nên phải thắng 57,1% số lần mới hòa (<a href="#/dinh-chinh">Đính chính</a>). Khi giá không có <Term k="xuhuong">xu hướng</Term>, bạn chỉ thắng 41–43%. Take-profit càng xa thì mức cần đạt càng thấp, nhưng số lần thắng cũng giảm theo.</p>
          <p>Muốn có lãi thì giá phải có xu hướng, mà đầu ngày khó biết trước điều đó. Sách khuyên chọn START_TRADING_TIME để tránh lúc giá đi ngang, ví dụ 10 tới 11 giờ (<Page n="257" />). Nhưng tham số này chỉ là giờ bắt đầu. Nếu bạn bật lúc 9 giờ và chưa hết số lần mở vị thế, thuật toán vẫn chạy qua đoạn đó.</p>
          <p>Khi giám sát, nếu log còn chạy và khớp với tài khoản thì bạn để yên. Nếu không khớp thì dừng hệ thống trước, rồi mới tự đóng vị thế. Sách cũng dặn không đặt lệnh thủ công khi hệ thống đang chạy (<Page n="260" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Có một cách kiểm tra nhanh khi giám sát thuật toán SMA. Sau một round trip lãi, vị thế kế tiếp thường ngược chiều, còn sau một round trip lỗ thì cùng chiều (<Page n="257" />). Trong 480 ngày mô phỏng của bài (SMA 2.000 tick, take-profit 4 điểm), không có lần nào khác đi. Nếu thấy khác thì bạn nên mở log ra xem.</p>
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
        </>
      }
    />
  );
}
