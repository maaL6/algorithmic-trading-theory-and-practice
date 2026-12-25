import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { OMa } from '../../py/o-ma.jsx';
import { chayPython } from '../../py/may.js';
import { num, pct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { CA_E, DO, KIEM, LOI_GIAI, MA, MAU, TIEN, docDo, hoanDoi, voiE } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b22.css';

const TEN_CA = { 15: '15, hôm qua', 40: '40, sáng nay', 60: '60', '-3': '−3, lỗ' };
const trieu = (w) => `${num((w * TIEN) / 1e6)} triệu đồng`;
const DOAN = { khong: 'tỷ trọng của A gần như không đổi', it: 'tỷ trọng của A tăng vài điểm', vot: 'tỷ trọng của A tăng lên quá nửa', giam: 'tỷ trọng của A giảm' };

function PhanTien({ ten, w, e, tien }) {
  const pe = voiE(e);
  return (
    <figure>
      <figcaption>{ten}</figcaption>
      <Bars label={ten} tien={tien} max={0.65} fmt={(v) => pct(v, 1)} rows={MA.map((m) => ({ id: m, ten: `Mã ${m}`, note: pe[m] < 0 ? 'đang lỗ' : `P/E ${num(pe[m])}`, v: w[m] }))} />
    </figure>
  );
}

function ChuyenGi({ e, w }) {
  if (e === 15) return <>Hàm cũ cho ra đúng bảng trong sách (<Page n="67" />), A được chia {trieu(w.A)}.</>;
  if (e < 0) return <>E đang lỗ nên P/E là số âm. Hàm cũ xếp P/E từ thấp lên cao, vì vậy E đứng đầu và được chia {trieu(w.E)}, còn D thì nhận một tỷ trọng âm.</>;
  return <>Hàm cũ chia cho A {trieu(w.A)} thay vì 300 triệu, dù P/E của A vẫn là 5 và A không có tin gì.</>;
}

function SuaHam({ guess, play, keep, unlock, unlocked, read }) {
  const e = play?.e ?? null, cua = play?.cua, dat = play?.dat;
  const [dangDo, setDangDo] = useState(false);
  const kq = useRef(null), ma = useRef(play?.ma ?? MAU), tienCu = useTien(e === null, 900), tienBan = useTien(!cua, 900);
  const cu = hoanDoi(voiE(e ?? 15));
  const cuaBan = cua && Object.fromEntries(MA.map((m, i) => [m, cua[CA_E.indexOf(e)][i]]));

  // Đạt hết các test thì chạy lại chính hàm đó trên bốn tình huống để đặt cạnh hàm cũ.
  const xong = async () => {
    setDangDo(true);
    const r = await chayPython({ code: ma.current + DO });
    setDangDo(false);
    keep({ dat: true, cua: docDo(r.in) ?? undefined });
    unlock();
    setTimeout(() => kq.current?.focus({ preventScroll: true }), 0);
  };

  return (
    <>
      <div class="lead">
        <h2>Chạy hàm cũ với P/E mới</h2>
        <p>Hàm này tính ra đúng năm con số trong bảng của sách (<Page n="67" />). Hôm qua, nó chia một tỷ đồng như dưới đây.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Chia một tỷ đồng cho năm mã</h3><span>Công ty và P/E giả định</span></div>
        {e === null ? (
          <>
            <PhanTien ten="Hàm cũ, hôm qua" w={cu} e={15} />
            <button type="button" class="btn led solid" onClick={() => keep({ e: 40 })}>Chạy lại khi P/E của E là 40</button>
          </>
        ) : (
          <>
            <div class="controls"><Segments label="P/E của E" value={e} onChange={(v) => keep({ e: v })} options={CA_E.map((v) => ({ v, ten: TEN_CA[v] }))} /></div>
            <div class="two">
              <PhanTien ten="Hàm cũ" w={cu} e={e} tien={tienCu} />
              {cuaBan ? <PhanTien ten="Hàm bạn vừa viết" w={cuaBan} e={e} tien={tienBan} />
                : <figure><figcaption>Hàm của bạn</figcaption><p class="hint">Chỗ này còn trống. Bạn sửa hàm ở ô code bên dưới, khi nó đạt hết các test thì kết quả sẽ hiện ở đây.</p></figure>}
            </div>
            <p class="verdict" aria-live="polite"><ChuyenGi e={e} w={cu} /></p>
            <p class="hint">Bạn đoán {DOAN[guess]}. Khi P/E của E lên 40, hàm cũ đưa tỷ trọng của A từ 30% lên {pct(hoanDoi(voiE(40)).A, 1)}.</p>
          </>
        )}
      </div>
      {e !== null && (
        <>
          <div class="lead b22-de">
            <h2>Sửa lại hàm chia tiền</h2>
            <p>Bạn cứ bấm Chạy trước để xem hàm cũ không đạt những test nào, rồi viết lại theo cách của mình. Hàm mới phải bảo đảm ba điều:</p>
            <ul class="b22-luat">
              <li>Mã có P/E thấp hơn thì tỷ trọng lớn hơn.</li>
              <li>Công ty đang lỗ không được chia đồng nào.</li>
              <li>Khi E có tin, tỷ trọng của mỗi mã còn lại không đổi quá 10 điểm phần trăm. Ngưỡng này do bài tự đặt ra.</li>
            </ul>
          </div>
          <OMa khoa="b22-ty-trong" tieuDe="Hàm weights" mau={MAU} kiem={KIEM} daLuu={play?.ma} luu={(m) => { ma.current = m; keep({ ma: m.slice(0, 8000) }); }} daDat={play?.dat} daTruot={play?.truot} onTruot={(n) => keep({ truot: n })} onDat={xong} loiGiai={LOI_GIAI} cao={12}
            goiY={[
              'Trong hàm cũ, A nhận P/E của mã đắt nhất. Bạn hãy cho mỗi mã một điểm số chỉ tính từ P/E của chính nó, rồi lấy điểm đó chia cho tổng điểm.',
              <>P/E bằng 5 nghĩa là bạn trả 5 đồng cho mỗi đồng lãi. Đảo ngược lại, <code>1 / 5</code> là số đồng lãi bạn mua được bằng một đồng. Con số này càng lớn thì cổ phiếu càng rẻ.</>,
              <>Loại công ty lỗ ngay lúc tính điểm: <code>1 / x if x {'>'} 0 else 0</code>. Như vậy số âm không bao giờ lọt vào tổng.</>,
              'Ở test cuối, cả năm công ty đều lỗ nên tổng điểm bằng 0, mà chia cho 0 thì Python báo lỗi. Bạn hãy kiểm tra tổng trước khi chia.',
            ]} />
        </>
      )}
      {dangDo && <p class="fine" role="status">Đang chạy hàm của bạn trên bốn tình huống…</p>}
      {dat && (
        <div class="board" ref={kq} tabIndex={-1}>
          <div class="board-head"><h3>Hàm của bạn đạt cả sáu test</h3><span>Tỷ trọng của A và E trong bốn tình huống</span></div>
          {cua && (
            <div class="table-scroll">
              <table class="quote b22-so">
                <caption class="sr">Tỷ trọng của A và E do hàm cũ và hàm của bạn tính ra</caption>
                <thead><tr><th scope="col">P/E của E</th><th scope="col">A, hàm cũ</th><th scope="col">A, hàm bạn</th><th scope="col">E, hàm cũ</th><th scope="col">E, hàm bạn</th></tr></thead>
                <tbody>{CA_E.map((x, i) => { const h = hoanDoi(voiE(x)); return <tr key={x}><th scope="row">{num(x)}</th><td>{pct(h.A, 1)}</td><td>{pct(cua[i][0], 1)}</td><td>{pct(h.E, 1)}</td><td>{pct(cua[i][4], 1)}</td></tr>; })}</tbody>
              </table>
            </div>
          )}
          <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
        </div>
      )}
      {!unlocked && e !== null && <p class="fine">Khi hàm đạt cả sáu test thì phần giải thích sẽ mở. Nếu bí, bạn có thể xem gợi ý, và sau ba lần chạy chưa đạt thì lời giải cũng mở.</p>}
    </>
  );
}

const MO_DAU = {
  vot: 'Bạn đoán đúng: tỷ trọng của A nhảy từ 30% lên 53,3%, dù A không có tin gì.',
  it: 'Tỷ trọng của A có tăng, nhưng nhiều hơn vài điểm: từ 30% lên 53,3%.',
  khong: 'A không có tin gì, vậy mà tỷ trọng của nó nhảy từ 30% lên 53,3%.',
  giam: 'Tỷ trọng của A đi theo hướng ngược lại: từ 30% lên 53,3%.',
};

export default function Bai22() {
  return (
    <LessonShell id={22}
      intro={
        <div class="prose">
          <p>Bạn vừa nhận lại một hàm Python người khác viết, dùng để chia một tỷ đồng cho năm cổ phiếu A, B, C, D, E. Luật của nó là <Term k="pe">P/E</Term> càng thấp, tức là cổ phiếu càng rẻ so với lãi, thì <Term k="tytrong">tỷ trọng</Term> càng lớn.</p>
          <p>Hôm nay A đang có tỷ trọng 30%. Tối nay công ty E báo lãi giảm mạnh, làm P/E của E tăng từ 15 lên 40. Bốn công ty kia không có tin gì, P/E của A vẫn là 5. Sáng mai hàm sẽ chạy lại.</p>
        </div>
      }
      slip={{
        title: 'Sáng mai, tỷ trọng của A sẽ thay đổi thế nào?',
        options: [
          { id: 'khong', text: 'Gần như không đổi, vì A không có tin gì' },
          { id: 'it', text: 'Tăng vài điểm phần trăm, vì E được chia ít đi' },
          { id: 'vot', text: 'Tăng vọt, chiếm hơn nửa số tiền' },
          { id: 'giam', text: 'Giảm, vì cả rổ đắt lên' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <SuaHam {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Trong bảng của sách, A được 15/50 còn E được 5/50 (<Page n="67" />), tức là mã rẻ nhất lấy P/E của mã đắt nhất làm điểm. Hàm cũ làm đúng như vậy, nên khi P/E của E tăng, A bị kéo theo.</p>
          <p>Nếu lấy 1 ÷ P/E làm điểm thì điểm của A chỉ phụ thuộc vào A, và tỷ trọng của A chỉ tăng từ 34,1% lên 36,7%. Còn công ty đang lỗ có P/E âm, nên hàm cũ tưởng nó rẻ nhất và chia cho nó 40,6%.</p>
          <p>Cách chia tiền này gọi là <Term k="smartbeta">smart beta</Term>. Nó có luật rõ ràng và ít tốn phí như <Term k="quychudong">quỹ thụ động</Term>, nhưng chia tỷ trọng theo <Term k="yeuto">factor</Term> thay vì theo <Term k="vonhoa">vốn hóa</Term>, với hy vọng lãi hơn thị trường (<Page n="66–69" />). Năm factor hay dùng là giá rẻ, công ty nhỏ, biến động thấp, chất lượng tốt và momentum (<Page n="68" />).</p>
          <p>Khó nhất là chọn factor và có đủ báo cáo tài chính. Đừng <Term k="taicanbang">rebalance</Term> quá dày, kẻo vừa tốn phí vừa mất tính thụ động (<Page n="69" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Có một thói quen nên mang sang thuật toán của bạn: trước khi để hàm nào quyết định tiền đi đâu, hãy cho nó chạy thử với đầu vào xấu, như số âm, số 0, danh sách rỗng hay một con số lớn bất thường.</p>
          <p class="fine">Sách còn nêu hai cách khác: chia đều tiền cho 50 mã có P/E thấp nhất trong 500 mã, hoặc mua mọi mã có P/E dưới một ngưỡng (<Page n="67" />). Cách nào cũng phải loại công ty đang lỗ ra trước. Bạn cũng có thể tự nghĩ ra factor, ví dụ lấy tiền khách đã trả trước chia cho doanh thu bốn quý gần nhất (<Page n="69" />). Ở cách chọn 50 mã, sách ghi 400 mã còn lại có tỷ trọng 0%, đúng ra là 450 mã (xem <a href="#/dinh-chinh">Đính chính</a>).</p>
          <HienNay k="tong-phi-co-phieu-mot-vong" />
        </>
      }
    />
  );
}
