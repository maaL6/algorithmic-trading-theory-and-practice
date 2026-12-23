import { useEffect, useId, useRef, useState } from 'preact/hooks';
import { TERMS } from '../data/thuat-ngu.js';
import { HIEN_NAY } from '../data/hien-nay.js';
import { giuTrang, trang } from '../data/lessons.js';
import { EN } from '../core/lang.js';

// Thuật ngữ có giải thích: bấm vào chữ gạch chân để mở.
// Trên điện thoại ô giải thích hay che từ kế bên, nên chạm vào chính nó cũng đóng.
export function Term({ k, children }) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const root = useRef(null), note = useRef(null);
  const id = useId();
  const [title, text] = TERMS[k];
  // Dùng span thay cho button: button luôn là một khối riêng nên dấu phẩy đứng sau có thể rớt xuống đầu dòng dưới.
  const chu = children ?? title, dai = typeof chu === 'string' && chu.length > 26;
  const bam = () => { setShift(0); setOpen(!open); };
  useEffect(() => {
    if (!open) return;
    const r = note.current.getBoundingClientRect();
    const over = r.right - (document.documentElement.clientWidth - 12);
    setShift(over > 0 ? -over : 0);
    const away = (e) => { if (!root.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('pointerdown', away);
    addEventListener('keydown', esc);
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <span class="term" ref={root}>
      <span role="button" tabIndex={0} class={dai ? 'term-word dai' : 'term-word'} aria-expanded={open} aria-controls={id} onClick={bam} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bam(); } }}>{chu}</span>
      {open && <span class="term-note" id={id} ref={note} role="note" onClick={() => setOpen(false)} style={{ transform: `translateX(${shift}px)` }}><b>{title}</b>{text}</span>}
    </span>
  );
}

// Chữ trong file dữ liệu gắn thuật ngữ bằng [[khóa|chữ hiện ra]].
const MARK = /\[\[(\w+)\|([^\]]+)\]\]/;
export const plain = (text) => text.replace(new RegExp(MARK, 'g'), '$2');
export function Rich({ text }) {
  const parts = text.split(MARK);
  return <>{parts.map((p, i) => (i % 3 === 0 ? giuTrang(p) : i % 3 === 1 ? <Term key={i} k={p}>{parts[i + 1]}</Term> : null))}</>;
}

export function Page({ n }) { return <span class="page-ref">{trang(n)}</span>; }

// chuDe: ghi chú này nói về cái gì, hiện thành tiêu đề nhỏ. gon: gập lại, chỉ thấy chủ đề, dùng ở bài lặp lại một ghi chú đã gặp.
export function DataAge({ chuDe, book, page, now, source, href, seen, gon }) {
  const than = (
    <dl class="age">
      {book && <div><dt>{EN ? 'In the book' : 'Theo sách'}</dt><dd>{book} (<Page n={page} />)</dd></div>}
      <div><dt>{EN ? 'Now' : 'Hiện nay'}</dt><dd>{now}{source && <> {EN ? 'Source' : 'Nguồn'}: {href ? <a href={href} target="_blank" rel="noreferrer">{source}</a> : source}, {EN ? 'checked' : 'xem ngày'} {seen}.</>}</dd></div>
    </dl>
  );
  if (gon) return <details class="age-muc"><summary>{chuDe}</summary>{than}</details>;
  return chuDe ? <section class="age-muc"><h3>{chuDe}</h3>{than}</section> : than;
}

// Số liệu có tuổi, lấy từ src/data/hien-nay-*.js theo khóa.
// k là một khóa, hoặc một mảng khóa cùng nói về một câu trong sách (câu đó chỉ in một lần).
export function HienNay({ k, truoc, gon }) {
  if (Array.isArray(k)) return <>{k.map((x, i) => <HienNay key={x} k={x} gon={gon} truoc={i && !gon ? HIEN_NAY[k[i - 1]].sach : null} />)}</>;
  const d = HIEN_NAY[k];
  return <DataAge chuDe={d.chuDe} book={d.sach === truoc ? null : d.sach} page={d.trang} now={d.nay} source={d.nguon} href={d.url} seen={d.xem} gon={gon} />;
}

export function TrangThai({ children }) { return <p role="status" class="status">{children}</p>; }

export function Choices({ legend, options, value, onChange, name, disabled }) {
  return (
    <fieldset class="choices" disabled={disabled}>
      <legend class={legend ? '' : 'sr'}>{legend || (EN ? 'Pick an answer' : 'Chọn một câu trả lời')}</legend>
      {options.map((o) => (
        <label key={o.id} class={value === o.id ? 'choice on' : 'choice'}>
          <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span>{o.text}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function Stat({ label, value, tone, note }) {
  return (
    <div class="stat">
      <span class="stat-label">{label}</span>
      <span class={`stat-value ${tone ?? ''}`}>{value}</span>
      {note && <span class="stat-note">{note}</span>}
    </div>
  );
}

// chu: bảng toàn chữ thì căn trái, bảng số thì căn phải.
export function TableView({ head, rows, title = EN ? 'See the numbers' : 'Xem bảng số', chu }) {
  return (
    <details class={chu ? 'table-view chu' : 'table-view'}>
      <summary>{title}</summary>
      <div class="table-scroll">
        <table>
          <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>))}</tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}
