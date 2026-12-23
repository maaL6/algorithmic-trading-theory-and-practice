// Đổi thứ tiếng mà không mất chỗ đang đọc. Hai bản cùng cấu trúc nhưng chữ dài ngắn khác nhau, nên không nhớ số pixel
// mà nhớ khối nào đang nằm ở một phần ba màn hình, và đang ở khoảng nào của khối đó.
const KHOA = 'chin.cho-doc', VACH = 1 / 3;
const goc = () => document.getElementById('noi-dung');

export function ghiCho(route) {
  try {
    if (scrollY < 60) return sessionStorage.removeItem(KHOA);
    const y = innerHeight * VACH, duong = [];
    let el = goc();
    // Đi xuống tối đa bốn tầng: bài, chặng, khối trong chặng, đoạn văn. Sâu hơn thì hai thứ tiếng dễ khác nhau.
    while (duong.length < 4) {
      const con = [...el.children], i = con.findIndex((x) => { const r = x.getBoundingClientRect(); return r.height > 0 && r.top <= y && r.bottom > y; });
      if (i < 0 || !(con[i] instanceof HTMLElement)) break;
      duong.push([i, con[i].tagName]); el = con[i];
    }
    const r = el.getBoundingClientRect();
    sessionStorage.setItem(KHOA, JSON.stringify({ route, duong, phan: (y - r.top) / r.height }));
  } catch { /* trình duyệt chặn lưu thì về đầu trang như cũ */ }
}

export function veCho(route) {
  let cho = null;
  try { cho = JSON.parse(sessionStorage.getItem(KHOA)); sessionStorage.removeItem(KHOA); } catch { /* như trên */ }
  if (!cho || cho.route !== route || !Array.isArray(cho.duong)) return undefined;
  const toi = () => {
    let el = goc(), het = true;
    for (const [i, the] of cho.duong) { const con = el.children[i]; if (con?.tagName !== the) { het = false; break; } el = con; }
    const r = el.getBoundingClientRect();
    scrollTo(0, Math.max(0, scrollY + r.top + r.height * (het ? cho.phan : 0) - innerHeight * VACH));
  };
  toi();
  // Biểu đồ và font xong sau nên trang còn dài ra: canh lại trong một giây rưỡi đầu, trừ khi người học đã tự cuộn.
  const ro = new ResizeObserver(() => requestAnimationFrame(toi)), thoi = () => { ro.disconnect(); clearTimeout(hen); TAY.forEach((x) => removeEventListener(x, thoi)); };
  const TAY = ['wheel', 'touchstart', 'keydown', 'pointerdown'], hen = setTimeout(thoi, 1500);
  ro.observe(goc());
  TAY.forEach((x) => addEventListener(x, thoi, { passive: true }));
  return thoi;
}
