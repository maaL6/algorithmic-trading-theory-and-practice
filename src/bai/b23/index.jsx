import { useMemo, useRef } from 'preact/hooks';
import { LessonShell } from '../../ui/lesson-shell.jsx';
import { Page, Stat, TableView, Term } from '../../ui/bits.jsx';
import { Segments, Slider } from '../../ui/dieu-khien.jsx';
import { NhatKy } from '../../ui/hinh.jsx';
import { useWidth } from '../../core/app.jsx';
import { num, pct } from '../../core/format.js';
import { useTien } from '../../core/nhip.js';
import { BANG1, BANG2, BAT, CO, DAI, DAT, DOI, GIO, HIEM_1000, HIEM_10000, LECH, NGUONG, NHIP, OAN, SO_BANG, SO_DAI, bang, daiDong, giaBang, gioCua, hiem, phanLen, quet, trongDai } from './mo-phong.js';
import Canh from './canh.jsx';
import ND from './noi-dung.js';
import './b23.css';

const gio = (t) => { const s = Math.floor(t); return `${10 + Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const TEN_CO = CO.map((c) => ({ v: c, ten: num(c) }));

// Hình xếp theo chu kỳ: ngang là giây trong một chu kỳ P giây, dọc là chu kỳ thứ mấy. Lệnh đều nhịp thì xếp thành một cột đứng.
function HinhGap({ lenh, P, tu = 0, den = Infinity, dai, hien, label, cao = 280 }) {
  const [ref, w] = useWidth();
  const W = Math.max(w, 240), l = 8, r = 8, t = 6, b = 34, iw = W - l - r, ih = cao - t - b, vong = GIO / P;
  const x = (s) => l + (s / P) * iw, y = (k) => t + ((k + 0.5) / vong) * ih;
  const vien = dai === undefined ? [] : dai + DAI > P ? [[dai, P], [0, dai + DAI - P]] : [[dai, dai + DAI]];
  return (
    <div class="chart" ref={ref}>
      {w > 0 && (
        <svg width={W} height={cao} role="img" aria-label={label}>
          <rect class="b23-khung" x={l} y={t} width={iw} height={ih} />
          {vien.map(([a, c]) => <rect key={a} class="b23-dai" x={x(a)} y={t} width={x(c) - x(a)} height={ih} />)}
          {lenh.map((d, i) => d.t - tu <= den && <circle key={i} class={`dot ${hien && d.len ? 'tc' : hien ? 'b23-mo' : ''}`} cx={x(d.t % P)} cy={y(Math.floor((d.t - tu) / P))} r="3.6" />)}
          {[0, P / 2, P].map((s, i) => <text key={s} class="tick" x={x(s)} y={cao - 14} text-anchor={['start', 'middle', 'end'][i]}>{num(s, Number.isInteger(s) ? 0 : 1)}{i === 2 ? ' giây' : ''}</text>)}
        </svg>
      )}
    </div>
  );
}

const PHIEU = {
  lon: (v) => <>Bạn đoán họ sẽ lộ ra ở những lệnh thật lớn. Trong giờ này có {v.lon} lệnh 5.000 cổ phiếu, nhưng đều của người khác. Người gom chưa lần nào đặt quá 300.</>,
  gia: (v) => <>Bạn đoán giá phải nhích lên đều. Vậy mà trong giờ này giá đi từ {num(v.dau)} xuống {num(v.cuoi)} đồng. 18.000 cổ phiếu chỉ là {pct(v.phan)} khối lượng khớp, nên bài này coi như họ không đủ sức đẩy giá. Nếu họ mua dồn dập hơn thì mới thấy được ở giá.</>,
  nhip: () => <>Đúng như bạn đoán, họ lộ ra ở một cỡ lệnh lặp lại cách đều nhau.</>,
  khong: () => <>Bạn đoán họ không lộ ra ở đâu cả. Nếu đọc từng dòng thì đúng là không thấy, nhưng khi xếp lệnh theo chu kỳ thì họ hiện ra thành một cột.</>,
};

function Bang1({ guess, play, keep }) {
  const co = play.co ?? 100, nhip = play.nhip ?? 20, xong = play.b1, sai = play.sai ?? 0;
  const kq = useRef(null);
  const v = useMemo(() => {
    const het = bang(BANG1.seed, BANG1.ke, 2 * GIO), ds = het.filter((x) => x.t < GIO), gia = giaBang(BANG1.seed, ds.length);
    return { het, ds, gia, dau: gia[0], cuoi: gia[gia.length - 1], lon: ds.filter((x) => x.kl === 5000).length, phan: phanLen(ds) };
  }, []);
  const lenh = useMemo(() => v.ds.filter((x) => x.kl === co), [co]);
  const d = daiDong(lenh.map((x) => x.t), nhip);
  const that = useMemo(() => daiDong(gioCua(v.ds, BANG1.ke.co), BANG1.ke.nhip), []);
  const sauDo = useMemo(() => v.het.filter((x) => x.kl === BANG1.ke.co && x.t >= GIO && trongDai(x.t, BANG1.ke.nhip, that.tu)).length, []);
  const toi = () => {
    const dung = co === BANG1.ke.co && d.z > NGUONG;
    keep(dung ? { co: BANG1.ke.co, nhip: BANG1.ke.nhip, sai, b1: 'bat' } : sai + 1 >= 3 ? { sai: 3, b1: 'het', co: BANG1.ke.co, nhip: BANG1.ke.nhip } : { co, nhip, sai: sai + 1 });
    if (dung || sai + 1 >= 3) setTimeout(() => kq.current?.focus({ preventScroll: true }), 0);
  };
  const bo = () => { keep({ b1: 'bo', sai, co: BANG1.ke.co, nhip: BANG1.ke.nhip }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <div class="board">
      <div class="board-head"><h3>Mã thứ nhất, từ 10 giờ tới 11 giờ</h3><span>Lệnh và giá mô phỏng</span></div>
      <NhatKy label="Các lệnh khớp trong mười phút đầu" cao={190} cot={['Giờ khớp', 'Giá', 'Số cổ phiếu']} dong={v.ds.filter((x) => x.t < 600).map((x, i) => ({ id: i, o: [gio(x.t), num(v.gia[i]), num(x.kl)] }))} />
      <p class="hint">Đây mới là 10 phút đầu, cả giờ có {num(v.ds.length)} dòng nên đọc từng dòng rất khó thấy nhịp. Hình bên dưới xếp lại các lệnh theo chu kỳ, cứ hết một chu kỳ thì xuống hàng, nên hai lệnh cách nhau đúng một chu kỳ sẽ nằm thẳng cột. Bạn chọn một cỡ lệnh rồi kéo chu kỳ để tìm cột đó.</p>
      <div class="controls">
        <Segments label="Chỉ xem lệnh cỡ (cổ phiếu)" value={co} options={TEN_CO} disabled={!!xong} onChange={(c) => keep({ co: c, nhip, sai })} />
        <Slider label="Chu kỳ" value={nhip} min={20} max={180} step={5} disabled={!!xong} fmt={(x) => `${num(x)} giây`} onInput={(x) => keep({ co, nhip: x, sai })} />
      </div>
      <figure class="solo">
        <figcaption>Mỗi chấm là một lệnh {num(co)} cổ phiếu. Mỗi hàng dài {num(nhip)} giây, hàng trên cùng bắt đầu lúc 10 giờ. Dải vàng rộng {DAI} giây là chỗ có nhiều lệnh nhất.</figcaption>
        <HinhGap lenh={lenh} P={nhip} dai={d.tu} hien={!!xong} label={`${lenh.length} lệnh ${num(co)} cổ phiếu, xếp theo chu kỳ ${nhip} giây. Dải đông nhất có ${d.dem} lệnh, còn nếu lệnh tới ngẫu nhiên thì chỉ khoảng ${num(d.cho)}.`} />
      </figure>
      <p class="b23-dem" aria-live="polite">Dải vàng có <b>{d.dem}</b> lệnh. Nếu lệnh tới ngẫu nhiên thì mỗi dải chỉ có khoảng <b>{num(d.cho)}</b>.</p>
      {!xong && (
        <>
          <div class="actions">
            <button type="button" class="btn led solid" onClick={toi}>Có người gom: {num(co)} cổ phiếu mỗi {num(nhip)} giây</button>
            <button type="button" class="btn led" onClick={bo}>Không có ai gom</button>
          </div>
          {sai > 0 && <p class="hint" role="status">Bạn đã kết luận nhầm {sai} lần, vì các lệnh này là của nhiều người khác nhau. Hãy tìm chỗ mà số lệnh trong dải vàng nhiều gấp mấy lần mức ngẫu nhiên. Nếu nhầm ba lần, bạn sẽ được xem đáp án.</p>}
        </>
      )}
      {xong && (
        <div class="verdict" tabIndex={-1} ref={kq}>
          <p><b>{xong === 'bat' ? 'Bạn đã tìm ra người gom.' : xong === 'bo' ? 'Thật ra có người đang gom.' : 'Đây là đáp án.'}</b> Các chấm vàng là lệnh của họ: 60 lệnh, mỗi lệnh 300 cổ phiếu, cách nhau đúng 60 giây, cộng lại là 18.000 cổ phiếu. Sang giờ kế tiếp có thêm {sauDo} lệnh rơi vào đúng dải này, nên đây là <Term k="mauhinh">pattern</Term> thật.</p>
          <p class="b23-phieu">{PHIEU[guess](v)}</p>
        </div>
      )}
    </div>
  );
}

const KET2 = {
  toi: ['Bạn vừa mua theo một người không có thật.', 'Trong giờ này chỉ có người mua bán bình thường.'],
  cho: ['Chờ thêm là đúng.', 'Mã này không có ai gom.'],
  khong: ['Đúng là không có ai gom.', 'Tuy vậy con số thuật toán đưa ra trông rất đáng ngờ, và phải có thêm dữ liệu mới bác được nó.'],
};
function Bang2({ play, keep }) {
  const kq = useRef(null), chon = play.b2;
  const v = useMemo(() => {
    const het = bang(BANG2.seed, null, 2 * GIO), ds = het.filter((x) => x.t < GIO), q = quet(ds);
    const cung = het.filter((x) => x.kl === q.co), sau = cung.filter((x) => x.t >= GIO);
    return { n: ds.length, q, hiem: hiem(ds, q), truoc: cung.filter((x) => x.t < GIO), sau, demSau: sau.filter((x) => trongDai(x.t, q.nhip, q.tu)).length, choSau: (sau.length * DAI) / q.nhip };
  }, []);
  const p = useTien(chon, 900); // chốt xong thì giờ kế tiếp hiện dần từng hàng
  const quyet = (k) => { keep({ b2: k }); setTimeout(() => kq.current?.focus({ preventScroll: true }), 0); };
  return (
    <>
      <div class="lead b23-cach">
        <h2>Mã thứ hai: để thuật toán quét hộ</h2>
        <p>Lần này một thuật toán <Term k="truyvet">sniffing</Term> thử đủ {CO.length} cỡ lệnh với {NHIP.length} chu kỳ, rồi đưa cho bạn nhịp đáng ngờ nhất. Có thể có người đang gom thật, cũng có thể không.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Đáng ngờ nhất: {num(v.q.co)} cổ phiếu mỗi {num(v.q.nhip)} giây</h3><span>Mô phỏng, {num(v.n)} lệnh</span></div>
        <p>Dải vàng có <b>{v.q.dem}</b> lệnh, trong khi nếu lệnh tới ngẫu nhiên thì chỉ có khoảng <b>{num(v.q.cho)}</b>. Xét riêng một dải, xác suất tình cờ đông tới mức này là <b>1 phần {num(Math.round(v.hiem / 1000) * 1000)}</b>.</p>
        <div class="two">
          <figure>
            <figcaption>Giờ vừa qua, chu kỳ {v.q.nhip} giây.</figcaption>
            <HinhGap cao={230} lenh={v.truoc} P={v.q.nhip} dai={v.q.tu} label={`Giờ vừa qua: dải vàng có ${v.q.dem} lệnh.`} />
          </figure>
          <figure>
            <figcaption>{chon ? 'Giờ kế tiếp, cùng cỡ lệnh, cùng dải vàng.' : 'Giờ kế tiếp: chưa diễn ra.'}</figcaption>
            <HinhGap cao={230} lenh={chon ? v.sau : []} den={p === 1 ? undefined : p * GIO} tu={GIO} P={v.q.nhip} dai={v.q.tu} label={chon ? `Giờ kế tiếp: dải vàng chỉ có ${v.demSau} lệnh.` : 'Chưa có dữ liệu.'} />
          </figure>
        </div>
        {!chon && (
          <div class="actions">
            <button type="button" class="btn led solid" onClick={() => quyet('toi')}>Tin luôn và mua theo ngay</button>
            <button type="button" class="btn led solid" onClick={() => quyet('cho')}>Chờ xem thêm một giờ</button>
            <button type="button" class="btn led solid" onClick={() => quyet('khong')}>Không có ai gom</button>
          </div>
        )}
        {chon && (
          <div class="verdict" tabIndex={-1} ref={kq}>
            <p><b>{KET2[chon][0]}</b> {KET2[chon][1]} Sang giờ kế tiếp, dải vàng {v.demSau ? `chỉ còn ${v.demSau} lệnh` : 'không có lệnh nào'}. Nếu có người gom thật thì nhịp này đã phải lặp lại.</p>
            <p class="b23-phieu">Thuật toán đã xem {num(SO_DAI)} dải rồi mới đưa ra dải đẹp nhất. Web chạy thử {SO_BANG} giờ mô phỏng không có ai gom thì cả {HIEM_1000} giờ đều có một dải hiếm tới 1 phần 1.000, và {HIEM_10000} giờ có dải hiếm tới 1 phần 10.000. Mã thứ hai được chọn ở khoảng giữa của {SO_BANG} giờ đó, nên chuyện này rất thường gặp.</p>
          </div>
        )}
      </div>
    </>
  );
}

const TEN_LECH = LECH.map((x, i) => ({ v: i, ten: x ? `±${num(x * 60)}` : '0' }));
const TEN_DOI = [{ v: 0, ten: 'luôn 300' }, { v: 1, ten: '200 tới 400' }, { v: 2, ten: '100 tới 500' }];
function DoiVai({ play, keep, unlock, unlocked, read }) {
  const lech = play.lech ?? 0, doi = play.doi ?? 0, thu = play.thu ?? ['0-0'];
  const ds = useMemo(() => bang(7, { nhip: 60, co: 300, lech: LECH[lech], doi: DOI[doi] }), [lech, doi]);
  const lenh = ds.filter((x) => x.kl === 300), d = daiDong(lenh.map((x) => x.t), 60), bat = BAT[doi][lech], q = quet(ds);
  const dat = bat / SO_BANG < DAT;
  const doiCach = (patch) => {
    const k = { lech, doi, ...patch }, khoa = `${k.doi}-${k.lech}`, moi = thu.includes(khoa) ? thu : [...thu, khoa];
    keep({ ...k, thu: moi });
    if (moi.length >= 4 && moi.some((t) => { const [a, b] = t.split('-'); return BAT[a][b] / SO_BANG < DAT; })) unlock();
  };
  return (
    <>
      <div class="lead b23-cach">
        <h2>Đổi vai: giờ bạn là người gom</h2>
        <p>Bạn cần mua 18.000 cổ phiếu trong một giờ bằng 60 lệnh, và thuật toán sniffing lúc nãy đang quét. Hãy đưa tỷ lệ bị phát hiện xuống dưới 15% mà giờ đặt lệnh vẫn sát lịch nhất có thể.</p>
      </div>
      <div class="board">
        <div class="board-head"><h3>Cách đặt lệnh của bạn</h3><span>Chạy trên {SO_BANG} giờ mô phỏng</span></div>
        <div class="controls">
          <Segments label="Giờ đặt lệch ngẫu nhiên (giây)" value={lech} options={TEN_LECH} onChange={(x) => doiCach({ lech: x })} />
          <Segments label="Số cổ phiếu mỗi lệnh" value={doi} options={TEN_DOI} onChange={(x) => doiCach({ doi: x })} />
        </div>
        <div class="stats">
          <Stat label="Bị phát hiện" value={`${bat} trên ${SO_BANG}`} note={`${pct(bat / SO_BANG)} số giờ mô phỏng`} />
          <Stat label="Báo nhầm sẵn có" value={`${OAN} trên ${SO_BANG}`} note="không có ai gom mà vẫn báo có" />
          <Stat label="Giờ trong hình" value={q.z > NGUONG ? 'bị lộ' : 'không lộ'} note={`dải đông nhất ${d.dem} lệnh`} />
          <Stat label="Lệch giờ nhiều nhất" value={`${num(LECH[lech] * 60)} giây`} note="so với lịch mỗi phút một lệnh" />
        </div>
        <figure class="solo">
          <figcaption>Các lệnh 300 cổ phiếu trong một giờ mô phỏng, chu kỳ 60 giây. Chấm vàng là lệnh của bạn.</figcaption>
          <HinhGap cao={240} lenh={lenh} P={60} hien label={`${lenh.filter((x) => x.len).length} lệnh 300 cổ phiếu là của bạn, dải đông nhất có ${d.dem} lệnh.`} />
        </figure>
        {!unlocked && <p class="hint" role="status">{dat ? 'Đã xuống dưới 15%. Bạn thử lệch ít hơn xem có còn đủ kín không.' : `Vẫn còn dễ bị phát hiện. Bạn đã thử ${thu.length} cách.`} Phần giải thích sẽ mở khi bạn thử ít nhất bốn cách, trong đó có một cách dưới 15%.</p>}
        {unlocked && (
          <div class="verdict">
            <p>Nếu chỉ đổi cỡ lệnh mà giữ đúng nhịp, bạn vẫn bị phát hiện trong {pct(BAT[2][0] / SO_BANG)} số giờ mô phỏng. Nếu lệnh nào cũng giữ 300 cổ phiếu và chỉ lệch giờ tối đa 3 giây thì bị phát hiện ở cả {BAT[0][1]} giờ. Lệch tối đa 6 giây và đổi cỡ lệnh từ 200 tới 400 thì còn {pct(BAT[1][2] / SO_BANG)}, mà ngay cả khi không có ai gom, thuật toán cũng đã báo nhầm {pct(OAN / SO_BANG)}.</p>
            <div class="actions"><button type="button" class="btn led solid" onClick={read}>Xem giải thích</button></div>
          </div>
        )}
        <TableView title={`Xem số giờ bị phát hiện trên ${SO_BANG}, theo từng cách`} head={['Lệch giờ', 'Cỡ lệnh', 'Bị phát hiện']}
          rows={(unlocked ? DOI.flatMap((a) => LECH.map((_, b) => [a, b])) : thu.map((t) => t.split('-').map(Number))).map(([a, b]) => [`${TEN_LECH[b].ten} giây`, TEN_DOI[a].ten, num(BAT[a][b])])} />
      </div>
    </>
  );
}

function DieuTra(p) {
  const play = p.play ?? {}, q = { ...p, play };
  return (
    <>
      <div class="lead">
        <h2>Mã thứ nhất: có ai đang gom không?</h2>
        <p>Nếu có, người đó đã chia 18.000 cổ phiếu thành nhiều lệnh nhỏ. Còn nếu không thì đây chỉ là những lệnh mua bán bình thường.</p>
      </div>
      <Bang1 {...q} />
      {play.b1 && <Bang2 {...q} />}
      {play.b2 && <DoiVai {...q} />}
      {!p.unlocked && !play.b2 && <p class="fine">Bạn còn {play.b1 ? 'mã thứ hai và một lượt đổi vai' : 'mã này, một mã nữa và một lượt đổi vai'} trước khi tới phần giải thích.</p>}
      <p class="fine">{play.b1 ? 'Giá ở đây chạy ngẫu nhiên và không bị người gom tác động.' : 'Giá và lệnh ở đây là mô phỏng.'} Thuật toán sniffing trong bài được viết cho đơn giản, còn loại dùng ngoài đời có thể tinh hơn nhiều.</p>
    </>
  );
}

const SAY = { lon: 'ở những lệnh thật lớn', gia: 'ở giá, vì giá phải nhích lên đều', nhip: 'ở một cỡ lệnh lặp lại cách đều nhau', khong: 'không lộ ở đâu cả' };
const MO_DAU = {
  lon: 'Lệnh lớn thì ai cũng thấy ngay, nên người gom luôn tránh.',
  gia: 'Chỉ khi mua dồn dập thì giá mới nhích lên, nên họ chia nhỏ lệnh.',
  nhip: 'Bạn đoán đúng.',
  khong: 'Đọc từng dòng thì đúng là không thấy gì.',
};

export default function Bai23() {
  return (
    <LessonShell id={23}
      intro={
        <div class="prose">
          <p>Bạn đang mở lịch sử <Term k="khoplenh">khớp lệnh</Term> trong một giờ của một cổ phiếu, gần một nghìn dòng. Có tin đồn là một tổ chức đang âm thầm gom 18.000 cổ phiếu bằng nhiều lệnh nhỏ, nhưng cũng có thể chỉ là tin đồn.</p>
          <p>Nếu tin đúng và bạn nhận ra sớm, bạn có thể mua theo trước khi giá lên. Bạn chỉ kịp xem kỹ một chỗ.</p>
        </div>
      }
      slip={{
        title: 'Người gom sẽ lộ ra ở đâu trước?',
        options: [
          { id: 'lon', text: 'Ở những lệnh thật lớn, vì họ cần mua nhiều' },
          { id: 'gia', text: 'Ở giá, vì có người gom thì giá phải nhích lên đều' },
          { id: 'nhip', text: 'Ở một cỡ lệnh vừa phải, lặp lại cách đều nhau' },
          { id: 'khong', text: 'Không lộ ở đâu, vì lệnh nhỏ lẫn hết vào đám đông' },
        ],
        say: (g) => SAY[g],
      }}
      sim={(p) => <DieuTra {...p} />}
      canh={(p) => <Canh {...p} />}
      explain={(g) => (
        <>
          <p>{MO_DAU[g]} Thuật toán đặt lệnh đều nhịp để lại một cột chấm thẳng, còn đặt tay thì không ai đều như vậy.</p>
          <p>Đó là <Term k="truyvet">sniffing</Term>: tìm pattern lặp lại dày hơn hẳn mức ngẫu nhiên, rồi chờ nó lặp tiếp mới tin (<Page n="70" />). Quét đủ nhiều thì lúc nào cũng có một nhịp trông đáng ngờ, như ở mã thứ hai.</p>
          <p>Mỗi loại để lại dấu vết riêng (<Page n="70–71" />). <Term k="twap">TWAP</Term> đặt lệnh cách đều nhau. <Term k="chelenh">Chia nhỏ lệnh</Term> tạo ra nhiều lệnh khớp trong chưa tới một giây. <Term k="taolap">Market making</Term> luôn đặt sẵn lệnh ở <Term k="giacho">bid và ask</Term> tốt nhất. <Term k="quantinh">Price momentum</Term> gây <Term k="truotgia">slippage</Term> lớn, lặp lại nhiều ngày.</p>
          <p>Thấy tổ chức đang gom, bạn có thể mua theo một lượng vừa phải, rồi cân nhắc chốt lời khi giá chạy quá nhanh hoặc dấu vết biến mất. Gặp market making, sách gợi ý dùng price momentum đúng lúc. Gặp price momentum thì <Term k="luotsong">scalping</Term> quanh chỗ họ hay vào lệnh (<Page n="71–72" />).</p>
          <p>Muốn khó bị phát hiện thì đặt lệnh ngẫu nhiên hơn, như các <Term k="tanghinh">stealth algorithm</Term> (<Page n="72" />).</p>
        </>
      )}
      questions={ND.cauHoi}
      legacy={
        <p>Thuật toán của bạn cũng để lại dấu vết. Với luật kiểu “giá cắt lên <Term k="sma">SMA</Term> thì mua ngay”, ai tính lại cũng biết đúng giây bạn đặt lệnh. Tới bước 8, bạn nhớ cho giờ đặt và cỡ lệnh xê dịch ngẫu nhiên một chút.</p>
      }
    />
  );
}
