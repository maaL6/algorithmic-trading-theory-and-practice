import { useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { num, signed } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { DOI, HAN, haiNam, HET, KIEU, tinh, TOT, VIEC } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b04.css';

const TRUC = 40; // tuần, bề ngang của lịch làm việc
const pc = (w) => `${(w / TRUC) * 100}%`;
const trieu = (x) => `${signed(x, 1)} triệu`;
const kieuVan = (i) => (i % 2 ? 'quy' : 'ps');
const PHIEU = { api: ['api'], kho: ['kho'], tt: ['tt'], deu: ['deu'] };

function Lich({ r }) {
  return (
    <div>
      <ol class="b04-lich" aria-label="Lịch làm việc theo tuần">
        {r.khoi.map((k, i) => (
          <li key={i}>
            <span>{VIEC[k.viec].ten}<small>{k.loai === 'lai' ? `làm lại ${k.den - k.tu} tuần` : k.loai === 'thua' ? `${k.den - k.tu} tuần, làm thừa` : `tuần ${k.tu + 1} tới ${k.den}`}</small></span>
            <span class="b04-vach" aria-hidden="true"><i class={k.loai} style={{ left: pc(k.tu), width: pc(k.den - k.tu) }} /><s style={{ left: pc(HAN) }} /></span>
          </li>
        ))}
      </ol>
      <div class="b04-truc" aria-hidden="true"><span /><div><span style={{ left: 0 }}>0</span><span style={{ left: pc(13) }}>13</span><span class="han" style={{ left: pc(HAN) }}>hạn 26</span></div></div>
    </div>
  );
}

const namHai = (r, h) => (r.coKho && r.coSo
  ? `Bạn có log lệnh để biết nó lỗ ở đâu và có database để backtest bản mới, nên chỉ mất ${h.sua} tuần là sửa xong.`
  : r.coKho ? `Bạn không có log lệnh nên không biết nó lỗ ở đâu. Bạn phải làm log, ghi đủ một quý rồi mới sửa được, mất tất cả ${h.sua} tuần.`
    : r.coSo ? `Log lệnh cho biết nó lỗ ở đâu, nhưng bạn không có dữ liệu cũ để backtest bản mới. Bạn phải dựng database rồi mới sửa được, mất tất cả ${h.sua} tuần.`
      : `Bạn không có log lệnh để biết nó lỗ ở đâu, cũng không có dữ liệu cũ để backtest bản mới. Bạn phải làm cả hai rồi mới sửa được, mất tất cả ${h.sua} tuần.`);

function KetQua({ thuTu, kieu, p }) {
  const r = tinh(thuTu, kieu), h = haiNam(r, kieu), rt = tinh(TOT[kieu], kieu), ht = haiNam(rt, kieu);
  const bang = Math.abs(ht.tien - h.tien) < 0.05;
  return (
    <>
      <div class="stats">
        <Stat label="Bắt đầu chạy" value={`sau tuần ${r.tong}`} note={r.tong > HAN ? `trễ ${r.tong - HAN} tuần, tốn ${(r.tong - HAN) * 2} triệu` : 'kịp hạn 26 tuần'} />
        <Stat label="Làm lại hoặc làm thừa" value={`${r.lamLai} tuần`} />
        <Stat label="Lãi lỗ tới tuần 60" value={trieu(h.truocDoi)} tone={h.truocDoi > 0 ? 'up' : 'down'} note="trước khi thị trường đổi" />
        <Stat label="Lãi lỗ sau hai năm" value={trieu(h.tien)} tone={h.tien > 0 ? 'up' : 'down'} />
      </div>
      <figure class="solo">
        <figcaption>Lãi lỗ cộng dồn trong hai năm, tính bằng triệu đồng. Số liệu mô phỏng.</figcaption>
        <LineChart height={250} den={p === 1 ? undefined : p * HET} label={`Lãi lỗ cộng dồn hai năm. Cách của bạn: ${trieu(h.tien)}. Làm thuật toán trước, đủ việc: ${trieu(ht.tien)}.`}
          series={[{ id: 'ban', name: 'Cách của bạn', tone: 'white', points: h.duong }, ...(bang ? [] : [{ id: 'tot', name: 'Thuật toán trước, đủ việc', tone: 'dash', points: ht.duong }])]}
          tipX={(v) => <em>Tuần {num(v)}</em>} marks={[{ x: DOI, label: 'thị trường đổi' }]} refs={[0]}
          x={{ min: 0, max: HET, ticks: [0, 26, 52, 78, 104], fmt: (v) => num(v), label: 'Tuần' }}
          y={{ min: -30, max: 60, ticks: [-30, 0, 30, 60], fmt: (v) => signed(v), tip: (v) => trieu(v) }} />
        <ul class="legend"><li><i class="key white" />Cách của bạn</li>{!bang && <li><i class="key dash" />Làm thuật toán trước, rồi làm đủ những việc nó cần</li>}</ul>
      </figure>
      <div class="verdict">
        <p><b>Tới tuần 60, thị trường thay đổi và thuật toán yếu đi.</b> {namHai(r, h)}</p>
        <p style={{ marginTop: '10px' }}>{bang ? 'Trong lượt này, không cách nào kiếm được nhiều tiền hơn cách của bạn.' : h.truocDoi > ht.truocDoi ? `Nhờ bỏ bớt việc, bạn dẫn trước ${num(h.truocDoi - ht.truocDoi, 1)} triệu cho tới tuần 60. Nhưng hết hai năm, bạn kém cách làm đủ việc ${num(ht.tien - h.tien, 1)} triệu.` : `Nếu ${thuTu[0] === 'tt' ? 'làm đúng và đủ những việc thuật toán này cần' : 'định hình thuật toán trước rồi làm đủ việc'} thì sau hai năm bạn được nhiều hơn ${num(ht.tien - h.tien, 1)} triệu.`}</p>
      </div>
    </>
  );
}

function Xuong({ guess, play, keep, unlock, unlocked, read }) {
  const xong = play?.xong ?? [], n = xong.length;
  const dang = play?.dang ?? (n === 0 ? PHIEU[guess] : null);
  const dauVan = useRef(null), ketQua = useRef(null), p = useTien(n, 900);
  const toi = (ref) => setTimeout(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ block: 'start' }); }, 0);
  const choi = dang !== null, i = choi ? n : n - 1, kieu = kieuVan(i), thuTu = choi ? dang : xong[i];
  const r = tinh(thuTu, kieu), K = KIEU[kieu];
  const lam = (v) => keep({ dang: [...dang, v] });
  const bat = () => { keep({ xong: [...xong, dang], dang: undefined }); if (n + 1 >= 2) unlock(); toi(ketQua); };
  const vanMoi = () => { keep({ dang: [] }); toi(dauVan); };
  const vi = r.khoi.filter((k) => k.loai !== 'lam');
  const theoPhieu = choi && n === 0 && play?.dang === undefined;

  return (
    <>
      <div class="lead">
        <h2>Xếp lịch cho 26 tuần của bạn</h2>
        <p>Hãy chọn từng việc theo thứ tự bạn sẽ làm. Bạn có thể bỏ bớt việc để bắt đầu giao dịch sớm hơn, nhưng ít nhất phải có thuật toán và API thì hệ thống mới chạy được.</p>
      </div>
      <div class="board">
        <div class="board-head" ref={dauVan} tabIndex={-1}><h3>{i === 0 ? 'Lượt 1' : `Lượt ${num(i + 1)}, một ý tưởng khác`}</h3><span>{r.tong === 0 ? 'Chưa làm việc nào' : `Đã dùng ${r.tong} tuần`}</span></div>
        {theoPhieu && <p class="lead-in">{guess === 'deu' ? 'Theo lựa chọn của bạn, cả năm việc được làm song song, nên tới tuần 26 chúng mới cùng xong.' : 'Việc đầu tiên đã được xếp sẵn theo lựa chọn của bạn.'}</p>}
        {r.khoi.length > 0 && <Lich r={r} />}
        {r.biet && (
          <div class="b04-lo">
            <p><b>Thuật toán đã rõ: {K.ten.toLowerCase()}.</b> {K.y}</p>
            {vi.length > 0 && <ul>{vi.map((k) => <li key={k.viec}><b>{VIEC[k.viec].ten}:</b> {k.loai === 'lai' ? `phải làm lại ${k.den - k.tu} tuần` : `làm thừa ${k.den - k.tu} tuần`}. {K.vi[k.viec]}</li>)}</ul>}
          </div>
        )}
        {!r.biet && r.khoi.length > 0 && <p class="hint">Bạn chưa rõ thuật toán sẽ thế nào, nên những việc vừa rồi đều làm theo phỏng đoán.</p>}
        {choi && r.con.length > 0 && (
          <div>
            <p style={{ marginBottom: '8px' }}><b>{r.khoi.length ? 'Bạn làm gì tiếp?' : 'Bạn bắt đầu bằng việc nào?'}</b></p>
            <div class="b04-viec">
              {r.con.map((v) => <button key={v} type="button" onClick={() => lam(v)}><b>{VIEC[v].ten}</b><span>{v === 'kho' && r.biet ? K.kho : VIEC[v].tuan} tuần</span><small>{VIEC[v].y}</small></button>)}
            </div>
          </div>
        )}
        {choi && (
          <div>
            <div class="actions">
              <button type="button" class="btn led solid" disabled={!r.duChay} onClick={bat}>{r.con.length && r.duChay ? `Chạy ngay sau tuần ${r.tong}, bỏ qua việc còn lại` : r.duChay ? `Chạy ngay sau tuần ${r.tong}` : 'Chạy hệ thống'}</button>
              {dang.length > 0 && <button type="button" class="btn led" onClick={() => keep({ dang: [] })}>Xếp lại từ đầu</button>}
            </div>
            {!r.duChay && <p class="hint" style={{ marginTop: '10px' }}>{!r.biet ? 'Chưa chạy được vì bạn chưa có thuật toán.' : !dang.includes('api') ? 'Chưa chạy được vì hệ thống chưa có đường gửi lệnh.' : 'Chưa chạy được vì thuật toán này cần giá trong phiên mà hệ thống chưa có.'}</p>}
          </div>
        )}
        {!choi && (
          <section ref={ketQua} tabIndex={-1} aria-label="Hai năm sau">
            <KetQua thuTu={thuTu} kieu={kieu} p={p} />
            {n > 1 && <TableView title={`Bảng ${n} lượt đã chơi`} head={['Lượt', 'Thuật toán', 'Chạy sau tuần', 'Sau hai năm']} rows={xong.map((x, j) => { const q = tinh(x, kieuVan(j)); return [num(j + 1), KIEU[kieuVan(j)].ten, num(q.tong), trieu(haiNam(q, kieuVan(j)).tien)]; })} />}
            <div class="actions" style={{ marginTop: '16px' }}>
              {n >= 2 && <button type="button" class="btn led solid" onClick={read}>Xem giải thích</button>}
              <button type="button" class={`btn led ${n < 2 ? 'solid' : ''}`} onClick={vanMoi}>{n < 2 ? 'Chơi lượt 2 với ý tưởng khác' : 'Chơi thêm một lượt'}</button>
            </div>
          </section>
        )}
      </div>
      <p class="fine">Số tuần và số tiền là giả định của bài, chỉ dùng để so các thứ tự với nhau. {n === 0 ? 'Khi chạy, thuật toán lãi 0,7 triệu mỗi tuần. Sau tuần 26 mà chưa chạy được thì mỗi tuần bạn tốn 2 triệu. Vì chỉ có một mình, bạn không thể vừa xây tiếp vừa theo dõi hệ thống chạy.' : <>Khi còn tốt, thuật toán lãi 0,7 triệu mỗi tuần, còn khi yếu đi thì lỗ 0,5 triệu mỗi tuần. Sau tuần 26 mà chưa chạy được thì mỗi tuần bạn tốn 2 triệu. Vì chỉ có một mình, bạn không thể vừa xây tiếp vừa theo dõi hệ thống chạy. Bài cho sẵn hai thuật toán đều tốt, ngoài đời thì phần lớn ý tưởng không được như vậy. Sách nêu bốn thành phần và để thông tin giao dịch chung trong database (<Page n="12–13" />), còn bài này tách log lệnh thành việc thứ năm.</>}</p>
      {!unlocked && <p class="fine">{n === 0 ? 'Chơi xong hai lượt thì phần giải thích sẽ mở.' : 'Còn một lượt nữa là tới phần giải thích.'}</p>}
    </>
  );
}

const DAU = {
  api: 'Bạn chọn nối API trước. Vì lúc đó chưa có thuật toán nên sau này phải nối lại, mất thêm 2 tuần.',
  kho: 'Bạn chọn dựng database trước. Đây là việc làm lại tốn công nhất, mất 7 tuần, vì dữ liệu đã lưu không phải loại mà thuật toán cần.',
  tt: 'Bạn chọn định hình thuật toán trước. Nhờ vậy, không việc nào phải làm lại vì đoán sai.',
  deu: 'Bạn chọn làm song song cả năm việc. Theo cách đó, tới tuần 26 thuật toán mới rõ, nên ba việc khác phải làm lại, mất 11 tuần.',
};

export default function Bai04() {
  return (
    <LessonShell id={4}
      intro={
        <div class="prose">
          <p>Bạn đã để dành đủ tiền cho 26 tuần. Hết hạn đó, desk của bạn phải tự kiếm ra tiền. Một hệ thống hoàn chỉnh cần năm việc, mà bạn thì chỉ có một mình.</p>
          <p>Ý tưởng giao dịch thì mới chỉ lờ mờ trong đầu. Hơn một tháng nữa lại có buổi demo, và ai cũng muốn thấy hệ thống tự đặt lệnh qua <Term k="api">API</Term>.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Sáng mai bạn bắt tay vào việc nào trước?',
        options: [
          { id: 'api', text: 'Nối API đặt lệnh, để kịp có cái demo cho mọi người xem' },
          { id: 'kho', text: 'Dựng database, vì phải có nền vững trước' },
          { id: 'tt', text: 'Định hình thuật toán, chưa viết dòng code nào cho hệ thống' },
          { id: 'deu', text: 'Làm song song cả năm việc, mỗi tuần mỗi thứ một ít' },
        ],
        say: (g) => ({ api: 'nối API trước', kho: 'dựng database trước', tt: 'định hình thuật toán trước', deu: 'làm song song cả năm việc' })[g],
      }}
      sim={(p) => <Xuong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{DAU[g]} Sách xếp thuật toán lên đầu vì mọi phần còn lại đều phải làm theo nó (<Page n="12" />). Chẳng hạn, thuật toán phái sinh cần từng lần khớp lệnh của một hợp đồng, còn thuật toán cổ phiếu cần báo cáo tài chính nhiều năm.</p>
          <p>Database và log lệnh hay bị bỏ bê, vì thiếu chúng thì hệ thống vẫn chạy được (<Page n="13" />). Tới khi thuật toán yếu đi, bạn mới cần chúng để biết nó lỗ ở đâu và để <Term k="kiemthu">backtest</Term> bản mới.</p>
          <p><Term k="api">API</Term> và giá thời gian thực thường đi chung, vì công ty chứng khoán cho kèm dữ liệu giá miễn phí, <Term k="dotre">latency</Term> thấp (<Page n="13" />).</p>
          <p>Không phải ai cũng cần đủ năm việc. Nếu bạn chỉ dùng <Term k="phantichkythuat">phân tích kỹ thuật</Term> trên thị trường <Term k="phaisinh">phái sinh</Term> thì phần mềm có sẵn là đủ (<Page n="12" />). Còn muốn tự xây thì phải biết lập trình. Python phổ biến nhất, C dành cho người cần tốc độ (<Page n="13" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Trước khi xây bất cứ phần nào cho desk của mình, bạn hãy viết ra một câu: mua bán thứ gì, dựa vào dữ liệu nào, bao lâu quyết định một lần. Chỉ từ câu đó, bạn đã biết database cần chứa gì và có cần giá thời gian thực hay không. Chương III sẽ nói kỹ về dữ liệu, API và cách tìm nguồn giá nhanh.</p>
          <HienNay k="metatrader" />
          <HienNay k="api-noi-nao-mo" />
          <HienNay k="dich-vu-du-lieu" />
        </>
      }
    />
  );
}
