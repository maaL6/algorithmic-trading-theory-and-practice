import { useMemo, useRef, useState } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments } from '../../ui/dieu-khien.jsx';
import { HeatMap, NhatKy } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { TY_LE } from '../../sim/ban.js';
import { num, pct } from '../../core/format.js';
import { useTron } from '../../core/nhip.js';
import { A, COT, HANG, LAI, LUOT, MO_IT_NHAT, N, O_DINH, O_SACH, O_VUNG, SUT, THUOC, TONG, bang, diem, dongHang, hang, ke4, leoDoi, nhich, oCua, so, thaLeo, totNhat, uuTien } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b34.css';

const p2 = (x) => `${num(x, 2)}%`;
const sut2 = (x) => `−${p2(x)}`; // max drawdown lúc nào cũng hiện với dấu trừ
const tienSut = (k) => Math.round((500 * sutO(k)) / 100);
const FMT = { lai: p2, tyle: (x) => num(x, 2), sut: (x) => sut2(-x) };
const alpha = (j) => num(A[j], A[j] ? 1 : 0);
const tenO = (k) => { const [i, j] = oCua(k); return `N\u00a0=\u00a0${N[i]}, α\u00a0=\u00a0${alpha(j)}%`; };
const laiO = (k) => LAI[oCua(k)[0]][oCua(k)[1]];
const sutO = (k) => SUT[oCua(k)[0]][oCua(k)[1]];

function DoTham({ guess, play, keep, unlock, unlocked, read }) {
  const p = { mo: [], duong: [], o: null, doi: 0, thuoc: guess === 'chua' ? 'lai' : guess, ...play };
  const xongRef = useRef(null), chonRef = useRef(null);
  const daChot = p.chot !== undefined, t = p.thuoc, con = LUOT - p.mo.length;
  const [lan, setLan] = useState(0), soMo = Math.round(useTron(p.mo.length, lan, 900)); // quét cả hàng hay hill climbing thì các ô mở lần lượt
  const hien = soMo < p.mo.length ? p.mo.slice(0, soMo) : p.mo;
  const cells = useMemo(() => { const b = bang(t); return daChot ? b : b.map((r, i) => r.map((v, j) => (hien.includes(so(i, j)) ? v : null))); }, [t, daChot, p.mo, soMo]);
  const [lo, hi] = useMemo(() => { const f = bang(t).flat(); return [Math.min(...f), Math.max(...f)]; }, [t]);
  const luu = (x) => keep({ ...p, ...x });
  const moThem = (ds, o) => { if (ds.length > 1) setLan(lan + 1); luu({ mo: [...new Set([...p.mo, ...ds])], o, duong: [] }); };
  const bam = (i, j) => {
    const k = so(i, j);
    if (daChot || p.mo.includes(k)) return luu({ o: k });
    if (con > 0) moThem([k], k);
  };
  const doiThuoc = (v) => luu({ thuoc: v, doi: p.doi + (daChot || v === t ? 0 : 1) });
  const leo = () => { setLan(lan + 1); const r = leoDoi(t, p.o, p.mo, LUOT); luu({ mo: r.mo, duong: r.duong, o: r.duong.at(-1) }); };
  const [oi, oj] = p.o === null ? [null, null] : oCua(p.o);
  const chuaMo = (ds) => ds.filter((k) => !p.mo.includes(k));
  const dong = oi === null ? [] : A.map((_, j) => so(oi, j)), cot = oi === null ? [] : N.map((_, i) => so(i, oj));
  const thieuDong = chuaMo(dong).length, thieuCot = chuaMo(cot).length;
  const nhatDaMo = p.mo.length ? totNhat(t, p.mo) : null;
  const chot = () => { luu({ chot: p.o, tc: t }); setTimeout(() => xongRef.current?.focus({ preventScroll: true }), 0); };
  const dem = (v) => { luu({ dem: v }); unlock(); setTimeout(() => chonRef.current?.focus({ preventScroll: true }), 0); };

  const r0 = con === 0 && p.duong.length > 0 && ke4(p.duong.at(-1)).some((k) => !p.mo.includes(k));
  const marks = {};
  p.duong.filter((k) => hien.includes(k)).forEach((k) => { marks[oCua(k).join('-')] = 'b34-duong'; });
  if (daChot) { dongHang(t).forEach((k) => { marks[oCua(k).join('-')] = 'b34-dau'; }); marks[oCua(O_SACH).join('-')] = 'b34-sach'; marks[oCua(p.chot).join('-')] = 'b34-ban'; }

  return (
    <>
      <div class="lead">
        <h2>31 lần chạy backtest</h2>
        <p>Mỗi ô là một cặp N và α. Chạm vào một ô còn che để chạy backtest cặp đó, mỗi lần mất một lượt. Bạn có thể mở từng ô, quét cả hàng, quét cả cột, hoặc dùng <Term k="leodoi">hill climbing</Term>. Khi đã ưng một ô thì bạn chốt ô đó.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>{daChot ? 'Toàn bộ bảng' : 'Bảng 25 giá trị N × 7 giá trị α'}</h3><span>Số liệu ở Bảng 01 và 02 của sách, tr. 124–125</span></div>
        {(daChot || guess === 'chua') && <Segments label={daChot ? 'Xem bảng theo cách chấm nào?' : 'Chấm điểm bằng gì? Đổi lúc nào cũng được'} value={t} options={Object.entries(THUOC).map(([v, x]) => ({ v, ten: x.ten }))} onChange={doiThuoc} />}
        <div class="b34-san">
          <div class="b34-lenh">
            <p class="b34-o" aria-live="polite"><span>{p.o === null ? <>Chưa chọn ô nào.<br />Chạm vào một ô bất kỳ để bắt đầu.</> : <><b>{tenO(p.o)}</b><br />Lãi <b>{p2(laiO(p.o))}</b>, max drawdown <b>{sut2(sutO(p.o))}</b>{t === 'tyle' && <>, tỷ số <b>{num(diem(t, p.o), 2)}</b></>}</>}</span>{!daChot && <b>Còn {con} lượt</b>}</p>
            {!daChot && p.duong.length > 0 && <p class="hint">{p.duong.length > 1 ? `Hill climbing đi được ${p.duong.length - 1} bước theo các chấm tròn rồi dừng` : 'Hill climbing không đi được bước nào'}{r0 ? ', vì đã hết lượt.' : ', vì không ô kề nào có điểm cao hơn.'}</p>}
            {!daChot && <div class="b34-nut">
              {p.o !== null && <>
                <button type="button" class="btn led" disabled={!thieuDong || thieuDong > con} onClick={() => moThem(dong, totNhat(t, dong))}>{thieuDong ? `Quét hàng này (${thieuDong} lượt)` : 'Hàng này đã quét hết'}</button>
                <button type="button" class="btn led" disabled={!thieuCot || thieuCot > con} onClick={() => moThem(cot, totNhat(t, cot))}>{thieuCot ? `Quét cột này (${thieuCot} lượt)` : 'Cột này đã quét hết'}</button>
                <button type="button" class="btn led" disabled={con === 0} onClick={leo}>Hill climbing từ ô này</button>
                <button type="button" class="btn led" disabled={nhatDaMo === p.o} onClick={() => luu({ o: nhatDaMo, duong: [] })}>{nhatDaMo === p.o ? 'Đang ở ô điểm cao nhất' : 'Tới ô điểm cao nhất'}</button>
              </>}
              <button type="button" class="btn led solid b34-chot" disabled={p.o === null || p.mo.length < MO_IT_NHAT} onClick={chot}>{p.o === null || p.mo.length < MO_IT_NHAT ? `Chốt ô này (cần mở ít nhất ${MO_IT_NHAT} ô, đã mở ${p.mo.length})` : `Chốt ${tenO(p.o)}`}</button>
            </div>}
            {daChot && <p class="hint">B là ô bạn chốt, S là ô sách chọn, 1 là ô đứng đầu theo cách chấm đang xem.</p>}
          </div>
          <div class="b34-map">
            <HeatMap cells={cells} rowNames={N.map(String)} colNames={A.map((_, j) => alpha(j))} rowTitle="N" colTitle="α (%)" fmt={FMT[t]} lo={lo} hi={hi}
              picked={p.o === null || !(daChot || hien.includes(p.o)) ? null : oCua(p.o)} onPick={bam} marks={marks} label={`Bảng ${HANG} giá trị N nhân ${COT} giá trị α, càng sáng thì điểm càng cao`} />
          </div>
        </div>
        {daChot && <KetQua p={p} guess={guess} xongRef={xongRef} />}
        {daChot && <Nhich p={p} dem={dem} chonRef={chonRef} />}
        {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
      </div>
      <p class="fine">Sách không ghi hai bảng này chạy trên bao nhiêu năm, cũng không ghi đã trừ phí hay chưa. Bạn chỉ nên dùng chúng để so các ô với nhau, đừng hiểu là lãi một năm. Giới hạn {LUOT} lượt là luật riêng của bài này.</p>
      {!unlocked && <p class="fine">Phần giải thích sẽ mở sau khi bạn chốt một ô rồi chọn ô để đem đi chạy.</p>}
    </>
  );
}

const CHAM_BANG = { lai: 'lãi', tyle: 'lãi chia max drawdown', sut: 'max drawdown' };
function KetQua({ p, guess, xongRef }) {
  const tc = p.tc, h = hang(tc, p.chot), dau = dongHang(tc), uu = uuTien(tc), l = useMemo(() => leoDoi(tc, so(N.indexOf(21), A.indexOf(0.3))), [tc]), tha = useMemo(() => thaLeo(tc), [tc]);
  const oL = l.duong.at(-1), rankMo = Object.keys(THUOC).filter((x) => totNhat(x, p.mo) === p.chot);
  const sutBang = dongHang('sut').map(laiO);
  return (
    <div class="verdict" tabIndex={-1} ref={xongRef}>
      <p><b>{h === 1 ? 'Bạn chốt đúng ô đứng đầu bảng.' : `Ô bạn chốt đứng thứ ${h} trên ${TONG} ô.`}</b> {guess === 'chua'
        ? <>Bạn không định trước cách chấm{p.doi ? `, và đã đổi ${num(p.doi)} lần trong lúc xem số` : ''}. Trong {p.mo.length} ô đã mở, ô bạn chốt {rankMo.length ? `đứng đầu nếu chấm bằng ${rankMo.map((x) => CHAM_BANG[x]).join(' hoặc bằng ')}` : 'không đứng đầu theo cách chấm nào cả'}.</>
        : <>Bạn đã định trước là chấm bằng {CHAM_BANG[tc]}.</>}</p>
      <div class="stats">
        <Stat label="Lãi của ô bạn chốt" value={p2(laiO(p.chot))} />
        <Stat label="Max drawdown" value={sut2(sutO(p.chot))} note={`trên 500 triệu là ${num(tienSut(p.chot))} triệu`} />
        <Stat label="Hạng theo cách chấm của bạn" value={`${h}/${TONG}`} />
        <Stat label="Đã chạy backtest" value={`${p.mo.length} cặp`} note={`chạy hết là ${TONG} cặp`} />
      </div>
      <h3 class="lead-in" style={{ marginTop: '22px' }}>Đổi cách chấm thì ô đứng đầu cũng đổi</h3>
      <NhatKy label="Ba cách chấm và ô đứng đầu của từng cách" cot={['Chấm bằng', 'Ô đứng đầu', 'Lãi', 'Max drawdown']} dong={[
        { id: 'lai', o: ['Lãi', tenO(O_DINH), p2(laiO(O_DINH)), sut2(sutO(O_DINH))] },
        { id: 'tyle', o: ['Lãi chia max drawdown', tenO(totNhat('tyle')), p2(laiO(totNhat('tyle'))), sut2(sutO(totNhat('tyle')))] },
        { id: 'sut', o: ['Max drawdown', `${dongHang('sut').length} ô bằng điểm nhau`, `${p2(Math.min(...sutBang))} tới ${p2(Math.max(...sutBang))}`, sut2(sutO(dongHang('sut')[0]))] },
      ]} />
      <h3 class="lead-in" style={{ marginTop: '22px' }}>Cùng chấm bằng {CHAM_BANG[tc]}, bốn cách tìm</h3>
      <NhatKy label="Bốn cách tìm trên cùng một bảng" cot={['Cách tìm', 'Số lần chạy', 'Dừng ở', 'Hạng']} dong={[
        { id: 'luoi', o: ['Grid search, thử hết các cặp', TONG, dau.length > 1 ? `${dau.length} ô bằng điểm nhau` : tenO(dau[0]), 1] },
        { id: 'uu', o: ['Giữ α = 1% để quét N, rồi quét α', uu.mo.length, tenO(uu.o), hang(tc, uu.o)] },
        { id: 'leo', o: [`Hill climbing từ N = 21, α = ${alpha(A.indexOf(0.3))}%`, l.mo.length, tenO(oL), hang(tc, oL)] },
        { id: 'ban', o: ['Bạn', p.mo.length, tenO(p.chot), h] },
      ]} />
      <p class="hint">Dòng thứ hai là priority parameter search. Sách cũng chạy 31 lần theo cách này nhưng lại dừng ở N = 15, α = 0,3% (tr. 126). Có thể kết quả khác nhau vì sách chấm theo cách khác, mà sách thì không ghi đã chấm bằng gì.</p>
      <p class="hint">Nếu cho hill climbing xuất phát từ lần lượt cả {TONG} ô thì nó dừng ở {tha.dinh} đỉnh khác nhau, và chỉ {tha.toi} lần tới được {dau.length > 1 ? 'một trong các ô' : 'ô'} đứng đầu.</p>
    </div>
  );
}

const UNG_VIEN = [
  { id: 'dinh', k: O_DINH, ten: 'Ô lãi cao nhất' }, { id: 'sach', k: O_SACH, ten: 'Ô sách chọn' }, { id: 'vung', k: O_VUNG, ten: 'Giữa vùng lãi cao' },
];
const T0 = 40, T1 = 140, vt = (x) => `${Math.max(0, Math.min(100, ((x - T0) / (T1 - T0)) * 100))}%`;
function Nhich({ p, dem, chonRef }) {
  const ds = UNG_VIEN.some((u) => u.k === p.chot) ? UNG_VIEN : [...UNG_VIEN, { id: 'minh', k: p.chot, ten: 'Ô bạn chốt' }];
  const c = ds.find((u) => u.id === p.dem) ?? null, n = c && nhich(c.k), mat = c && 1 - n.thap / laiO(c.k);
  return (
    <div class="verdict">
      <h3>Lệch một bậc thì còn lãi bao nhiêu?</h3>
      <p>Khi thị trường thay đổi, cặp tham số tốt nhất cũng xê dịch theo. Thanh xám trải từ ô kề thấp nhất tới ô kề cao nhất, tức là khi N, α hoặc cả hai lệch đi một bậc. Vạch trắng là lãi của chính ô đó. Bạn chọn ô nào để đem đi chạy?</p>
      <div class="b34-thang" aria-hidden="true"><span><i>{T0}%</i><i>{(T0 + T1) / 2}%</i><i>{T1}%</i></span></div>
      <ul class="b34-dai">
        {ds.map((u) => {
          const x = nhich(u.k);
          return (
            <li key={u.id} class={p.dem === u.id ? 'b34-chon' : ''}>
              <span><b>{u.ten}{u.id !== 'minh' && u.k === p.chot ? ', cũng là ô bạn chốt' : ''}</b><small>{tenO(u.k)}</small><small>Lãi {p2(laiO(u.k))}, max drawdown {sut2(sutO(u.k))}</small></span>
              <span class="b34-truc" role="img" aria-label={`Lãi ${p2(laiO(u.k))}, các ô kề từ ${p2(x.thap)} tới ${p2(x.cao)}`}><i style={{ left: vt(x.thap), width: `calc(${vt(x.cao)} - ${vt(x.thap)})` }} /><b style={{ left: vt(laiO(u.k)) }} /></span>
              <button type="button" class={p.dem === u.id ? 'btn led solid' : 'btn led'} aria-pressed={p.dem === u.id} onClick={() => dem(u.id)}>{p.dem === u.id ? 'Đang chọn' : 'Chọn ô này'}</button>
            </li>
          );
        })}
      </ul>
      {c && <div tabIndex={-1} ref={chonRef} style={{ outline: 'none', marginTop: '14px' }}>
        <p>Bạn chọn <b>{tenO(c.k)}</b>. Nếu lệch một bậc về phía xấu nhất, lãi từ {p2(laiO(c.k))} chỉ còn <b>{p2(n.thap)}</b>, tức là mất {pct(mat)}. {LOI[c.id]()}</p>
        <p class="hint">Đây vẫn là dữ liệu in-sample, tức là phần giá đã dùng để tối ưu. Hai bảng của sách không cho biết khi chạy thật thì ô nào tốt hơn.</p>
      </div>}
      <TableView title="Xem số liệu của từng ô" head={['Ô', 'Lãi', 'Ô kề thấp nhất', 'Ô kề cao nhất', 'Max drawdown']} rows={ds.map((u) => [tenO(u.k), p2(laiO(u.k)), p2(nhich(u.k).thap), p2(nhich(u.k).cao), sut2(sutO(u.k))])} />
      <p class="hint">Quanh N = 30, mỗi bậc trong bảng là 5 ngày (25, 30, 35), còn quanh N = 19 hay 21 thì mỗi bậc chỉ là 1 ngày. Vì vậy cách so này hơi bất lợi cho ô N = 30.</p>
    </div>
  );
}
const LOI = {
  dinh: () => 'Ô này lãi cao nhất bảng, nhưng cũng rơi mạnh nhất trong ba ô gợi ý.',
  sach: () => `Ô này có max drawdown nhỏ nhất trong ba ô gợi ý, nhưng nó cũng nhô hẳn lên so với xung quanh: không ô kề nào lãi tới ${num(Math.ceil(nhich(O_SACH).cao))}%.`,
  vung: () => `Ô này rơi ít nhất trong ba ô gợi ý. Đổi lại, max drawdown của nó là ${sut2(sutO(O_VUNG))}, sâu hơn ô sách chọn ${num(sutO(O_VUNG) - sutO(O_SACH), 2)} điểm phần trăm.`,
  minh: () => `Để so sánh, ô sách chọn mất ${pct(1 - nhich(O_SACH).thap / laiO(O_SACH))}, còn ô giữa vùng lãi cao mất ${pct(1 - nhich(O_VUNG).thap / laiO(O_VUNG))}.`,
};

const SAY = { lai: 'chấm bằng lãi', tyle: 'chấm bằng lãi chia cho max drawdown', sut: 'chấm bằng max drawdown', chua: 'xem số rồi mới chọn cách chấm' };
const MO_DAU = {
  lai: () => <>Chấm bằng lãi thì đứng đầu là N = 30, α = 0,1%, lãi 128,11% và max drawdown −14,04%. Ô sách chọn lãi kém 0,49 điểm phần trăm, nhưng max drawdown nông hơn 2,21 điểm phần trăm (<Page n="123–125" />).</>,
  tyle: () => <>Cách chấm của bạn chọn ra đúng ô của sách: N = 19, α = 0,2%, lãi 127,62%, max drawdown −11,83% (<Page n="123" />). Ô này không phải ô lãi nhất bảng.</>,
  sut: () => <>Chấm bằng max drawdown thì tám ô cùng đứng đầu với −10,56%, nhưng lãi chỉ từ 56,37% tới 85,31%. Ô sách chọn có max drawdown sâu hơn 1,27 điểm mà lãi tới 127,62% (<Page n="123–125" />).</>,
  chua: () => <>Nếu xem số rồi mới chọn cách chấm thì bạn thích ô nào cũng tìm được một cách chấm khen ô đó. Ba cách chấm ở trên cho ra ba kết quả khác nhau (<Page n="124–125" />).</>,
};

const tong = (k, c) => ['quan-tinh', 'hoi-quy', 'luoi'].reduce((s, g) => s + TY_LE[g][k][c], 0);
const hong = (k) => pct(tong(k, 'hong6') / tong(k, 'toi6'));

export default function Lesson34() {
  return (
    <LessonShell id={34}
      intro={
        <div class="prose">
          <p>Mỗi sáng, thuật toán trong bài này dự đoán giá đóng cửa hôm nay của <Term k="vn30f1m">VN30F1M</Term> sẽ tăng hay giảm bao nhiêu phần trăm so với hôm qua. Nếu dự đoán tăng quá ngưỡng α thì nó mua, dự đoán giảm quá α thì nó <Term k="vitheban">short</Term>, và đặt lệnh ngay ở đợt <Term k="ato">ATO</Term> đầu phiên. Tới đợt <Term k="atc">ATC</Term> cuối ngày thì nó đóng hết vị thế. N là số ngày quá khứ mà nó dùng để dự đoán.</p>
          <p>Bạn có 25 giá trị N và 7 giá trị α, ghép lại thành 175 cặp <Term k="thamso">tham số</Term>. Bây giờ là 21 giờ 40. Chạy backtest một cặp mất 20 phút và cho ra hai con số: lãi và <Term k="mdd">max drawdown</Term>. Tới 8 giờ sáng mai, máy chỉ kịp chạy 31 cặp. Lúc đó, 500 triệu đồng sẽ được giao dịch bằng cặp bạn chốt.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn sẽ chấm điểm mỗi cặp bằng gì?',
        options: [
          { id: 'lai', text: 'Lãi: cặp nào lãi nhiều nhất thì thắng' },
          { id: 'tyle', text: 'Lãi chia cho max drawdown' },
          { id: 'sut', text: 'Max drawdown: cặp nào sụt ít nhất thì thắng' },
          { id: 'chua', text: 'Chưa cần vội, xem số ra sao rồi mới chọn cách chấm' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DoTham {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]()}</p>
          <p>Cách chấm này có tên là <Term k="hammuctieu">objective function</Term>. Sách muốn nó cân bằng cả lãi lẫn rủi ro, và thường dùng <Term k="sharpe">Sharpe ratio</Term> (<Page n="121" />). Chốt cách chấm trước khi xem số là lời khuyên thêm của bài này.</p>
          <p><Term k="timluoi">Grid search</Term> thử hết 25 × 7 = 175 cặp. Priority parameter search quét từng tham số nên chỉ cần 25 + 7 − 1 = 31 lần, và sách dừng ở N = 15, α = 0,3%, lãi 103,95% (<Page n="126" />). Hill climbing còn nhanh hơn nữa nhưng hay kẹt ở một đỉnh thấp.</p>
          <p>Trước khi tìm, hãy viết thành luật những con số nên đổi theo thị trường, ví dụ tính ngưỡng từ mức dao động mấy ngày gần đây (<Page n="121–122" />). Chỉ tối ưu ý tưởng mà bạn giải thích được, trên dữ liệu đủ dài để có nhiều lệnh (<Page n="120" />). Cặp tốt nhất trên giá quá khứ không bảo đảm gì cho tương lai (<Page n="122" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Bảng của sách chỉ có dữ liệu in-sample. Với ba giả thuyết mà bạn được chọn cho desk thì web có cả phần out-of-sample, nên đếm được mỗi cách tối ưu không đạt bao nhiêu lần. Không đạt nghĩa là lãi mỗi năm khi chạy out-of-sample chưa tới một nửa so với in-sample. Trên {num(3 * TY_LE.thiTruong)} thị trường mô phỏng, lấy một cặp ở đỉnh cao nhất thì {hong('dinh')} số lần không đạt ở bước 6, còn lấy một cặp giữa vùng ổn định thì {hong('vung')}. Như vậy là đỡ hơn một chút, dù không phải lần nào cũng tốt hơn. Khác biệt lớn nằm ở số cặp: mỗi thứ trong tuần dùng một cặp thì {hong('thu')} số lần không đạt, còn dùng mười cặp thì {hong('muoi')}.</p>
          <GhiBan k="chinh"><p>Lựa chọn này dành cho thuật toán bạn đang mang theo trên desk. Web tính bảng 175 cặp cho đúng thuật toán đó, rồi lấy cặp tham số theo cách bạn chọn ở đây. Sang bài 35, bước 5 sẽ chạy theo cách này.</p></GhiBan>
          <HienNay k="gio-giao-dich-phai-sinh" />
          <HienNay k="tong-phi-phai-sinh-mot-vong" />
        </>
      }
    />
  );
}
