import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { Bars, NhatKy } from '../../ui/hinh.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { useBan } from '../../ban/ban.jsx';
import { chayBan, GIA_THUYET, HAT } from '../../sim/ban.js';
import { money, num, signed } from '../../core/format.js';
import { BANG, BANG_DUNG, bangSau, cham, demNhieuBang, gio, haiKetQua, LOI, LUAT_MAY, LUOT, matPhut7, mayLoc, mayTo, NGUON_HAI, noiHai, SAN, SO_BANG, THAM_CHIEU, TRAN } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b27.css';

const DOAN = { giu: 'gần như còn nguyên', nua: 'còn khoảng một nửa', khong: 'về số 0', lo: 'thành lỗ' };
const gia = (x) => num(x, 1);
const Diem = ({ v }) => <span class={Math.abs(v) < 0.05 ? '' : v > 0 ? 'up' : 'down'}>{signed(v, 1)}</span>;
const traLoi = (d) => ({ khop: 'đúng', 'mot-dong': 'chỉ có 1 dòng', gio: 'là 09:07', gia: gia(NGUON_HAI[d.that][0]) })[noiHai(d.id)];
const THO = haiKetQua(BANG), DUNG = haiKetQua(BANG_DUNG);

function DonBang({ guess, play, keep, unlock, unlocked, read }) {
  const { xu = {}, them = [], hoi = [], may = 'tat', chot = false, lan = 0 } = play ?? {};
  const [chon, setChon] = useState([]);
  const [phut, setPhut] = useState(0);
  const { desk, dat } = useBan();
  const ket = useRef(null), dauBang = useRef(null);
  const con = LUOT - hoi.length - them.length;
  const bang = useMemo(() => bangSau(xu, them), [xu, them]);
  const to = may === 'tat' ? [] : mayTo(may);
  const viec = Object.keys(xu).length + them.length;

  const chuaHoi = chon.filter((id) => !hoi.includes(id));
  const coPhut = (p) => bang.some((d) => d.phut === p);
  const suaDuoc = chon.filter((id) => hoi.includes(id) && ['gia', 'gio'].includes(noiHai(id)) && xu[id] !== 'sua' && !(noiHai(id) === 'gio' && them.includes(7)));
  const bam = (id) => id < 100 && !chot && setChon((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const xong = (moi) => { keep({ xu: moi }); setChon([]); };
  const xoaHet = chon.length > 0 && chon.every((id) => xu[id] === 'xoa');
  const xoa = () => { const m = { ...xu }; chon.forEach((id) => { if (xoaHet) delete m[id]; else m[id] = 'xoa'; }); xong(m); };
  const sua = () => { const m = { ...xu }; suaDuoc.forEach((id) => { m[id] = 'sua'; }); xong(m); };
  const nop = () => {
    const n = cham(xu, them).n;
    keep({ chot: true, lan: lan + 1 });
    if (!(desk.toi >= 4)) dat('loi', n); // desk đã chạy rồi thì hỏi trước, vì ghi đè là phải chạy lại từ đầu
    setChon([]); unlock();
    setTimeout(() => ket.current?.focus({ preventScroll: true }), 0);
  };
  const lai = () => { keep({ xu: {}, them: [], hoi: [], may: 'tat', chot: false }); setChon([]); setTimeout(() => dauBang.current?.scrollIntoView({ block: 'start' }), 0); };

  // Dòng đã xóa vẫn hiện mờ để người học đổi ý được.
  const dongHien = [...bang, ...BANG.filter((d) => xu[d.id] === 'xoa')].sort((a, b) => a.phut - b.phut || a.id - b.id);
  const viecCua = (d) => (d.moi ? 'mới thêm' : xu[d.id] === 'xoa' ? 'đã xóa' : d.sua ? 'đã sửa' : to.includes(d.id) ? 'đáng ngờ' : '');
  const cot = ['Giờ', 'Giá', 'Khối lượng', 'Nguồn thứ hai', 'Trạng thái'];
  const dong = dongHien.map((d) => ({
    id: d.id, tone: xu[d.id] === 'xoa' ? 'mo' : to.includes(d.id) && !d.sua ? 'b27-ngo' : undefined,
    o: [gio(d.phut), gia(d.gia), num(d.kl), d.moi ? 'mới lấy về' : hoi.includes(d.id) ? (d.sua ? 'đúng' : traLoi(BANG[d.id])) : '', viecCua(d)],
  }));

  return (
    <>
      <div class="lead" ref={dauBang}>
        <h2>Tìm chỗ sai trong {BANG.length} dòng</h2>
        <p>Hãy chạm vào những dòng bạn thấy đáng ngờ, chọn nhiều dòng cùng lúc cũng được. Bạn có {LUOT} lượt đối chiếu với một nguồn dữ liệu thứ hai, mỗi lượt xem được một phút. Nguồn này lấy thẳng từ sàn giao dịch, nên khi hai bên lệch nhau thì bạn cứ tin nó. Xóa dòng thì không tốn lượt.</p>
        <p>Có dòng trông lạ mà vẫn đúng, cũng có dòng sai mà trông rất bình thường.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Hợp đồng tương lai VN30, từ 9:00 tới 9:15</h3><span>Giá mô phỏng, tham chiếu {num(THAM_CHIEU)}, trần {num(TRAN)}, sàn {num(SAN)}</span></div>
        <div class="b27-khung">
          <div class="b27-bang"><NhatKy label="Bảng giá bạn nhận được, bấm vào từng dòng để chọn" cot={cot} dong={dong} onPick={chot ? undefined : bam} picked={chon} /></div>
          <figure class="b27-hinh">
            <figcaption>Giá theo thứ tự dòng, tính cả những chỗ bạn đã sửa. Hai vạch vàng là <Term k="tranSan">giá trần và giá sàn</Term>.</figcaption>
            <LineChart height={190} label={`Giá của ${bang.length} dòng trong bảng hiện tại`} series={[{ id: 'g', name: 'giá', tone: 'white', points: bang.map((d, i) => [i + 1, d.gia]) }]}
              tipX={(v) => <em>Dòng {num(v)}, lúc {gio(bang[v - 1].phut)}</em>}
              x={{ min: 1, max: Math.max(2, bang.length), ticks: [1, 5, 10, 15].filter((t) => t <= bang.length), fmt: (v) => num(v), label: 'Dòng thứ' }}
              y={{ min: 1105, max: 1300, ticks: [1120, 1160, 1200, 1240, 1280], fmt: (v) => num(v), tip: gia }} refs={[TRAN, SAN]} />
          </figure>
          {!chot && (
            <>
              <div class="b27-viec">
                <p aria-live="polite">{chon.length ? <>Đang chọn <b>{chon.length} dòng</b>{chon.length < 4 && `: ${chon.map((id) => gio(BANG[id].phut)).join(', ')}`}. Bạn còn <b>{con} lượt</b> đối chiếu.</> : <>Chạm vào một dòng để chọn. Bạn còn <b>{con} lượt</b> đối chiếu.</>}</p>
                <div class="b27-nut" role="group" aria-label="Xử lý các dòng đang chọn">
                  <button type="button" class="btn led" disabled={!chuaHoi.length || chuaHoi.length > con} onClick={() => keep({ hoi: [...hoi, ...chuaHoi] })}>Đối chiếu</button>
                  <button type="button" class="btn led" disabled={!suaDuoc.length} onClick={sua}>Sửa theo nguồn thứ hai</button>
                  <button type="button" class="btn led" disabled={!chon.length} onClick={xoa}>{xoaHet ? 'Khôi phục' : 'Xóa dòng'}</button>
                </div>
              </div>
              <div class="b27-xin">
                <Slider label="Lấy thêm một phút còn thiếu" value={phut} onInput={setPhut} min={0} max={15} fmt={gio} />
                <button type="button" class="btn led" disabled={coPhut(phut) || con < 1} onClick={() => keep({ them: [...them, phut] })}>{coPhut(phut) ? `${gio(phut)} đã có trong bảng` : con < 1 ? 'Đã hết lượt đối chiếu' : `Lấy dòng ${gio(phut)}, tốn 1 lượt`}</button>
              </div>
              <div class="b27-may">
                <Segments label="Dùng luật tự động để đánh dấu outlier" value={may} onChange={(v) => { keep({ may: v }); }} options={[{ v: 'tat', ten: 'Không dùng' }, ...Object.entries(LUAT_MAY).map(([v, l]) => ({ v, ten: l.ten }))]} />
                {may !== 'tat' && <p class="hint">{LUAT_MAY[may].y} Luật này đánh dấu {to.length}/{BANG.length} dòng. Dòng nào sai thật thì bạn phải tự quyết định.</p>}
              </div>
            </>
          )}
        </div>
        {!chot && (
          <div class="controls">
            <button type="button" class="btn led solid" disabled={viec < 3} onClick={nop}>Chốt bảng này và chạy thuật toán</button>
            <p class="hint">{viec < 3 ? `${viec ? `Bạn mới xử lý ${viec} chỗ` : 'Bạn chưa xử lý chỗ nào'}, phải xử lý ít nhất ba chỗ thì mới chốt được.` : 'Khi nào thấy đã hết lỗi thì bạn chốt.'}</p>
          </div>
        )}
        {chot && <KetQua guess={guess} xu={xu} them={them} ket={ket} read={read} lai={lai} loi={desk.loi} dat={dat} />}
      </div>
      {!unlocked && <p class="fine">Khi bạn chốt bảng, phần giải thích sẽ mở ra.</p>}
    </>
  );
}

function KetQua({ guess, xu, them, ket, read, lai, loi, dat }) {
  const c = cham(xu, them), ban = haiKetQua(bangSau(xu, them));
  const nhieu = useMemo(() => demNhieuBang(SO_BANG), []);
  const hang = (id, ten, k, tone) => ({ id, tone, o: [ten, num(k.dong), <Diem v={k.hoiQuy} />, <Diem v={k.quanTinh} />] });
  const mat = c.oan.filter((id) => id === 10 || id === 11).length;
  return (
    <div class="b27-kq verdict" ref={ket} tabIndex={-1}>
      <h3>Hai thuật toán chạy trên năm phiên bản của cùng một bảng</h3>
      <NhatKy label="Lãi lỗ của hai thuật toán trên từng phiên bản" cot={['Bảng dùng để chạy', 'Số dòng', 'Mean reversion', 'Momentum']} dong={[
        hang('tho', 'Bảng gốc, chưa sửa gì', THO), hang('sd', 'Tự động xóa dòng lệch quá 3 độ lệch chuẩn', haiKetQua(mayLoc('sd'))),
        hang('tv', 'Tự động xóa dòng cách trung vị quá 10 điểm', haiKetQua(mayLoc('tv'))), hang('ban', <b>Bảng bạn vừa chốt</b>, ban), hang('dung', 'Bảng đúng, lấy hết từ nguồn thứ hai', DUNG)]} />
      <p class="hint">Mean reversion mua khi giá thấp hơn trung bình ba dòng trước quá 6 điểm, bán khi giá cao hơn quá 6 điểm, rồi đóng vị thế ở dòng kế tiếp. Momentum làm ngược lại. Kết quả tính bằng điểm, đã trừ 1 điểm phí cho mỗi <Term k="vonggiaodich">round trip</Term>.</p>
      <p><b>Bạn đoán khoản lãi 62 điểm {DOAN[guess]}.</b> Trên bảng đúng, mean reversion lỗ {num(-DUNG.hoiQuy, 1)} điểm, còn momentum làm ngược lại thì lãi {num(DUNG.quanTinh, 1)}. {ban.hoiQuy > 20 ? `Trên bảng bạn chốt, mean reversion vẫn lãi ${num(ban.hoiQuy, 1)} điểm, vì chỉ cần sót một giá sai là khoản lãi ảo vẫn còn.` : mat ? 'Bảng bạn chốt đã mất luôn cú giảm thật, tức là mất đúng đoạn đáng xem nhất.' : 'Trên bảng bạn chốt, khoản lãi đó cũng biến mất.'}</p>
      <h3>Bạn xử lý được {6 - c.sot.length}/6 lỗi{c.oan.length > 0 && ` nhưng xóa nhầm ${c.oan.length} dòng đúng`}</h3>
      <ul class="b27-loi">
        {LOI.map((l) => <li key={l.id}><span class="q-mark" aria-hidden="true">{c.sot.includes(l.id) ? '✕' : '✓'}</span><span><b>{l.ten}{c.sot.includes(l.id) && (l.id === 'gio' && matPhut7(xu, them) ? ' (mất phút 09:07)' : ' (bạn bỏ sót)')}</b><small>{l.y}{l.id === 'gio' && matPhut7(xu, them) && ' Bạn đã xóa dòng này, nên bảng giờ thiếu phút 09:07 dù giá của nó đúng. Phải sửa giờ, hoặc lấy lại phút 09:07 từ nguồn thứ hai.'}</small></span></li>)}
        <li><span class="q-mark" aria-hidden="true">{mat ? '✕' : '✓'}</span><span><b>Cú giảm 14 điểm lúc 09:10 là thật{mat ? ', nhưng bạn đã xóa' : ''}</b><small>Khối lượng ở phút này gấp sáu lần phút trước, và nguồn thứ hai cũng ghi y như vậy. Lúc đó thị trường bán tháo thật.</small></span></li>
      </ul>
      <figure>
        <figcaption>Thử lại với {num(SO_BANG)} bảng ngẫu nhiên khác, bảng nào cũng có đủ sáu loại lỗi. Dưới đây là số bảng mà mean reversion cho kết quả tốt hơn momentum.</figcaption>
        <Bars label="Số bảng mà mean reversion hơn momentum" max={SO_BANG} fmt={(v) => num(v)} rows={[{ id: 'b', ten: 'Khi còn lỗi', v: nhieu.banHoiQuyHon }, { id: 's', ten: 'Sau khi làm sạch', v: nhieu.sachHoiQuyHon }]} />
      </figure>
      <p>Khi dữ liệu đã sạch, hai thuật toán hơn kém nhau chẳng khác gì tung đồng xu. Khi còn lỗi, mean reversion gần như lúc nào cũng trông tốt hơn, nên chuyện vừa rồi không phải do web cố tình chọn bảng này.</p>
      <p class="hint">Mười lăm phút thì chưa đủ để đánh giá thuật toán nào. Ở đây bạn chỉ xem dữ liệu lỗi làm kết quả lệch đi bao nhiêu.</p>
      {loi === c.n && <p>Desk của bạn đang ghi là <b>{loi ? `còn sót ${loi} lỗi` : 'không còn lỗi nào'}</b>. Xóa nhầm một dòng đúng cũng tính là một lỗi.</p>}
      {loi !== c.n && (
        <div>
          <p>Desk của bạn đang ghi là {loi ? `còn sót ${loi} lỗi` : 'không còn lỗi nào'}, còn lần này {c.n ? `bạn để sót ${c.n} lỗi` : 'bảng đã sạch hết lỗi'}. Nếu ghi kết quả mới, thuật toán của bạn sẽ phải chạy lại từ bước 4.</p>
          <button type="button" class="btn led" onClick={() => dat('loi', c.n)}>Ghi kết quả này vào desk</button>
        </div>
      )}
      <div class="actions">
        <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>
        <button type="button" class="btn led" onClick={lai}>Làm lại bảng này từ đầu</button>
      </div>
    </div>
  );
}

// Lỗi còn sót làm bước 4 của desk nói sai bao nhiêu. Chưa chọn giả thuyết thì cho xem cả ba.
function LoiVaoBan() {
  const { desk } = useBan();
  const n = desk.loi ?? 0, xem = n || 3;
  const ds = desk.giaThuyet ? [desk.giaThuyet] : Object.keys(GIA_THUYET);
  const kq = useMemo(() => ds.map((gt) => {
    const lai = (loi) => chayBan(HAT[gt], { giaThuyet: gt, loi }, 4).buoc[4].nam;
    return { gt, sach: lai(0), ban: lai(xem) };
  }), [desk.giaThuyet, xem]);
  const pc = (x) => `${num(x * 100, 1)}%`;
  return (
    <>
      <p>Kết quả vừa rồi ảnh hưởng tới thuật toán của bạn. Desk đang ghi là {n ? `còn sót ${n} lỗi` : 'không còn lỗi nào'}. Ở bước 4, mỗi lỗi còn sót sẽ thành một giá đóng cửa bị gõ lệch 5% tới 8%, nằm đâu đó trong dữ liệu quá khứ. {n ? 'Vì vậy' : 'Giả sử bạn để sót 3 lỗi thì'} lãi mỗi năm khi chạy backtest sẽ thay đổi như sau:</p>
      <ul>
        {kq.map((k) => <li key={k.gt}><b>{GIA_THUYET[k.gt].ten}</b>: từ {pc(k.sach)} thành {pc(k.ban)}, {k.ban > k.sach ? 'đẹp hơn thực tế' : 'xấu hơn thực tế'}.</li>)}
      </ul>
      {n > 0 && <p class="fine">Nếu muốn desk sạch lỗi, bạn kéo lên và bấm “Làm lại bảng này từ đầu”.</p>}
    </>
  );
}

const MO_DAU = {
  giu: 'Bạn đoán khoản lãi vẫn còn nguyên, nhưng làm sạch xong thì nó thành lỗ 10,1 điểm.',
  nua: 'Bạn đoán khoản lãi còn một nửa, nhưng làm sạch xong thì nó thành lỗ 10,1 điểm.',
  khong: 'Bạn đoán về 0. Chỉ khi xóa luôn cú giảm thật mới ra 0, còn làm sạch đúng thì lỗ 10,1 điểm.',
  lo: 'Bạn đoán đúng, làm sạch xong thì khoản lãi 62 điểm thành lỗ 10,1 điểm.',
};

export default function Bai27() {
  return (
    <LessonShell id={27}
      intro={
        <div class="prose">
          <p>Bạn vừa nhận 16 dòng giá <Term k="hopdongtuonglai">hợp đồng tương lai</Term> VN30, mỗi phút một dòng. Chạy thuật toán <Term k="hoiquy">mean reversion</Term> trên bảng này thì lãi tới 62 <Term k="diem">điểm</Term>, tức là {money(6.2e6)} cho mỗi hợp đồng, chỉ trong 15 phút.</p>
          <p>Đồng nghiệp giục bạn cho chạy luôn bằng tiền thật. Nhưng khi lướt qua bảng, bạn thấy có vài dòng hơi lạ.</p>
        </div>
      }
      slip={{
        title: 'Làm sạch bảng xong, khoản lãi 62 điểm sẽ ra sao?',
        options: [
          { id: 'giu', text: 'Vẫn cỡ đó, vài dòng sai không đủ làm đổi kết luận' },
          { id: 'nua', text: 'Vẫn lãi, nhưng chỉ còn khoảng một nửa' },
          { id: 'khong', text: 'Về số 0, vì không còn lệnh nào để vào' },
          { id: 'lo', text: 'Thành lỗ, vì lãi có được là nhờ mấy dòng sai' },
        ],
        say: (g) => DOAN[g],
      }}
      sim={(p) => <DonBang {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p>Giá gõ sai vọt đi rồi phút sau lại về chỗ cũ. Mean reversion đặt cược đúng vào kiểu đi rồi về như vậy, nên mỗi giá sai thành một lệnh lãi, khớp ở mức giá chưa từng có. Dữ liệu sai thì đánh giá thuật toán cũng sai (<Page n="92" />).</p>
          <p>Trước hết, đưa mọi nguồn về cùng chuẩn, nhất là giờ (<Page n="93" />). Sau đó đối chiếu để tìm dữ liệu thiếu, trùng, outlier và không hợp lệ. Giá phái sinh từng bị <Term k="dongbang">đóng băng</Term> vì hệ thống quá tải, và một điểm sai thường kéo theo cả đoạn (<Page n="94" />).</p>
          <p>Khi các nguồn lệch nhau, hãy tin <Term k="nguoncoso">nguồn dữ liệu cơ sở</Term> (với phái sinh là HNX). Nguồn sai quá nhiều thì tạm bỏ qua (<Page n="93" />).</p>
          <p>Luật 3 độ lệch chuẩn bỏ sót giá 1.130,4, vì hai giá sai kéo <Term k="dolechchuan">độ lệch chuẩn</Term> lên 30 điểm. Luật <Term k="trungvi">trung vị</Term> chặt hơn thì xóa luôn cú giảm thật. Luật tự động chỉ nên dùng để đánh dấu, đối chiếu xong mới sửa.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <LoiVaoBan />
          <HienNay k="bien-do-phai-sinh" />
          <HienNay k="bien-do-hnx" />
        </>
      }
    />
  );
}
