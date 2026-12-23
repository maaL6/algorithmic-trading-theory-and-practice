// "What still works in the book", shared by lessons 60 and 62. dong: [{ ten, con, y }]
import './b60.css';

export function ConDung({ dong }) {
  return (
    <div>
      <p><b>What still works in the book</b></p>
      <ul class="b60-con">{dong.map((d) => <li key={d.ten}><b>{d.con ? 'Still good' : 'Changed'}</b><span>{d.ten}<small>{d.y}</small></span></li>)}</ul>
    </div>
  );
}
