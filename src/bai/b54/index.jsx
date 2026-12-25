import { useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, pct, signed } from '../../core/format.js';
import { CAP, CAU, HAO, KHACH, KY_SU, MOI, NEN_NHAN, PHIEN, SO_CAU, SUAT, TIEU_CHI, gioTay, laiCu, lenhNham, nenLam, nuaNam, tienDay, tong, trung, CU } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b54.css';

const cua = Object.fromEntries(KHACH.map((k) => [k.id, k]));
const TEN_QUYET = { nhan: 'Nhận', hen: 'Hẹn lại', 'tu-choi': 'Từ chối' };
const ty = (x) => `${num(x / 1e9, 1)} tỷ`, trieu = (x) => `${num(x / 1e6, Math.abs(x) < 10e6 ? 1 : 0)} triệu`, trieuDau = (x) => `${signed(x / 1e6, Math.abs(x) < 10e6 ? 1 : 0)} triệu`;
const nho = (x) => x[0].toLowerCase() + x.slice(1); // chỉ hạ chữ đầu, để “ETF” vẫn viết hoa
const tenNhieu = (ds) => ds.map((id) => nho(cua[id].ten)).join(', ');

function ChonBa({ value, onChange, disabled }) {
  const [tam, setTam] = useState([]);
  const ds = value ?? tam;
  const doi = (id) => { const m = ds.includes(id) ? ds.filter((x) => x !== id) : [...ds, id]; setTam(m); onChange(m.length === SUAT ? m : null); };
  return (
    <fieldset class="choices" disabled={disabled}>
      <legend class="sr">Chọn đúng ba khách</legend>
      {KHACH.map((k) => (
        <label key={k.id} class={ds.includes(k.id) ? 'choice on' : 'choice'}>
          <input type="checkbox" checked={ds.includes(k.id)} disabled={!ds.includes(k.id) && ds.length >= SUAT} onChange={() => doi(k.id)} />
          <span><b>{k.ten}.</b> {k.y}</span>
        </label>
      ))}
      {!disabled && <p class="fine" aria-live="polite">{ds.length < SUAT ? `Bạn còn ${SUAT - ds.length} suất.` : 'Bạn đã dùng hết ba suất. Muốn đổi thì bỏ chọn một người trước.'}</p>}
    </fieldset>
  );
}

// Chuyện nửa năm sau của từng khách, tùy bạn đã quyết gì.
function chuyen(id, q) {
  const nhan = q === 'nhan';
  switch (id) {
    case 'quy': return nhan ? [`+${ty(tienDay(4) - tienDay(20))}`, 'up', <>Hệ thống bán rải trong 20 phiên, mỗi phiên 500 lệnh nhỏ. Phần thiệt do tự đẩy giá xuống là {ty(tienDay(20))}, thay vì {ty(tienDay(4))} nếu dồn vào 4 phiên như lần trước. Cả quá trình không cần đoán giá lần nào. Đổi lại, giá có thể trôi đi trong 20 phiên đó.</>]
      : [`−${ty(tienDay(4))}`, 'down', <>Họ bán dồn vào 4 phiên như lần trước và tự đẩy giá xuống. Nếu có hệ thống bán rải ra 20 phiên thì chỉ mất {ty(tienDay(20))}.</>];
    case 'etf': return nhan ? [`${num(gioTay)} giờ`, '', <>Đó là số giờ bấm tay mà hệ thống làm thay trong nửa năm. Khoảng {num(lenhNham)} lệnh bấm nhầm cũng không còn xảy ra.</>]
      : ['Vẫn bấm tay', '', <>Nửa năm mất {num(gioTay)} giờ và khoảng {num(lenhNham)} lệnh bấm nhầm, cho một việc đã có sẵn công thức.</>];
    case '12-nam': return nhan ? [trieuDau(laiCu(CU.may)), 'up', <>Đây là lãi kỳ vọng sau nửa năm: thuật toán bắt đủ {CU.may} tín hiệu, còn làm tay chỉ kịp {CU.tay} và lãi {trieu(laiCu(CU.tay))}. Luật thì vẫn là luật cũ, nên cứ năm lần nửa năm như vậy sẽ có khoảng một lần lỗ.</>]
      : [trieuDau(laiCu(CU.tay)), 'up', <>Ông vẫn bấm tay và chỉ kịp {CU.tay} trong {CU.may} tín hiệu. Nếu có thuật toán thì lãi kỳ vọng là {trieu(laiCu(CU.may))}.</>];
    case 'tien-si': return nhan ? ['Mất 3 tháng', '', <>Viết xong bạn mới backtest, và thấy mỗi round trip lãi {pct(CAP.lai, 1)} trước phí nhưng tốn tới {pct(CAP.hao, 2)}. Toán thì đúng, chỉ là chưa tính chi phí.</>]
      : q === 'hen' ? ['2 tuần', '', <>Bạn ra điều kiện là phải backtest có trừ phí. Hai tuần sau, ông thấy mỗi round trip lãi {pct(CAP.lai, 1)} mà tốn {pct(CAP.hao, 2)}, nên đang tìm cặp lệch rộng hơn. Desk của bạn không mất công nào.</>]
        : ['Mất liên lạc', '', <>Ông có luật viết ra được, chỉ thiếu một lần backtest có trừ phí. Nếu bạn hẹn lại kèm điều kiện đó thì cũng không tốn gì.</>];
    case 'moi': return nhan ? [trieuDau(nuaNam(0, MOI.may)), 'down', <>Bot không hỏng lần nào. Nó chạy {MOI.may} round trip mỗi phiên theo một luật không có lợi thế, mà mỗi round trip tốn {num(HAO, 2)} điểm. Nếu tự bấm tay thì cậu ấy chỉ mất {trieu(-nuaNam(0, MOI.tay))}.</>]
      : [trieuDau(nuaNam(0, MOI.tay)), 'down', <>Cậu ấy tự bấm tay, cứ ba phiên một round trip. Cũng luật đó mà giao cho bot chạy {MOI.may} round trip mỗi phiên thì mất {trieu(-nuaNam(0, MOI.may))}.</>];
    default: return nhan ? [trieuDau(nuaNam(0, KY_SU.may)), 'down', <>Code đẹp, chạy êm suốt {PHIEN} phiên. Nhưng bộ tham số đẹp nhất trong quá khứ không có lợi thế gì ở hiện tại, nên tiền cứ mất dần vì phí và slippage.</>]
      : ['0 đồng', '', <>Anh ấy quay về ghi lệnh ra giấy để tìm phương pháp trước. Kỹ năng code vẫn còn đó, khi nào có phương pháp thì dùng.</>];
  }
}

function PhongCho({ play, keep, guess }) {
  const { dang, hoi, xep } = play, k = cua[dang];
  const file = useRef(null);
  const daHoi = Object.values(hoi).reduce((s, x) => s + x.length, 0), con = SO_CAU - daHoi;
  // Luôn chừa một câu cho mỗi khách khác chưa được hỏi, nếu không thì có người không bao giờ quyết được.
  const chua1 = KHACH.filter((x) => x.id !== dang && !hoi[x.id]?.length).length, hoiDuoc = con > chua1, khoa = !hoi[k.id]?.length && con > 0;
  const nhan = KHACH.filter((x) => xep[x.id] === 'nhan').length, chua = KHACH.filter((x) => !xep[x.id]);
  const mo = (id) => { keep({ dang: id }); setTimeout(() => file.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>Phòng chờ</h3><span>Còn {con} câu hỏi, {Math.max(0, SUAT - nhan)} suất</span></div>
      <ul class="b54-cho">
        {KHACH.map((x) => (
          <li key={x.id}><button type="button" aria-pressed={x.id === dang} class={x.id === dang ? 'on' : ''} onClick={() => mo(x.id)}>
            <b>{x.ten}</b><span>{xep[x.id] ? TEN_QUYET[xep[x.id]] : hoi[x.id]?.length ? `đã hỏi ${hoi[x.id].length} câu` : 'chưa hỏi'}</span>
          </button></li>
        ))}
      </ul>
      <div class="b54-ho-so" ref={file} tabIndex={-1}>
        <p><b>{k.ten}.</b> {k.y}.{guess.includes(k.id) && <span class="hint"> Lúc đầu bạn đã chọn khách này.</span>}</p>
        <dl>
          {CAU.filter((c) => hoi[k.id]?.includes(c.id)).map((c) => <div key={c.id}><dt>{c.hoi}</dt><dd>“{k.dap[c.id]}”</dd></div>)}
        </dl>
        {CAU.some((c) => !hoi[k.id]?.includes(c.id)) && (
          <div class="actions" role="group" aria-label={`Hỏi ${nho(k.ten)}`}>
            {CAU.filter((c) => !hoi[k.id]?.includes(c.id)).map((c) => (
              <button key={c.id} type="button" class="btn led" disabled={!hoiDuoc} onClick={() => keep({ hoi: { ...hoi, [k.id]: [...(hoi[k.id] ?? []), c.id] } })}>{c.hoi}</button>
            ))}
          </div>
        )}
        {!hoiDuoc && con > 0 && <p class="hint">Bạn còn {con} câu, phải để dành cho {chua1} khách chưa được hỏi.</p>}
        <Segments label={khoa ? 'Hỏi ít nhất một câu rồi mới quyết định' : 'Quyết định của bạn'} disabled={khoa} value={xep[k.id]} onChange={(v) => keep({ xep: { ...xep, [k.id]: v } })}
          options={Object.entries(TEN_QUYET).map(([v, ten]) => ({ v, ten }))} />
      </div>
      {nhan > SUAT && <p class="hint" role="status">Bạn đang nhận {nhan} khách mà chỉ có {SUAT} suất, nên phải bớt đi {nhan - SUAT} người.</p>}
      <div class="actions">
        {chua.length > 0 && <button type="button" class="btn led" onClick={() => mo((chua.find((x) => x.id !== dang) ?? chua[0]).id)} disabled={chua.length === 1 && chua[0].id === dang}>Sang khách tiếp theo</button>}
        <button type="button" class="btn led solid" disabled={chua.length > 0 || nhan > SUAT} onClick={() => keep({ ky: true })}>{chua.length ? `Còn ${chua.length} khách chưa quyết định` : 'Chốt và xem sáu tháng sau'}</button>
      </div>
    </div>
  );
}

const ketNhan = (k, n) => (k === 0 ? 'Bạn không nhận khách nào.' : n === 0 ? `Bạn nhận ${k} khách, nhưng không ai được lợi ngay.` : n === k ? `Bạn nhận ${k} khách và ${k === 1 ? 'khách này' : 'cả ' + k + ' đều'} được lợi ngay.` : `Bạn nhận ${k} khách, trong đó có ${n} khách được lợi ngay.`);
function SauThang({ xep, guess, dau }) {
  const nhan = KHACH.filter((k) => xep[k.id] === 'nhan').map((k) => k.id), n = trung(nhan), p = trung(guess);
  return (
    <div class="board">
      <div class="board-head"><h3 tabIndex={-1} ref={dau}>Sáu tháng sau</h3><span>Số tiền tính theo giả định của bài</span></div>
      <p class="verdict b54-ket"><b>{ketNhan(nhan.length, n)}</b> Lúc mới nghe giới thiệu, bạn chọn đúng {p} trên {SUAT}. {n < SUAT ? `Ba khách mà thuật toán giúp được ngay là ${tenNhieu(NEN_NHAN)}.` : 'Cả ba đều có sẵn việc rõ ràng để giao cho thuật toán.'}</p>
      <ul class="b54-ra">
        {KHACH.map((k) => { const [so, tone, chu] = chuyen(k.id, xep[k.id]); return (
          <li key={k.id}>
            <p><b>{k.ten}</b><span>{TEN_QUYET[xep[k.id]]}{nenLam(k) !== xep[k.id] && `, đúng ra nên ${TEN_QUYET[nenLam(k)].toLowerCase()}`}</span></p>
            <strong class={tone}>{so}</strong>
            <p class="hint">{chu}</p>
          </li>
        ); })}
      </ul>
      <TableView title="Xem bảng chấm điểm từng khách" head={['Khách', ...TIEU_CHI, 'Tổng']} rows={KHACH.map((k) => [k.ten, k.diem[0], k.diem[1], k.diem[2], k.diem[3] ? `−${k.diem[3]}` : 0, num(tong(k))])} />
      <p class="hint">Đây là thang điểm riêng của bài này: từ 4 điểm thì nhận, 2 hoặc 3 điểm thì hẹn lại, dưới 2 điểm thì từ chối.</p>
    </div>
  );
}

function ThemLenh({ play, keep, unlock, unlocked, read }) {
  const lai = play.lai ?? 0.5, vong = play.vong ?? 1, kq = nuaNam(lai, vong), len = lai > HAO;
  const chinh = (o) => {
    const m = { lai, vong, ...o }, a = { len: play.len || (m.lai > HAO && m.vong >= 5), xuong: play.xuong || (m.lai < HAO && m.vong >= 5) };
    keep({ ...m, ...a });
    if (a.len && a.xuong) unlock();
  };
  const nhin = [!play.xuong && `kéo tới 5 round trip trở lên trong lúc lãi mỗi round trip còn dưới ${num(HAO, 2)} điểm`, !play.len && `nâng lãi mỗi round trip lên trên ${num(HAO, 2)} điểm mà vẫn chạy từ 5 round trip mỗi phiên trở lên`].filter(Boolean);
  return (
    <div class="board">
      <div class="board-head"><h3>“Càng nhiều lệnh càng nhiều lãi”</h3><span>Một hợp đồng VN30, {PHIEN} phiên</span></div>
      <p class="lead-in">Người mới tin câu này nên muốn bot chạy cả ngày. Bạn kéo hai thanh dưới đây để xem khi nào thì nó đúng. Mỗi <Term k="vonggiaodich">round trip</Term> tốn {num(HAO, 2)} điểm, gồm phí, thuế và <Term k="truotgia">slippage</Term>.</p>
      <div class="two b54-keo">
        <Slider label="Lãi mỗi round trip, trước phí" min={0} max={2} step={0.1} value={lai} fmt={(v) => `${num(v, 1)} điểm`} onInput={(v) => chinh({ lai: v })} />
        <Slider label="Số round trip mỗi phiên" min={1} max={10} value={vong} fmt={num} onInput={(v) => chinh({ vong: v })} />
      </div>
      <figure>
        <figcaption>Lãi hoặc lỗ trung bình sau {PHIEN} phiên, tính bằng triệu đồng, theo số round trip mỗi phiên. Vạch vàng là hòa vốn.</figcaption>
        <LineChart height={220} label={`Lãi ${num(lai, 1)} điểm mỗi round trip, ${vong} round trip mỗi phiên: ${trieuDau(kq)} đồng.`}
          series={[{ id: 'kq', name: 'triệu đồng', tone: len ? 'up' : 'down', end: false, points: Array.from({ length: 11 }, (_, n) => [n, nuaNam(lai, n) / 1e6]) }]}
          dots={[{ x: vong, y: kq / 1e6, tone: len ? 'up' : 'down', big: true }]} refs={[0]} tipX={(v) => <em>{num(v)} round trip mỗi phiên</em>}
          x={{ min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10], fmt: (v) => num(v), label: 'Số round trip mỗi phiên' }}
          y={{ min: -130, max: 130, ticks: [-100, -50, 0, 50, 100], fmt: (v) => signed(v), tip: (v) => signed(v, 1) }} />
      </figure>
      <div class="stats b54-hai">
        <Stat label="Mỗi round trip, sau phí" value={`${signed(lai - HAO, 2)} điểm`} tone={len ? 'up' : 'down'} />
        <Stat label="Sau nửa năm" value={`${trieuDau(kq)} đồng`} tone={len ? 'up' : 'down'} />
      </div>
      <p class="verdict" aria-live="polite">{len ? <><b>Càng thêm round trip càng lãi.</b> Khi lợi thế mỗi lệnh lớn hơn phí, bot sẽ nhân nó lên. Ngoài đời, giao dịch dày quá thì lợi thế mỗi lệnh thường mỏng đi.</> : <><b>Càng thêm round trip càng lỗ nhanh.</b> Lợi thế mỗi lệnh không đủ bù phí, nên bot chỉ nhân khoản lỗ lên.</>}</p>
      {unlocked ? <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button> : <p class="hint">Để mở phần giải thích: {nhin.join(', rồi ')}.</p>}
    </div>
  );
}

function TuVan({ guess, play: luu, keep, ...p }) {
  const play = { dang: KHACH[0].id, hoi: {}, xep: {}, ky: false, ...luu };
  const dau = useRef(null);
  const giu = (o) => { keep(o); if (o.ky) setTimeout(() => { dau.current?.focus({ preventScroll: true }); dau.current?.scrollIntoView({ block: 'start' }); }, 0); };
  return (
    <>
      <div class="lead">
        <h2>{play.ky ? 'Sáu khách giờ ra sao' : 'Hỏi rồi hãy nhận'}</h2>
        <p>{play.ky ? 'Cùng tìm đến một desk mà sáu khách có sáu kết cục khác nhau.' : `Hỏi thì khách nào cũng trả lời thật, nhưng bạn chỉ có thời gian cho ${SO_CAU} câu, và khách nào cũng phải được hỏi ít nhất một câu. Quyết định xong cả sáu người thì bạn chốt.`}</p>
      </div>
      {play.ky ? <><SauThang xep={play.xep} guess={guess} dau={dau} /><ThemLenh play={play} keep={keep} {...p} /></> : <PhongCho play={play} keep={giu} guess={guess} />}
    </>
  );
}

export default function Bai54() {
  return (
    <LessonShell id={54}
      intro={
        <div class="prose">
          <p>Desk của bạn nhận viết bot giao dịch thuê. Sáng nay có sáu khách ngồi chờ, ai cũng muốn một con bot giao dịch bằng tiền thật của mình.</p>
          <p>Mỗi suất tốn ba tháng làm việc, mà năm nay bạn chỉ còn ba suất. Nếu nhận nhầm thì khách mất tiền, còn bạn mất ba tháng.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Mới nghe giới thiệu, bạn định dành ba suất cho ai?',
        render: (p) => <ChonBa {...p} />,
        say: (g) => tenNhieu(g),
      }}
      sim={(p) => <TuVan {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>Lúc đầu bạn chọn đúng {trung(g)} trong 3 khách nên nhận. {g.includes('moi') ? 'Mức lãi 40% của người mới nghe hấp dẫn, nhưng đó mới là 22 lệnh chưa trừ phí, trong lúc cả thị trường đi lên.' : g.includes('ky-su') ? 'Kỹ sư code giỏi, nhưng chưa có phương pháp nào để viết thành code.' : g.includes('tien-si') ? 'Tiến sĩ có công thức, nhưng chưa bao giờ chạy backtest có trừ phí.' : 'Cả ba đều có sẵn việc rõ ràng để giao cho thuật toán.'}</p>
          <p>Quỹ lớn mua bán nhiều và thường xuyên, nên một hệ thống tự động làm thay được cả đội đặt lệnh và giảm slippage (<Page n="212" />) mà không cần đoán giá. <Term k="etf">Quỹ ETF</Term> vốn đã chạy theo công thức. Nhà đầu tư lâu năm có phương pháp ổn định nên viết được thành thuật toán (<Page n="213" />).</p>
          <p>Chuyên gia toán cũng thuộc nhóm phù hợp, vì những chiến lược như pair trading phải đặt và hủy lệnh liên tục, làm tay không nổi (<Page n="213–214" />). Nhưng trước đó họ vẫn phải chứng minh là chiến lược có lãi.</p>
          <p>Người chưa có phương pháp mà trông vào bot để tìm <Term k="chenthanh">holy grail</Term> thì thường thất vọng, vì backtest xa thực tế hoặc tính thiếu chi phí. Sách khuyên họ bắt đầu nhỏ (<Page n="214" />). Sách cũng dự báo rằng sau này thuật toán sẽ chiếm phần lớn khối lượng giao dịch, nhưng chỉ một số ít người dùng được (<Page n="212" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Bạn thử đặt mình vào ghế khách hàng: thuật toán của bạn đã có sổ ghi lệnh trừ phí chưa, và luật đã đủ rõ để viết thành code chưa? Bước 4 tới bước 8 trong sơ đồ 9 bước là để trả lời câu thứ nhất.</p>
          <HienNay k="lo-chan" />
        </>
      }
    />
  );
}
