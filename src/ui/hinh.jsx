// Hình và bảng dùng chung trên bảng điện: cột, bản đồ nhiệt, xếp thẻ, nhật ký.
import { useEffect, useRef, useState } from 'preact/hooks';
import { useWidth } from '../core/app.jsx';
import { Rich } from './bits.jsx';
import { EN } from '../core/lang.js';

// Cột ngang. rows: [{ id, ten, v, tone, note }]. Có số âm thì vẽ hai phía của mốc 0. tien: cột đã mọc bao nhiêu phần, từ 0 tới 1; số ghi bên cạnh luôn là số cuối.
export function Bars({ rows, fmt = String, label, max, tien = 1 }) {
  const hi = max ?? Math.max(1e-9, ...rows.map((r) => Math.abs(r.v)));
  const am = rows.some((r) => r.v < 0);
  return (
    <ul class={`bars ${am ? 'two-way' : ''}`} aria-label={label}>
      {rows.map((r) => {
        const w = Math.min(100, (Math.abs(r.v) / hi) * 100) * tien;
        return (
          <li key={r.id ?? r.ten}>
            <span class="bar-name">{r.ten}{r.note && <small>{r.note}</small>}</span>
            <span class="bar-track" aria-hidden="true"><i class={`${r.tone ?? 'white'} ${r.v < 0 ? 'neg' : ''}`} style={{ width: `${am ? w / 2 : w}%` }} /></span>
            <span class={`bar-value ${r.tone ?? ''}`}>{fmt(r.v)}</span>
          </li>
        );
      })}
    </ul>
  );
}

// Bản đồ nhiệt: cells[hàng][cột] = số hoặc null (chưa mở). Một màu, đậm dần theo giá trị. Bấm ô để chọn.
export function HeatMap({ cells, rowNames, colNames, rowTitle, colTitle, fmt = String, picked, onPick, label, lo, hi, marks = {} }) {
  const [at, setAt] = useState(null);
  const [ref, w] = useWidth();
  const flat = cells.flat().filter((x) => x !== null && Number.isFinite(x));
  const a = lo ?? Math.min(...flat), b = hi ?? Math.max(...flat);
  const f = (v) => Math.max(0, Math.min(1, (v - a) / (b - a || 1)));
  const key = (e) => {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const [i, j] = e.currentTarget.dataset.o.split('-').map(Number);
    e.currentTarget.closest('.heat').querySelector(`[data-o="${i + d[0]}-${j + d[1]}"]`)?.focus();
  };
  const show = at ?? picked;
  return (
    <div class="heat-wrap" ref={ref}>
      <p class="heat-read" aria-live="off">{show && cells[show[0]]?.[show[1]] != null ? <>{rowTitle} {rowNames[show[0]]}, {colTitle} {colNames[show[1]]}: <b>{fmt(cells[show[0]][show[1]])}</b></> : EN ? 'Hover over or tap a cell to see its value.' : 'Rê chuột hoặc chạm vào ô để xem số.'}</p>
      <div class="heat" role="group" aria-label={label} style={{ gridTemplateColumns: `auto repeat(${colNames.length}, minmax(0, 1fr))`, maxWidth: w > 700 ? 700 : undefined }} onPointerLeave={() => setAt(null)}>
        <span class="heat-corner">{rowTitle}</span>
        {colNames.map((c) => <span key={c} class="heat-col">{c}</span>)}
        {cells.map((r, i) => [
          <span key={`r${i}`} class="heat-row">{rowNames[i]}</span>,
          ...r.map((v, j) => {
            const on = picked && picked[0] === i && picked[1] === j;
            return <button key={`${i}-${j}`} type="button" data-o={`${i}-${j}`} class={`heat-cell ${on ? 'on' : ''} ${v === null ? 'kin' : ''} ${marks[`${i}-${j}`] ?? ''}`} style={v === null ? undefined : { '--f': f(v).toFixed(3) }}
              tabIndex={(picked ? on : i === 0 && j === 0) ? 0 : -1} aria-pressed={on} aria-label={`${rowTitle} ${rowNames[i]}, ${colTitle} ${colNames[j]}: ${v === null ? (EN ? 'not opened' : 'chưa mở') : fmt(v)}`}
              onPointerEnter={() => setAt([i, j])} onFocus={() => setAt([i, j])} onKeyDown={key} onClick={() => { setAt([i, j]); onPick?.(i, j); }} />;
          }),
        ])}
      </div>
      <p class="heat-legend" aria-hidden="true"><span>{fmt(a)}</span><i /><span>{fmt(b)}</span><em>{EN ? `${colTitle} across` : `${colTitle}: theo cột`}</em></p>
    </div>
  );
}

// Xếp thẻ vào nhóm bằng cách bấm, không cần kéo, nên dùng được bằng ngón tay và bàn phím. Thẻ đang xếp luôn nằm phía trên các nhóm.
// Trên điện thoại, trong lúc xếp chỉ hiện một thẻ và tên các nhóm, để đọc và chọn trên cùng một màn hình (xem .dang-xep trong bai.css).
// the: [{ id, chu }], nhom: [{ id, ten, y }], xep: { idThe: idNhom }, dung: { idThe: idNhom } khi đã chấm.
// loi: { idThe: lời giải }. Có truyền loi thì chỉ thẻ có lời giải mới nói nhóm đúng, để bài 37 cho làm lại trước khi lộ đáp án.
export function XepThe({ the, nhom, xep, onXep, dung, loi, khoa }) {
  const [cam, setCam] = useState(null), [vua, setVua] = useState(null); // cam: thẻ bạn tự chọn. vua: thẻ vừa xếp xong.
  const khung = useRef(null), oThe = useRef(null);
  const dang = khoa ? null : cam ?? the.find((t) => !xep[t.id])?.id ?? null;
  const bo = (n) => { if (!dang) return; onXep(dang, n); setVua(dang); setCam(null); };
  // Lấy lại một thẻ đã xếp thì thẻ chuyển lên trên, nên phải đưa mắt và bàn phím theo nó.
  useEffect(() => {
    if (!cam || !xep[cam]) return;
    khung.current?.scrollIntoView({ block: 'nearest' }); oThe.current?.focus({ preventScroll: true }); oThe.current?.scrollIntoView({ block: 'nearest' });
  }, [cam]);
  const The = (t) => {
    const g = dung ? (xep[t.id] === dung[t.id] ? 'dung' : 'sai') : '';
    return (
      <li key={t.id} class={dang === t.id ? 'dang' : ''}>
        <button type="button" ref={dang === t.id ? oThe : undefined} class={`the ${dang === t.id ? 'dang' : ''} ${g}`} aria-pressed={dang === t.id} disabled={khoa} onClick={() => setCam(t.id)}>
          {dung && <span class="q-mark" aria-hidden="true">{g === 'dung' ? '✓' : '✕'}</span>}<span><Chu text={t.chu} /></span></button>
        {dung && (loi ? loi[t.id] : g === 'sai') && <p class="the-loi">{g === 'sai' && <b>{EN ? 'Should be' : 'Đúng ra'}: {nhom.find((n) => n.id === dung[t.id]).ten}. </b>}{loi?.[t.id]}</p>}
      </li>
    );
  };
  const con = the.filter((t) => !xep[t.id] || t.id === dang), so = the.findIndex((t) => t.id === dang) + 1;
  return (
    <div class={`xep ${dang ? 'dang-xep' : ''}`} ref={khung}>
      {con.length > 0 && <div class="xep-con"><p class="hint">{EN ? `Card ${so} of ${the.length}. Which group does the card with the thick border belong in?` : `Thẻ ${so} trên ${the.length}. Bạn xếp thẻ có viền đậm vào nhóm nào?`}</p><ul>{con.map(The)}</ul></div>}
      <div class="xep-nhom">
        {nhom.map((n) => {
          const trong = the.filter((t) => xep[t.id] === n.id && t.id !== dang);
          return (
            <section key={n.id} aria-label={n.ten}>
              <button type="button" class="nhom-nut" disabled={khoa || !dang} onClick={() => bo(n.id)}><b>{n.ten}</b>{n.y && <span>{n.y}</span>}{trong.length > 0 && <em>{EN ? `${trong.length} ${trong.length === 1 ? 'card' : 'cards'}` : `${trong.length} thẻ`}</em>}</button>
              <ul>{trong.map(The)}</ul>
            </section>
          );
        })}
      </div>
      {dang && vua && vua !== dang && <button type="button" class="xep-lui" onClick={() => setCam(vua)}>{EN ? 'Go back to the last card' : 'Xếp lại thẻ vừa rồi'}</button>}
    </div>
  );
}
// Trong nút không được lồng nút, nên thuật ngữ trên thẻ chỉ hiện chữ.
const Chu = ({ text }) => <>{text.replace(/\[\[(\w+)\|([^\]]+)\]\]/g, '$2')}</>;

// Nhật ký hoặc bảng dữ liệu có thể bấm từng dòng. cot: ['Giờ', 'Giá'], dong: [{ id, o: ['09:01', '1.250'], tone, nhan }]
export function NhatKy({ cot, dong, onPick, picked = [], label, cao }) {
  return (
    <div class="nhat-ky" style={cao ? { maxHeight: cao } : undefined} tabIndex={cao ? 0 : undefined} role="region" aria-label={label}>
      <table>
        <thead><tr>{onPick && <th scope="col"><span class="sr">{EN ? 'Select' : 'Chọn'}</span></th>}{cot.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {dong.map((d) => {
            const on = picked.includes(d.id);
            return (
              <tr key={d.id} class={`${on ? 'on' : ''} ${d.tone ?? ''} ${onPick ? 'bam' : ''}`} onClick={onPick ? () => onPick(d.id) : undefined}>
                {onPick && <td><button type="button" class="dong-nut" aria-pressed={on} aria-label={`${EN ? 'Select row' : 'Chọn dòng'} ${d.o[0]}`} onClick={(e) => { e.stopPropagation(); onPick(d.id); }}>{on ? '✓' : ''}</button></td>}
                {d.o.map((x, i) => <td key={i}>{x}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export { Rich };
