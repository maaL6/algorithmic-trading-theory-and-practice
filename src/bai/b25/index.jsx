import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { HienNay, Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { LineChart } from '../../ui/chart.jsx';
import { Bars, XepThe } from '../../ui/hinh.jsx';
import { GhiBan } from '../../ban/ban.jsx';
import { num, pct, signed } from '../../core/format.js';
import { BANG, DAO, DUNG, LECH, MOC, NGUOC, PHI, SEED, SO_TT, THE, congDon, quanSat, tb, tienLuat } from './mo-phong.js';
import Canh from './canh.jsx';
import { useTien, useTron } from '../../core/nhip.js';
import ND from './noi-dung.js';
import './b25.css';

const PHIA = { q: 'còn tăng tiếp', h: 'sẽ quay đầu' };
const CHUYEN = {
  q: 'Nghe cũng có lý: ai cũng nhớ rõ năm phiên vừa rồi, người chưa mua thì sợ lỡ cơ hội, nên tiền còn vào tiếp.',
  h: 'Nghe cũng có lý: người đã mua thì quá tự tin, lại vay thêm để mua, nên chỉ cần vài người chốt lời là giá giảm.',
};
const LAM = { da: 'mua theo đà', nguoc: 'bán ngược đà', haimuoi: 'xem 20 lần trước rồi theo số đông', chat: 'theo phe đông hơn trong nhóm chat' };
const PHIEU = {
  da: 'Bạn chọn mua theo đà, ngược với sự thật ở thị trường này. Vậy mà 20 lần đầu lại ủng hộ bạn.',
  nguoc: 'Bạn chọn bán ngược đà, đúng với sự thật ở thị trường này. Nhưng nếu tin vào 20 lần đầu thì có lẽ bạn đã bỏ lựa chọn đó.',
  haimuoi: 'Bạn chọn xem 20 lần rồi theo số đông. Ở đây trong 20 lần đầu có 13 lần tăng tiếp, nên số đông đã chỉ sai hướng.',
  chat: 'Bạn chọn theo nhóm chat. Nhưng cả nhóm cũng chỉ nhìn thấy năm phiên như bạn, nên hỏi thêm người không có nghĩa là có thêm dữ liệu.',
};

const ghiSau = (tin, k) => { const m = MOC.filter((_, i) => tin[i] === k); return m.length === MOC.length ? 'bạn chọn ở cả bốn mốc' : m.length ? `bạn chọn ở mốc ${m.map((x) => num(x)).join(', ')} lần` : 'bạn không chọn'; };

function DuLieu({ guess, play, keep }) {
  const tin = play.tin ?? '', b = tin.length, xong = b === 4, i = Math.min(b, 3), n = MOC[i], kq = useRef(null);
  const d = useMemo(() => quanSat(SEED, -LECH), []);
  // Mở thêm dữ liệu thì đường trung bình chạy tiếp từ mốc cũ, và các thanh ở phần kết dài dần ra.
  const denN = Math.exp(useTron(Math.log(n), b, 900)), p = useTien(b, 900);
  const m = tb(d, n), tang = d.slice(0, n).filter((x) => x > 0).length, truoc = tin[b - 1];
  const chon = (k) => { keep({ ...play, tin: tin + k }); if (b === 3) setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  const doi = [...tin].filter((x, j) => j && x !== tin[j - 1]).length;
  return (
    <div class="board">
      <div class="board-head"><h3>{num(n)} lần tương tự trước đây</h3><span>Dữ liệu mô phỏng</span></div>
      <div class="stats b25-hai">
        <Stat label="Trung bình năm phiên sau đó" value={`${signed(m, 1)}%`} note={`mỗi lần dao động cỡ ${DAO}%`} />
        <Stat label="Số lần tăng tiếp" value={`${num(tang)} trên ${num(n)}`} note={pct(tang / n)} />
      </div>
      <figure class="solo">
        <figcaption>Kết quả trung bình khi cộng dồn thêm từng lần. Vạch vàng là 0.</figcaption>
        <LineChart height={220} label={`Sau ${n} lần, trung bình là ${signed(m, 1)}%.`} refs={[0]}
          series={[{ id: 'tb', name: 'trung bình', tone: 'white', points: congDon(d, n) }]} den={denN < n - 0.5 ? denN : undefined} tipX={(x) => <em>{num(x)} lần</em>}
          x={{ min: 3, max: 500, log: true, ticks: [5, 20, 100, 500], fmt: num, label: 'Số lần đã xem' }}
          y={{ min: -2.4, max: 6, ticks: [-2, 0, 2, 4, 6], fmt: (x) => `${signed(x, 0)}%`, tip: (x) => `${signed(x, 1)}%` }} />
      </figure>
      {truoc && !xong && <p class="b25-chuyen">Sau {num(MOC[b - 1])} lần, bạn kết luận <b>giá {PHIA[truoc]}</b>. {CHUYEN[truoc]} Giờ bạn đã có {num(n)} lần.</p>}
      {!xong && (
        <>
          <p class="b25-hoi">Theo số liệu đang thấy, sau năm phiên tăng thì giá sẽ thế nào?</p>
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => chon('q')}>Còn tăng tiếp</button>
            <button type="button" class="btn led solid" onClick={() => chon('h')}>Sẽ quay đầu</button>
          </div>
        </>
      )}
      {xong && (
        <div class="verdict" tabIndex={-1} ref={kq}>
          <p><b>Sự thật ở thị trường này: sau năm phiên tăng, giá quay đầu, trung bình −{num(LECH, 1)}%.</b> {doi ? `Bạn đã đổi ý ${doi === 1 ? 'một lần, và kết luận nào' : `${doi} lần, và lần nào`} cũng có sẵn một câu chuyện tâm lý nghe rất có lý.` : tin[0] === 'h' ? 'Bạn giữ một kết luận từ đầu tới cuối, dù 20 lần đầu cho thấy điều ngược lại.' : 'Bạn giữ một kết luận từ đầu tới cuối, dù số liệu về sau đã đổi hướng.'}</p>
          <p class="b25-cach-nho">{PHIEU[guess]}</p>
          <p class="b25-cach-nho">Giả sử bạn chốt luật theo một trong hai kết luận rồi chạy 100 lần, mỗi lần 100 triệu đồng. Trung bình bạn sẽ lãi hoặc lỗ:</p>
          <Bars label="Tiền lãi hoặc lỗ theo từng luật" max={100} tien={p} fmt={(v) => `${signed(v)} triệu`} rows={['q', 'h'].map((k) => ({ id: k, ten: k === 'q' ? 'Mua theo đà' : 'Bán ngược đà', note: ghiSau(tin, k), v: tienLuat(k), tone: tienLuat(k) > 0 ? 'up' : 'down' }))} />
          <p class="hint">Luật đúng hướng thì mỗi lần được {num(LECH, 1)}%, trừ {num(PHI, 2)}% thuế và phí cho một <Term k="vonggiaodich">round trip</Term> (<Page n="32" />) còn {num(LECH - PHI, 2)}%. Luật sai hướng thì mất cả hai khoản. Bài này coi như bạn được bán trước rồi mua lại sau, còn ngoài đời thì cổ phiếu Việt Nam chưa làm vậy được.</p>
          <p class="b25-cach-nho">Web chọn sẵn thị trường này vì 20 lần đầu của nó chỉ sai hướng. Chuyện đó có hiếm không? Đây là {num(SO_TT)} thị trường tạo ngẫu nhiên, một nửa còn tăng tiếp, một nửa quay đầu. Tỷ lệ thị trường cho kết luận sai:</p>
          <Bars label="Tỷ lệ thị trường cho kết luận sai" max={0.5} tien={p} fmt={(v) => pct(v, v < 0.01 ? 1 : 0)} rows={MOC.map((x) => ({ id: x, ten: `Xem ${num(x)} lần`, v: NGUOC[x] / SO_TT, tone: 'white' }))} />
          <p class="hint">Mức tăng giảm trung bình {num(LECH, 1)}% và dao động {DAO}% là số giả định.</p>
        </div>
      )}
    </div>
  );
}

const NHOM = [
  { id: 'nt', ten: 'Đưa thêm số liệu là sửa được', y: 'Người nói đang suy luận sai' },
  { id: 'cx', ten: 'Phải đặt luật để chặn', y: 'Người nói biết rồi mà vẫn làm' },
];
function Loi({ play, keep, unlock, unlocked, read }) {
  const xep = play.xep ?? {}, cham = play.cham, du = THE.every((t) => xep[t.id]), kq = useRef(null);
  const dung = THE.filter((t) => xep[t.id] === DUNG[t.id]).length;
  const chamDi = () => { keep({ ...play, cham: true }); unlock(); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead b25-cach">
        <h2>Vậy biết tâm lý để làm gì?</h2>
        <p>Để biết ai đang sai và nên sửa bằng cách nào. Bạn xếp tám câu nói dưới đây: câu nào chỉ cần đưa thêm số liệu là sửa được, câu nào phải đặt luật để chặn?</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Tám câu trong nhóm chat</h3><span>{cham ? `Đúng ${dung} trên ${THE.length}` : 'Chọn nhóm cho từng câu'}</span></div>
        <XepThe the={THE} nhom={NHOM} xep={xep} khoa={cham} onXep={(t, g) => keep({ ...play, xep: { ...xep, [t]: g } })}
          dung={cham ? DUNG : undefined} loi={Object.fromEntries(THE.map((t) => [t.id, t.loi]))} />
        {!cham && <div class="actions"><button type="button" class="btn led solid" disabled={!du} onClick={chamDi}>Chấm điểm</button></div>}
        {cham && (
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p>Bạn xếp đúng {dung} trên {THE.length} câu. Nhóm đầu sửa được bằng dữ liệu. Nhóm sau thì cần luật viết sẵn và để thuật toán đặt lệnh, vì lúc cảm xúc lên cao thì chẳng ai nghe số liệu. Trong bảng dưới, belief perseverance (khư khư giữ niềm tin cũ) và processing error (xử lý thông tin sai) là hai loại <Term k="nhanthuc">cognitive error</Term>.</p>
            {unlocked && <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>}
            <div class="b25-bang">
              <TableView title="Xem đủ 14 bias trong sách" head={['Bias', 'Loại', 'Biểu hiện', 'Trang']} rows={BANG} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function Phong(p) {
  const play = p.play ?? {}, q = { ...p, play };
  return (
    <>
      <div class="lead">
        <h2>Xem lại những lần trước</h2>
        <p>Mã này đã nhiều lần tăng năm phiên liền. Bạn sẽ được xem dần kết quả của năm phiên sau đó, và cứ tới mỗi mốc thì phải đưa ra một kết luận.</p>
      </div>
      <DuLieu {...q} />
      {play.tin?.length === 4 && <Loi {...q} />}
      {!p.unlocked && <p class="fine">Phần giải thích sẽ mở sau khi bạn đi hết bốn mốc dữ liệu và xếp xong tám câu nói.</p>}
    </>
  );
}

const MO_DAU = {
  da: 'Bạn chọn mua theo đà. Trong sách, đó là giả thuyết price momentum.',
  nguoc: 'Bạn chọn bán ngược đà. Trong sách, đó là giả thuyết mean reversion.',
  haimuoi: 'Bạn chọn hỏi dữ liệu. Hướng đó đúng, nhưng 20 lần còn quá ít: ba trong mười thị trường cho kết luận sai.',
  chat: 'Bạn chọn theo nhóm chat. Theo đám đông cho yên tâm là một dạng regret aversion, tức là sợ phải hối tiếc.',
};

export default function Bai25() {
  return (
    <LessonShell id={25}
      intro={
        <div class="prose">
          <p>Một cổ phiếu vừa tăng năm phiên liền. Nhóm chat bàn tán ầm ĩ: người thì bảo mua ngay kẻo lỡ, người thì bảo tăng quá rồi, sắp giảm. Phe nào cũng đưa ra lý lẽ về tâm lý đám đông.</p>
          <p>Bạn phải viết một luật cho thuật toán, để lần sau gặp một chuỗi năm phiên tăng thì nó tự quyết định.</p>
        </div>
      }
      slip={{
        kieu: 'chon', title: 'Bạn viết luật nào?',
        options: [
          { id: 'da', text: 'Mua theo đà, vì ai cũng sợ lỡ nên giá còn lên' },
          { id: 'nguoc', text: 'Bán ngược đà, vì hưng phấn quá thì giá phải hạ' },
          { id: 'haimuoi', text: 'Xem 20 lần tương tự trước đây, rồi theo số đông' },
          { id: 'chat', text: 'Theo phe đông hơn trong nhóm chat' },
        ],
        say: (g) => LAM[g],
      }}
      sim={(p) => <Phong {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]}</p>
          <p><Term k="hanhvi">Behavioral finance</Term> xuất phát từ chỗ ít ai cân nhắc hết được thông tin, nên phần lớn dừng ở lựa chọn đủ tốt (<Page n="76–77" />). Ở đây nó giải thích được cả hai phía. Người ta nhớ rõ chuỗi tăng vừa qua (<Term k="sanco">availability bias</Term>) và sợ hối tiếc vì bỏ lỡ, nên có <Term k="quantinh">price momentum</Term> (<Page n="84" />). Rồi cũng những người đó quá tự tin, lại dùng <Term k="donbay">leverage</Term>, nên giá tăng quá đà và có <Term k="hoiquy">mean reversion</Term> (<Page n="84–85" />).</p>
          <p>Câu chuyện tâm lý như vậy chỉ là điểm bắt đầu. Sách nói rõ nó không dự đoán được tương lai, chỉ giúp đặt giả thuyết hợp lý hơn (<Page n="83–84" />). Chọn hướng nào là việc của dữ liệu, và dữ liệu phải đủ nhiều.</p>
          <p>Sách chia các bias thành hai nhóm. <Term k="nhanthuc">Cognitive error</Term> sửa được bằng thông tin (<Page n="77" />). <Term k="camxuc">Emotional bias</Term> thì thường chỉ nhận ra rồi học cách sống chung (<Page n="81" />). Bài này thêm một cách: viết luật trước rồi giao cho thuật toán, vì nó làm theo luật mà không thấy tiếc.</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <>
          <p>Chương II kết thúc ở đây. Trước khi sang chương về dữ liệu, bạn ghi thêm một mục vào hồ sơ desk: thuật toán của bạn kiếm tiền từ sai lầm của ai?</p>
          <GhiBan k="aiTra"><p class="hint">Hãy nghĩ về luật bạn đang dùng, chưa cần chắc chắn.</p></GhiBan>
          <p class="fine">Sách dịch nhầm mean reversion thành hồi quy “trung vị”, vì mean là số trung bình (xem <a href="#/dinh-chinh">Đính chính</a>).</p>
          <HienNay k="ban-khong" gon />
        </>
      }
    />
  );
}
