import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { COC, GIAY_HET, HD, khoa, khoaNham, kichBan, lenhTruoc, matDungHinh, matKhiKhoa, matSau, MAT_HET, MAT_VONG, nhatKy, ROI, TOI_DA, VON, vongSau } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b03.css';

const DONG = 10, NHIP = 3; // số dòng log trên màn hình; số giây mỗi lần bấm ở chế độ từng bước
const trieu = (x) => `${num(x / 1e6, x < 1e6 && x > 0 ? 2 : 1)} triệu`;
const giayChu = (s) => `${num(s, Number.isInteger(s) ? 0 : 1)} giây`;
const gio = (t) => `09:${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t) % 60).padStart(2, '0')}`;
const VIEC = { cho: 'Chờ tín hiệu', mua: `Mua ${HD}`, giu: `Đang giữ ${HD}`, ban: `Bán ${HD}`, not: `Bạn bán nốt ${HD}` };
const giamChuyenDong = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Đồng hồ của mô phỏng: chạy theo giây thật, tab bị ẩn thì đứng lại.
function useDongHo(chay, tu) {
  const [t, setT] = useState(tu);
  useEffect(() => {
    if (!chay) return;
    let truoc = performance.now();
    const id = setInterval(() => {
      const nay = performance.now(), d = Math.min(1, (nay - truoc) / 1000);
      truoc = nay;
      if (!document.hidden) setT((x) => x + d);
    }, 80);
    return () => clearInterval(id);
  }, [chay]);
  return [t, setT];
}

function Nhat({ kb, t, tay, khoaO, trong }) {
  const { ds } = nhatKy(kb, t, tay);
  const dong = ds.slice(-DONG).reverse();
  if (khoaO) dong.unshift({ khoa: true });
  while (dong.length < DONG) dong.push(null);
  return (
    <table class="b03-log">
      <caption class="sr">Log của thuật toán, dòng mới nhất ở trên</caption>
      <colgroup><col style={{ width: '24%' }} /><col style={{ width: '32%' }} /><col style={{ width: '20%' }} /><col style={{ width: '24%' }} /></colgroup>
      <thead><tr><th scope="col">Giờ</th><th scope="col">Hành động</th><th scope="col" class="b03-so">Giá</th><th scope="col" class="b03-so">Lãi lỗ, đồng</th></tr></thead>
      <tbody>
        {dong.slice(0, DONG).map((x, i) => (x === null
          ? <tr key={`r${i}`} class="b03-mo"><td colSpan={4}>{trong && i === 0 ? trong : ''}</td></tr>
          : x.khoa
            ? <tr key="khoa" class="b03-khoa"><td>{gio(khoaO.t)}</td><td colSpan={3}>{khoaO.vi === 'vong' ? 'Quá giới hạn số lệnh, đã khóa' : 'Chạm giới hạn lỗ, đã khóa'}</td></tr>
            : <tr key={`${x.t}${x.viec}`} class={x.viec === 'cho' || x.viec === 'giu' ? 'b03-mo' : ''}>
              <td>{gio(x.t)}</td><td>{VIEC[x.viec]}</td><td class="b03-so">{num(x.gia, 1)}</td>
              <td class={`b03-so ${x.tien > 0 ? 'up' : x.tien < 0 ? 'down' : ''}`}>{x.tien === undefined ? '' : signed(x.tien)}</td></tr>))}
      </tbody>
    </table>
  );
}

const CHE = [{ v: 'that', ten: 'Thời gian thật' }, { v: 'buoc', ten: 'Từng 3 giây' }];

// Lượt một: người học ngồi canh thuật toán.
function NgoiCanh({ guess, play, keep }) {
  const che = play?.che ?? (giamChuyenDong() ? 'buoc' : 'that');
  const luot = play?.luot ?? 1, dung = play?.dung ?? null, oan = play?.oan ?? null;
  const [bat, setBat] = useState(false);
  // Vừa dừng nhầm thì luot đã nhảy sang buổi mới, nhưng màn hình phải giữ nguyên buổi cũ để đọc lại.
  const tienDo = useTien(dung ? dung.luot : null, 900);
  const buoi = dung?.luot ?? (oan !== null && !bat ? Math.max(1, luot - 1) : luot);
  const kb = useMemo(() => kichBan(buoi), [buoi]);
  const [t, setT] = useDongHo(bat && che === 'that', 0);
  const khung = useRef(null), nutDung = useRef(null), ketQua = useRef(null);
  const hien = dung ? dung.t : oan !== null && !bat ? oan : t;
  const luc = bat || dung || oan !== null ? hien : -1;
  const { giu, tien } = nhatKy(kb, luc, !bat);

  const mo = () => {
    setT(0); setBat(true); keep({ luot, che, oan: null });
    setTimeout(() => { nutDung.current?.focus({ preventScroll: true }); khung.current?.scrollIntoView({ block: 'start' }); }, 0);
  };
  const tat = (luc) => {
    setBat(false);
    const giay = Math.round((luc - kb.hong) * 10) / 10;
    if (luc < kb.hong) { keep({ oan: Math.floor(luc * 10) / 10, luot: luot + 1 }); return; }
    const g = Math.min(TOI_DA, Math.max(0.1, giay));
    keep({ dung: { luot, t: kb.hong + g, giay: g }, cu: [...(play?.cu ?? []), g].slice(-50), oan: null });
    setTimeout(() => { ketQua.current?.focus({ preventScroll: true }); }, 0);
  };
  useEffect(() => { if (bat && t >= kb.hong + TOI_DA) tat(kb.hong + TOI_DA); }, [bat, t]);
  const lai = () => { setT(0); keep({ dung: null, luot: luot + 1, oan: null }); };

  return (
    <div ref={khung}>
      <div class="board-head"><h3>Sáng nay, vốn 100 triệu đồng</h3><span>Mô phỏng, dòng mới nhất ở trên</span></div>
      <div class="b03-nut">
        {!dung && !bat && <button type="button" class="btn led solid" onClick={mo}>{oan !== null ? 'Bật lại thuật toán' : 'Bật thuật toán lúc 9 giờ'}</button>}
        {bat && che === 'buoc' && <button type="button" class="btn led" onClick={() => setT(t + NHIP)}>Xem {NHIP} giây tiếp</button>}
        {!dung && <button type="button" ref={nutDung} class={`btn led ${bat ? 'solid' : ''}`} disabled={!bat} onClick={() => tat(t)}>Dừng khẩn cấp</button>}
      </div>
      <div class="stats" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <Stat label="Lãi lỗ từ 9 giờ" value={`${signed(tien)} đồng`} tone={tien > 0 ? 'up' : tien < 0 ? 'down' : ''} />
        <Stat label="Đang giữ" value={`${giu ? HD : 0} hợp đồng`} />
      </div>
      {oan !== null && !bat && (
        <div class="verdict">
          <p><b>Bạn dừng ở giây {num(oan, Number.isInteger(oan) ? 0 : 1)}, lúc thuật toán vẫn đang chạy đúng.</b> Lệnh lỗ xen lẫn lệnh lãi là chuyện bình thường. Khi bị lỗi thì trông khác hẳn: nó vừa mua xong đã bán ra thấp hơn, và lần nào cũng vậy. Hãy bật lại rồi canh tiếp.</p>
        </div>
      )}
      <Nhat kb={kb} t={luc} tay={!bat} trong="Thuật toán chưa chạy." />
      <p class="sr" role="status">{bat && che === 'buoc' ? `Giây ${num(t)}. Lãi lỗ từ 9 giờ ${signed(tien)} đồng. ${nhatKy(kb, t).ds.filter((x) => x.t > t - NHIP).map((x) => `${VIEC[x.viec]} giá ${num(x.gia, 1)}`).join(', ')}.` : ''}</p>
      {!dung && <div class="b03-che"><Segments label="Đồng hồ" value={che} options={CHE} disabled={bat} onChange={(v) => keep({ che: v })} />
        <p class="hint">{che === 'that' ? 'Một giây ở đây là một giây thật. Nếu không muốn đọc chữ chạy, bạn chọn “Từng 3 giây”.' : 'Mỗi lần bấm là 3 giây trôi qua. Bạn cứ đọc xong rồi bấm tiếp, thấy thuật toán bị lỗi thì bấm dừng.'}</p></div>}
      {dung && (
        <div class="verdict" tabIndex={-1} ref={ketQua}>
          <p><b>{dung.giay >= TOI_DA ? 'Đã một phút mà thuật toán vẫn chạy, nên mô phỏng dừng thay bạn.' : `Thuật toán bị lỗi lúc ${gio(kb.hong)}, và bạn dừng nó sau ${giayChu(dung.giay)}.`}</b> Trong lúc đó nó đã mua cao bán thấp {num(vongSau(dung.giay))} <Term k="vonggiaodich">round trip</Term>, mỗi lần mất {num(MAT_VONG)} đồng, tổng cộng là <b class="down">{trieu(matSau(dung.giay))} đồng</b>. {soVoiDoan(guess, dung.giay)}{che === 'buoc' && dung.giay < TOI_DA && ' Ở chế độ này đồng hồ đứng lại trong lúc bạn đọc, còn ngoài đời thì vừa đọc vừa mất tiền.'}</p>
          <p style={{ marginTop: '10px' }}>Đó là khi bạn đang nhìn chằm chằm vào màn hình và biết trước sẽ có lỗi. Còn đây là số tiền mất nếu lúc đó bạn đang làm việc khác:</p>
          <div style={{ marginTop: '12px', maxWidth: '640px' }}>
            <Bars label="Số tiền mất theo thời gian phản ứng" tien={tienDo} max={VON / 1e6} fmt={(v) => `${num(v, v < 10 ? 1 : 0)} triệu`} rows={[
              { id: 'ban', ten: 'Bạn vừa rồi', note: giayChu(dung.giay), v: matSau(dung.giay) / 1e6, tone: 'down' },
              { id: 'nuoc', ten: 'Đi lấy nước', note: '2 phút', v: matSau(120) / 1e6, tone: 'down' },
              { id: 'goi', ten: 'Nghe điện thoại', note: '5 phút', v: matSau(300) / 1e6, tone: 'down' },
              { id: 'hop', ten: 'Đang họp', note: '10 phút', v: matSau(600) / 1e6, tone: 'down' },
            ]} />
          </div>
          <p class="hint">Mỗi hợp đồng cần {num(COC / 1e6)} triệu <Term k="kyquy">margin</Term>, nên khi vốn vơi đi thì thuật toán mua được ít hơn và tiền cũng mất chậm lại. Nếu không ai dừng, phải tới {num(Math.floor(GIAY_HET / 60))} phút {GIAY_HET % 60} giây nó mới hết margin để mua tiếp. Lúc đó 100 triệu chỉ còn {num((VON - MAT_HET) / 1e6)} triệu.{(play?.cu ?? []).length > 1 && ` Thời gian phản ứng qua các lần của bạn: ${play.cu.map((x) => num(x, 1)).join('; ')} giây.`}</p>
          <div class="actions"><button type="button" class="btn led" onClick={lai}>Canh thêm một buổi khác</button></div>
        </div>
      )}
    </div>
  );
}
const soVoiDoan = (doan, that) => (that === doan ? `Bạn đã đoán đúng ${doan} giây.` : `Bạn đã đoán ${doan} giây, ${Math.abs(that - doan) < 1 ? 'gần đúng' : `thực tế ${that < doan ? 'nhanh' : 'chậm'} hơn ${giayChu(Math.round(Math.abs(that - doan) * 10) / 10)}`}.`);

const CHOT_VONG = [{ v: 0, ten: 'Không đặt' }, { v: 5, ten: '5 lệnh' }, { v: 20, ten: '20 lệnh' }];
const CHOT_LO = [{ v: 0, ten: 'Không đặt' }, { v: 0.02, ten: '2%' }, { v: 0.03, ten: '3%' }, { v: 0.05, ten: '5%' }];
const tenChot = ({ vi }, c) => (vi === 'vong' ? `Giới hạn ${c.vong} lệnh mỗi phút` : `Giới hạn lỗ ${num(c.lo * 100)}%`);

const soVoiChot = (ban, may) => (ban < may ? 'Bạn nhanh hơn vì lúc đó bạn đang ngồi nhìn, còn giới hạn thì ngày nào cũng hoạt động.'
  : ban > may ? 'Giới hạn nhanh hơn, và ngày nào nó cũng hoạt động.' : 'Hai bên nhanh ngang nhau, nhưng giới hạn thì ngày nào cũng hoạt động.');

// Lượt hai: không ai canh, chỉ có giới hạn tự khóa.
const LUOT_CHOT = 7;
function DatChot({ play, keep, unlock, read }) {
  const chot = play?.chot ?? { vong: 0, lo: 0 }, chay2 = play?.chay2 ?? null, dung = play.dung;
  const kb = useMemo(() => kichBan(LUOT_CHOT), []);
  const che = play?.che ?? (giamChuyenDong() ? 'buoc' : 'that');
  const tu = kb.hong - 3;
  const [bat, setBat] = useState(false);
  const [t, setT] = useDongHo(bat && che === 'that', tu);
  const ketQua = useRef(null), khung = useRef(null);
  const trong = !chot.vong && !chot.lo;
  // k: giới hạn đang chọn, có thể là không đặt gì. daKhoa: lượt đã chạy xong, giữ nguyên dù người học đổi giới hạn.
  const k = useMemo(() => (trong ? null : khoa(kb, chot)), [chot.vong, chot.lo]);
  const daKhoa = useMemo(() => (chay2 && !bat ? khoa(kb, chay2) : null), [chay2, bat]);
  // Khóa vì quá số lệnh thì lệnh mua cuối đã bị chặn, không được hiện như một lệnh đã khớp.
  const lucKhoa = (x) => x.t - (x.vi === 'vong' ? 0.01 : 0);
  const luc = bat ? Math.min(t, lucKhoa(k)) : daKhoa ? lucKhoa(daKhoa) : tu;
  const xong = () => { setBat(false); keep({ chay2: { ...chot } }); unlock(); setTimeout(() => ketQua.current?.focus({ preventScroll: true }), 0); };
  useEffect(() => { if (bat && t >= k.t) xong(); }, [bat, t]);
  const chay = () => { setT(tu); keep({ chay2: null, chot }); setBat(true); setTimeout(() => khung.current?.scrollIntoView({ block: 'nearest' }), 0); };

  return (
    <section class="b03-phan" aria-label="Đặt giới hạn tự khóa">
      <h3>Đặt giới hạn để hệ thống tự khóa</h3>
      <p class="lead-in">Mỗi giới hạn là vài dòng code chạy riêng, tự khóa thuật toán khi thấy dấu hiệu bất thường. Hãy đặt một hoặc cả hai giới hạn dưới đây, rồi chạy một buổi sáng khác có cùng lỗi đó. Lần này không có ai ngồi canh.</p>
      <div class="b03-dat">
        <Segments label="Khóa khi gửi quá bao nhiêu lệnh trong một phút" value={chot.vong} options={CHOT_VONG} disabled={bat} onChange={(v) => keep({ chot: { ...chot, vong: v } })} />
        <Segments label="Khóa khi lỗ trong ngày chạm mức" value={chot.lo} options={CHOT_LO} disabled={bat} onChange={(v) => keep({ chot: { ...chot, lo: v } })} />
      </div>
      <div class="b03-nut" ref={khung}>
        {!bat && <button type="button" class={`btn led ${chay2 ? '' : 'solid'}`} disabled={trong} onClick={chay}>{chay2 ? 'Chạy lại với giới hạn đang chọn' : 'Chạy, không ai canh'}</button>}
        {bat && che === 'buoc' && <button type="button" class="btn led" onClick={() => setT(t + NHIP)}>Xem {NHIP} giây tiếp</button>}
        {bat && <button type="button" class="btn led solid" onClick={() => setT(k.t)}>Tua tới lúc bị khóa</button>}
      </div>
      {trong && <p class="hint">Bạn cần đặt ít nhất một giới hạn thì mới chạy được. Nếu không có ai canh mà cũng không có giới hạn nào, sau khoảng {num(GIAY_HET / 60)} phút 100 triệu chỉ còn {num((VON - MAT_HET) / 1e6)} triệu.</p>}
      {(bat || daKhoa) && <Nhat kb={kb} t={luc} tay={!bat} khoaO={daKhoa} />}
      {daKhoa && (
        <div class="verdict" tabIndex={-1} ref={ketQua}>
          <p><b>{tenChot(daKhoa, chay2)} đã khóa thuật toán {giayChu(daKhoa.t - kb.hong)} sau khi lỗi xuất hiện, và bạn mất {trieu(matKhiKhoa(kb, daKhoa))} đồng.</b> {daKhoa.vi === 'vong' && `Giới hạn này đếm cả ${lenhTruoc(kb)} lệnh được gửi lúc thuật toán còn chạy đúng. `}Còn lúc tự canh, bạn cần {giayChu(dung.giay)} và mất {trieu(matSau(dung.giay))} đồng. {soVoiChot(dung.giay, daKhoa.t - kb.hong)}</p>
          <CaNam chot={chot} />
          <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
        </div>
      )}
    </section>
  );
}

function CaNam({ chot }) {
  const kb = useMemo(() => kichBan(LUOT_CHOT), []);
  const k = khoa(kb, chot), nham = khoaNham(chot);
  const mat = matDungHinh(chot.lo);
  return (
    <>
      <p style={{ marginTop: '16px' }}>Bạn thử đổi hai giới hạn ở trên và xem bảng này thay đổi ra sao. Giới hạn nào không phát hiện được ngày giá đóng băng? Giới hạn nào hay khóa nhầm?</p>
      <div class="table-scroll" style={{ marginTop: '10px' }}>
        <table class="quote">
          <caption class="sr">Hai giới hạn đang chọn gặp ba kiểu ngày</caption>
          <thead><tr><th scope="col">Kiểu ngày</th><th scope="col">Không giới hạn</th><th scope="col">Giới hạn đang chọn</th></tr></thead>
          <tbody>
            <tr><th scope="row">Bị lặp lệnh</th><td class="down">−{num(MAT_HET / 1e6)} triệu</td><td class="down">−{k ? trieu(matKhiKhoa(kb, k)) : `${num(MAT_HET / 1e6)} triệu`}</td></tr>
            <tr><th scope="row">Giá đóng băng</th><td class="down">−{num(matDungHinh(0) / 1e6)} triệu</td><td class="down">−{num(mat / 1e6)} triệu</td></tr>
            <tr><th scope="row">250 ngày bình thường</th><td>0 ngày bị khóa</td><td>{nham < 0.5 ? '0' : `khoảng ${num(nham)}`} ngày bị khóa</td></tr>
          </tbody>
        </table>
      </div>
      <p class="hint">Vào ngày giá đóng băng, thuật toán đang giữ {HD} hợp đồng và vẫn thấy giá cũ, trong khi giá thật đã giảm {ROI} điểm. Nó không gửi lệnh nào nên giới hạn số lệnh không phát hiện được gì.{chot.lo ? ' Giới hạn lỗ thì phát hiện được, vì nó đọc số dư ở công ty chứng khoán chứ không đọc nguồn giá đang hỏng.' : ''} Mỗi lần bị khóa nhầm, bạn mất phần còn lại của ngày hôm đó.</p>
    </>
  );
}

function MoPhong(p) {
  const { play, unlocked } = p;
  return (
    <>
      <div class="lead">
        <h2>Ngồi canh thuật toán chạy</h2>
        <p>Hãy bật thuật toán rồi theo dõi log. Lúc đầu nó chạy đúng: mua, giữ vài giây rồi bán, có lệnh lãi và có lệnh lỗ. Khi thấy nó bị lỗi thì bạn bấm dừng. Không ai báo trước cho bạn khi nào lỗi xuất hiện.</p>
      </div>
      <div class="board">
        <NgoiCanh {...p} />
        {play?.dung && <DatChot {...p} />}
      </div>
      <p class="fine">Lệnh và giá đều là mô phỏng.{play?.dung && <> Bài này giả định mỗi round trip mua ở giá <Term k="giacho">ask</Term> rồi bán ở giá bid thấp hơn 0,3 điểm, cộng thêm 0,4 điểm thuế và phí, tất cả nhân với 3 hợp đồng. Con số 0,4 đã làm tròn, bài 32 sẽ tính mức thật.</>}{play?.chay2 && ' Số ngày bị khóa nhầm được đếm trên 2.000 ngày bình thường, mỗi ngày khoảng 50 round trip và có 10 phút lệnh dồn dập.'}</p>
      {!unlocked && <p class="fine">{play?.dung ? 'Chạy một lần với giới hạn đã đặt để mở phần giải thích.' : 'Khi bạn dừng được thuật toán lúc nó bị lỗi, phần đặt giới hạn sẽ mở ra.'}</p>}
    </>
  );
}

export default function Bai03() {
  return (
    <LessonShell id={3}
      intro={
        <div class="prose">
          <p>Sáng nay desk của bạn chạy một phiên bản code mới. Vốn là 100 triệu đồng, mỗi lần thuật toán mua bán 3 <Term k="hopdongtuonglai">hợp đồng tương lai</Term>. Bạn ngồi trước màn hình theo dõi log, tay để sẵn trên nút dừng.</p>
          <p>Phiên bản mới có một lỗi. Bạn không biết lỗi đó trông ra sao, cũng không biết khi nào nó xuất hiện. Lúc bị lỗi, thuật toán vẫn gửi lệnh như không có chuyện gì, chỉ có tiền là vơi dần.</p>
        </div>
      }
      slip={{
        title: 'Từ lúc thuật toán bị lỗi, bạn mất bao lâu để nhận ra và dừng nó?',
        initial: 10,
        render: ({ value, onChange, disabled }) => <Slider id="phieu-giay" label="Thời gian phản ứng" min={1} max={120} step={1} fmt={giayChu} value={value} onInput={onChange} disabled={disabled} />,
        say: (g) => `dừng thuật toán sau ${g} giây`,
      }}
      sim={(p) => <MoPhong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>Bạn đoán {g} giây. Nếu dừng đúng lúc đó, thuật toán đã chạy {num(vongSau(g))} round trip và làm mất {trieu(matSau(g))} đồng. Mỗi round trip chỉ mất 0,7 điểm, cái đáng sợ là tốc độ lặp. Theo sách, một hệ thống <Term k="tansuatcao">HFT</Term> bị lỗi này có thể mất 99% một tài khoản lớn trong chưa đầy một phút (<Page n="10" />).</p>
          <p>Ngày 1/8/2012, <Term k="taolap">market maker</Term> Knight Capital mua cao bán thấp như vậy suốt 45 phút và mất 440 triệu đô la (<Page n="10" />), khoảng 163.000 đô la mỗi giây. Sách cho rằng lỗi do một thuật toán mới. Hồ sơ của cơ quan quản lý Mỹ ghi khác: code mới chỉ được chép lên 7 trong 8 máy chủ, máy còn lại chạy code cũ (<a href="#/dinh-chinh">Đính chính</a>).</p>
          <p>Sách còn nêu hai rủi ro lớn khác (<Page n="11" />). Dữ liệu trễ khiến thuật toán đặt lệnh theo giá cũ, nên tác giả so chéo ít nhất 3 nguồn. Còn khi <Term k="thanhkhoan">thanh khoản</Term> thấp, <Term k="lenhthitruong">market order</Term> lớn sẽ khớp ở giá rất xấu.</p>
          <p>Lỗi nhỏ thì ngày nào cũng có, sửa dần là được. Riêng lỗi ở khâu đặt lệnh thì phải có giới hạn để hệ thống tự khóa.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <GhiBan k="chotVong"><p>Từ hôm nay desk của bạn có hai giới hạn tự khóa. Trong mô phỏng của bài này, mức 5 lệnh khóa nhầm khoảng {num(khoaNham({ vong: 5 }))} ngày mỗi năm, còn mức 20 lệnh không khóa nhầm ngày nào.</p></GhiBan>
          <GhiBan k="chotLo"><p>Cũng trong mô phỏng đó, mức 2% khóa nhầm khoảng {num(khoaNham({ lo: 0.02 }))} ngày mỗi năm, mức 3% khoảng {num(khoaNham({ lo: 0.03 }))} ngày và mức 5% khoảng {num(khoaNham({ lo: 0.05 }))} ngày.</p></GhiBan>
          <HienNay k="knight-capital" />
          <HienNay k="flash-crash-2010" />
        </>
      }
    />
  );
}
