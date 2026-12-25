import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Slider, Switch } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { num, signed } from '../../core/format.js';
import { chayNgay, duongTB, hetLai, MAY, ngay, SEED, TAY, tayLam, trungBinh, tungLenh, vongLap } from './mo-phong.js';
import { useTien } from '../../core/nhip.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b01.css';

const DS = { mot: ngay(SEED, 'mot'), hai: ngay(SEED, 'hai') };
const LAM = tayLam(SEED);
const TAY_KQ = { mot: chayNgay(DS.mot, TAY, LAM), hai: chayNgay(DS.hai, TAY, LAM) };
const MAY_KQ = { mot: chayNgay(DS.mot, MAY), hai: chayNgay(DS.hai, MAY) };
const TB = { mot: duongTB(DS.mot), hai: duongTB(DS.hai) };
const HET = hetLai(DS.mot);
const TEN = { mot: 'A', hai: 'B' };
const tien = (x) => `${signed(x / 1e6, 1)} triệu`;
const mau = (x) => (x > 0 ? 'up' : 'down');
const giay = (s) => `${num(s, Number.isInteger(s) ? 0 : 1)} giây`;

const NHO = {
  mot: 'Bạn đã giao quy tắc A, và hôm qua nó lỗ chỉ vì bạn đặt lệnh quá trễ.',
  hai: 'Bạn đã giao quy tắc B. Hôm qua nó lỗ ít hơn, nhưng nó lỗ vì tín hiệu báo sai hướng, nên máy làm càng đủ thì càng lỗ.',
  'ca-hai': 'Bạn đã chọn giao quy tắc nào cũng được, vì nghĩ cả hai đều sẽ khá lên. Quy tắc A thì đúng vậy, còn quy tắc B lại lỗ nặng hơn.',
  khong: 'Bạn đã chọn không giao quy tắc nào, vì nghĩ cả hai vẫn sẽ lỗ, nhưng thật ra quy tắc A đã có lãi.',
};

// Một ô là một lệnh, theo thứ tự trong ngày. Vừa bấm nút thì các ô sáng dần như đang chạy lại ngày hôm qua.
function BonMuoiLenh({ q, tienDo }) {
  const lai = tungLenh(DS[q], MAY), n = lai.filter((x) => x > 0).length;
  return (
    <figure class="b01-lenh">
      <figcaption>40 lệnh của quy tắc {TEN[q]}, mỗi ô một lệnh: {n} lệnh lãi, {lai.length - n} lệnh lỗ.</figcaption>
      <div aria-hidden="true">{lai.map((x, i) => <i key={i} class={i < tienDo * lai.length ? (x > 0 ? 'b01-lai' : 'b01-lo') : ''} />)}</div>
    </figure>
  );
}

function BanChay({ guess, play, keep, unlock, unlocked, read }) {
  const chay = play?.chay ?? [], du = chay.length === 2;
  const [tre, setTre] = useState(play?.tre ?? MAY);
  const xong = play?.cham && play?.nhanh;
  const kq = useRef(null), tienDo = useTien(chay.length, 900);
  const cho = (q) => { keep({ chay: [...chay, q] }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const cuoi = chay[chay.length - 1];
  const L = { mot: chayNgay(DS.mot, tre), hai: chayNgay(DS.hai, tre) };
  const tha = (v) => keep({ tre: v, ...(v >= HET ? { cham: true } : {}), ...(v <= 1 ? { nhanh: true } : {}) });
  const quen = !!play?.quen;
  const rut = (v) => { keep({ quen: v, daRut: true }); unlock(); };

  return (
    <>
      <div class="lead">
        <h2>Chạy lại ngày hôm qua, lần này để máy bấm</h2>
        <p>Vẫn là 40 tín hiệu đó và giá đó, nhưng máy khớp lệnh chỉ 2,5 giây sau mỗi tín hiệu và không bỏ sót lần nào. Hãy cho máy chạy từng quy tắc.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Kết quả ngày hôm qua</h3><span>Mô phỏng, mỗi lệnh 1 hợp đồng, đã trừ 0,5 điểm phí cho mỗi lệnh</span></div>
        <div class="table-scroll">
          <table class="quote">
            <caption class="sr">Kết quả của hai quy tắc khi bạn bấm tay và khi máy bấm</caption>
            <thead><tr><th scope="col">Quy tắc</th><th scope="col">Bạn bấm, 28 lệnh</th><th scope="col">Máy bấm, 40 lệnh</th></tr></thead>
            <tbody>
              {['mot', 'hai'].map((q) => (
                <tr key={q}><th scope="row">{TEN[q]}</th>
                  <td class="down">{tien(TAY_KQ[q].tien)}</td>
                  <td class={chay.includes(q) ? mau(MAY_KQ[q].tien) : 'b01-o'}>{chay.includes(q) ? tien(MAY_KQ[q].tien) : 'chưa chạy'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div class="actions">
          {['mot', 'hai'].map((q) => <button key={q} type="button" class={`btn led ${!chay.includes(q) && (guess === q || !['mot', 'hai'].includes(guess) || chay.length) ? 'solid' : ''}`} disabled={chay.includes(q)} onClick={() => cho(q)}>{chay.includes(q) ? `Đã chạy quy tắc ${TEN[q]}` : `Cho máy chạy quy tắc ${TEN[q]}`}</button>)}
        </div>
        {cuoi && <BonMuoiLenh q={cuoi} tienDo={tienDo} />}
        {cuoi && (
          <div class="verdict" tabIndex={-1} ref={kq}>
            {!du && <p><b>Quy tắc {TEN[cuoi]} từ {tien(TAY_KQ[cuoi].tien)} thành <span class={mau(MAY_KQ[cuoi].tien)}>{tien(MAY_KQ[cuoi].tien)}</span>.</b> {cuoi === 'mot' ? 'Vẫn là ngày hôm đó, chỉ khác người bấm lệnh.' : 'Máy làm đúng theo quy tắc và vào nhiều lệnh hơn, nên lỗ cũng nhiều hơn.'} Hãy chạy nốt quy tắc còn lại để so sánh.</p>}
            {du && <p><b>Cùng một chương trình, quy tắc A thành <span class="up">{tien(MAY_KQ.mot.tien)}</span> còn quy tắc B thành <span class="down">{tien(MAY_KQ.hai.tien)}</span>.</b> {NHO[guess]}</p>}
          </div>
        )}

        {du && (
          <section class="b01-buoc" aria-label="Kéo thời điểm mua">
            <h3>Đặt lệnh trễ thì mất gì?</h3>
            <p class="lead-in">Hai đường dưới đây là giá trung bình trong phút đầu tiên sau khi có tín hiệu. Hãy kéo thanh trượt để đổi thời điểm mua và tìm hai mốc: trễ tới đâu thì quy tắc A hết lãi, và nhanh tới đâu thì quy tắc B mới có lãi.</p>
            <div class="controls"><Slider id="b01-tre" label="Mua sau tín hiệu" value={tre} min={0.5} max={60} step={0.5} fmt={giay} onInput={setTre} onChange={tha} /></div>
            <figure class="solo">
              <figcaption>Giá so với lúc có tín hiệu, tính bằng điểm, trung bình của 40 lần. Vạch vàng là giá lúc có tín hiệu.</figcaption>
              <LineChart height={230} label={`Giá sau tín hiệu. Nếu mua sau ${giay(tre)}, quy tắc A phải mua đắt thêm ${num(L.mot.giaTre, 1)} điểm, còn giá mua của quy tắc B lệch ${signed(L.hai.giaTre, 1)} điểm.`}
                series={[{ id: 'mot', name: 'Quy tắc A', tone: 'white', points: TB.mot }, { id: 'hai', name: 'Quy tắc B', tone: 'dash', points: TB.hai }]}
                tipX={(v) => <em>Sau {giay(v)}</em>} marks={[{ x: tre, label: 'mua ở đây' }]}
                x={{ min: 0, max: 60, ticks: [0, 15, 30, 45, 60], fmt: (v) => num(v), label: 'Giây sau tín hiệu' }}
                y={{ min: -1, max: 2, ticks: [-1, 0, 1, 2], fmt: (v) => signed(v), tip: (v) => signed(v, 2) }} refs={[0]} />
              <ul class="legend"><li><i class="key white" />Quy tắc A</li><li><i class="key dash" />Quy tắc B</li></ul>
            </figure>
            <div class="stats">
              <Stat label="Giá mua của A" value={`${signed(L.mot.giaTre, 1)} điểm`} note="so với lúc có tín hiệu" />
              <Stat label="Lãi lỗ của A" value={tien(L.mot.tien)} tone={mau(L.mot.tien)} note="cả ngày, 40 lệnh" />
              <Stat label="Giá mua của B" value={`${signed(L.hai.giaTre, 1)} điểm`} note="so với lúc có tín hiệu" />
              <Stat label="Lãi lỗ của B" value={tien(L.hai.tien)} tone={mau(L.hai.tien)} note="cả ngày, 40 lệnh" />
            </div>
            <p class="hint" role="status">
              {play?.cham ? `Nếu mua trễ khoảng ${giay(HET)} trở lên thì quy tắc A hết lãi. ` : 'Bạn chưa tìm ra mốc quy tắc A hết lãi, hãy kéo cho trễ dần. '}
              {play?.nhanh ? `Dù mua ngay trong nửa giây, quy tắc B vẫn lỗ ${num(-chayNgay(DS.hai, 0.5).tien / 1e6, 1)} triệu, nên có nhanh nữa cũng không giúp được gì.` : 'Bạn chưa thử quy tắc B ở mức nhanh nhất, hãy kéo về 1 giây trở xuống.'}
            </p>
            <TableView head={['Mua sau', 'Quy tắc A', 'Quy tắc B']} rows={[0.5, 2.5, 5, 10, 20, 30, 60].map((s) => [giay(s), tien(chayNgay(DS.mot, s).tien), tien(chayNgay(DS.hai, s).tien)])} />
          </section>
        )}

        {xong && (
          <section class="b01-buoc" aria-label="Vòng lặp của hệ thống">
            <h3>Bên trong hệ thống có gì? Thử bỏ đi một biến</h3>
            <p class="lead-in">Đây là vòng lặp ở Hình 01 của sách, viết bằng Python. Tín hiệu mua đang bật và sẽ còn bật thêm vài lần đọc giá nữa. Hãy bỏ <Term k="vithe">vị thế</Term> ra khỏi hàm quyết định, rồi xem hệ thống làm gì.</p>
            <div class="b01-doi">
              <div>
                <pre class="b01-ma" tabIndex={0} aria-label="Mã Python của vòng lặp">{'while san_mo_cua():\n    gia = lay_du_lieu()\n    lenh = quyet_dinh(gia'}{quen ? <s>{', vi_the'}</s> : <>, <b>vi_the</b></>}{')\n    if lenh:\n        khop = dat_lenh(lenh)\n        vi_the = cap_nhat(vi_the, khop)'}{'\n    '}<i>{'# không lệnh, không khớp:'}</i>{'\n    '}<i>{'# quay lại đọc giá mới'}</i></pre>
                <Switch label="Bỏ vị thế khỏi hàm quyết định" note={quen ? 'Hệ thống không biết mình đang giữ gì.' : 'Hệ thống đang biết mình giữ gì.'} checked={quen} onChange={rut} />
              </div>
              <NhatKy label="Log của hệ thống qua tám lần đọc giá" cot={['Giây', 'Giá', 'Hệ thống làm', 'Giữ']}
                dong={vongLap(quen).map((v) => ({ id: v.giay, o: [num(v.giay), num(v.gia, 1), v.lam, num(v.giu)] }))} />
            </div>
            {play?.daRut
              ? (
                <div class="verdict">
                  <p>{quen ? <><b>Chỉ sau sáu giây, hệ thống đã mua bốn hợp đồng và dùng hết sạch vốn.</b> Bạn có 100 triệu, mà mỗi hợp đồng cần 25 triệu <Term k="kyquy">margin</Term>. Quy tắc vẫn được làm đúng từng chữ, chỉ là hệ thống không biết mình đã mua rồi.</> : <><b>Đã đưa vị thế trở lại.</b> Hệ thống mua một lần rồi thôi, vì tới lần quyết định sau nó biết mình đang giữ 1 hợp đồng.</>}</p>
                  <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
                </div>
              ) : <p class="hint">Gạt công tắc để mở phần giải thích.</p>}
          </section>
        )}
      </div>
      <p class="fine">{!xong ? 'Giá ở đây là mô phỏng. Chơi xong, web sẽ nói rõ các giả định.' : <>Giá ở đây là mô phỏng. Bài này giả định quy tắc A báo đúng một nhịp tăng 1,6 điểm, nhưng chỉ sau 15 giây giá đã đi được nửa nhịp đó. Còn sau tín hiệu của quy tắc B thì giá lại giảm 0,5 điểm. Ngày hôm qua được chọn sẵn vì nó dễ gây hiểu nhầm. Tính trung bình nhiều ngày, bấm tay theo quy tắc A lỗ {num(-trungBinh('mot', TAY, 28), 1)} điểm mỗi ngày, còn theo quy tắc B lỗ tới {num(-trungBinh('hai', TAY, 28), 1)} điểm. Khoảng 6 ngày mới có một ngày A lỗ nặng hơn B. Mức phí 0,5 điểm là số làm tròn, bài 32 sẽ tính mức thật.</>}</p>
      {!unlocked && <p class="fine">{!du ? 'Hãy chạy cả hai quy tắc để đi tiếp.' : !xong ? 'Tìm đủ hai mốc trên thanh trượt thì phần cuối sẽ mở ra.' : 'Còn một công tắc nữa là tới phần giải thích.'}</p>}
    </>
  );
}

const SAY = { mot: 'giao quy tắc A', hai: 'giao quy tắc B', 'ca-hai': 'giao quy tắc nào cũng được', khong: 'không giao quy tắc nào' };

export default function Bai01() {
  const bang = useMemo(() => ['mot', 'hai'].map((q) => ({ q, ...TAY_KQ[q] })), []);
  return (
    <LessonShell id={1}
      intro={
        <div class="prose">
          <p>Bạn có 100 triệu đồng và hai quy tắc giao dịch <Term k="hopdongtuonglai">hợp đồng tương lai</Term> <Term k="vn30">VN30</Term>. Hôm qua bạn tự ngồi canh cả hai. Mỗi quy tắc báo 40 <Term k="tinhieu">tín hiệu</Term> mua, và mỗi lần mua xong thì giữ mười phút rồi bán. Với mỗi quy tắc, bạn chỉ kịp <Term k="datlenh">đặt lệnh</Term> cho 28 tín hiệu, lần nào cũng mất khoảng 30 giây từ lúc thấy tín hiệu tới lúc lệnh <Term k="khoplenh">khớp</Term>. Cuối ngày, cả hai đều lỗ.</p>
          <div class="board small">
            <table class="quote">
              <thead><tr><th scope="col">Quy tắc</th><th scope="col">Lúc bạn mua, giá đã</th><th scope="col">Lãi lỗ cả ngày</th></tr></thead>
              <tbody>{bang.map((b) => <tr key={b.q}><th scope="row">{TEN[b.q]}</th><td>{b.giaTre > 0 ? 'đắt thêm' : 'rẻ đi'} {num(Math.abs(b.giaTre), 1)} điểm</td><td class="down">{tien(b.tien)}</td></tr>)}</tbody>
            </table>
          </div>
          <p>Giá nhích một <Term k="diem">điểm</Term> thì mỗi hợp đồng lãi hoặc lỗ 100.000 đồng. Bạn vừa viết xong một chương trình đặt lệnh thay mình, nhưng tuần này chỉ kịp lập trình một quy tắc.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn giao quy tắc nào cho máy?',
        options: [
          { id: 'mot', text: 'Quy tắc A, dù hôm qua nó lỗ nhiều hơn' },
          { id: 'hai', text: 'Quy tắc B, vì nó lỗ ít hơn và mua được giá rẻ hơn' },
          { id: 'ca-hai', text: 'Quy tắc nào cũng được, máy nhanh thì cả hai đều khá lên' },
          { id: 'khong', text: 'Không giao quy tắc nào, vì bấm tay đã lỗ thì máy bấm cũng lỗ' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <BanChay {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>
            {g === 'mot' && 'Bạn giao quy tắc A, và máy đã đưa nó từ lỗ sang lãi. '}
            {g === 'hai' && 'Bạn giao quy tắc B vì nó lỗ ít hơn, nhưng khi máy chạy thì nó lại lỗ nhiều thêm. '}
            {g === 'ca-hai' && 'Bạn nghĩ cả hai đều sẽ khá lên, nhưng máy nhanh chỉ giúp được một trong hai quy tắc. '}
            {g === 'khong' && 'Bạn không giao quy tắc nào nên bỏ lỡ khoản lãi của quy tắc A. Hai khoản lỗ trông giống nhau nhưng khác nguyên nhân. '}
            Mua trễ mà phải trả đắt hơn thì quy tắc báo đúng, chỉ là bạn vào lệnh chậm. Còn mua trễ mà được giá rẻ hơn thì giá đang đi ngược tín hiệu. Đưa quy tắc dở vào hệ thống tốt thì chỉ thua lỗ tự động (<Page n="4" />).
          </p>
          <p>Có ba khái niệm hay bị gọi lẫn (<Page n="2" />). <Term k="thuattoan">Thuật toán giao dịch</Term> là bộ luật: mua bán gì, lúc nào, giá nào, bao nhiêu. Giao dịch thuật toán là để máy tự mua bán theo bộ luật đó. Hệ thống là toàn bộ phần xung quanh, chạy thành vòng lặp (<Page n="3" />): vị thế vừa có lại thành đầu vào cho quyết định sau.</p>
          <p>Sách ước tính máy đi hết một vòng trong 2,5 giây nếu không phải chờ khớp, còn bấm tay mất ít nhất 30 giây (<Page n="4" />). Vì máy lần nào cũng làm giống nhau, sau vài trăm lệnh bạn sẽ biết quy tắc tốt hay dở. Bấm tay thì kết quả còn lẫn cả những hôm bạn mệt.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Desk của bạn bắt đầu từ đây. Bạn có thể vào <a href="#/ban">hồ sơ desk</a> để đặt tên cho nó, còn thuật toán thì tới bài 12 mới chọn.</p>
          <HienNay k="nhip-du-lieu" />
        </>
      }
    />
  );
}
