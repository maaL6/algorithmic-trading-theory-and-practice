// Nhịp chuyển động dùng chung: đồng hồ của cảnh giải thích và các số trượt dần trong phần thử.
// Máy bật “giảm chuyển động” thì mọi thứ ở đây tới đích ngay.
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';

export const giamChuyenDong = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hàm thuần để dựng khung hình theo giây, dùng được cả trong test.
export const doan = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))); // đi được bao nhiêu phần của đoạn từ giây a tới giây b
export const em = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2); // vào chậm, ra chậm
export const ra = (p) => 1 - (1 - p) ** 3; // vào nhanh, ra chậm
export const giua = (a, b, p) => a + (b - a) * p;

// Chạy từ 0 tới 1 mỗi khi khoa đổi, lúc đứng yên là 1. Lần vẽ đầu tiên không chạy.
export function useTien(khoa, ms = 500) {
  const [, ve] = useState(0), r = useRef({ khoa, bat: null });
  if (r.current.khoa !== khoa) r.current = { khoa, bat: giamChuyenDong() ? null : performance.now() };
  const { bat } = r.current, p = bat === null ? 1 : Math.min(1, (performance.now() - bat) / ms);
  if (p === 1) r.current.bat = null;
  useLayoutEffect(() => {
    if (r.current.bat === null) return;
    let id = requestAnimationFrame(function chay() { ve((n) => n + 1); id = requestAnimationFrame(chay); if (r.current.bat === null) cancelAnimationFrame(id); });
    return () => cancelAnimationFrame(id);
  }, [khoa]);
  return p;
}
// Số trượt từ chỗ đang hiện tới dich khi khoa đổi. dich đổi mà khoa không đổi (đang kéo thanh) thì theo ngay.
export function useTron(dich, khoa, ms = 500) {
  const p = useTien(khoa, ms), r = useRef({ khoa, tu: dich, hien: dich });
  if (r.current.khoa !== khoa) r.current = { khoa, tu: r.current.hien, hien: r.current.hien };
  return (r.current.hien = p === 1 ? dich : giua(r.current.tu, dich, em(p)));
}

// Đồng hồ của một cảnh dài `dai` giây. tu: tự chạy một lần khi khung lọt vào màn hình.
export function useCanh(dai, tu) {
  const [giam] = useState(giamChuyenDong), tuChay = tu && !giam;
  const [t, setT] = useState(tuChay ? 0 : dai), [chay, setChay] = useState(false), [den, setDen] = useState(dai);
  const cho = useRef(tuChay), khung = useRef(null);
  useEffect(() => {
    if (!cho.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && cho.current) { cho.current = false; setChay(true); io.disconnect(); } }, { threshold: 0.75 });
    io.observe(khung.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!chay) return;
    let id, truoc = null;
    const buoc = (nay) => {
      const d = truoc === null ? 0 : Math.min(0.1, (nay - truoc) / 1000); // tab bị ẩn thì cảnh đứng lại, không nhảy cóc
      truoc = nay;
      setT((x) => Math.min(den, x + d));
      id = requestAnimationFrame(buoc);
    };
    id = requestAnimationFrame(buoc);
    return () => cancelAnimationFrame(id);
  }, [chay, den]);
  useEffect(() => { if (chay && t >= den) setChay(false); }, [t, chay, den]);
  const dung = () => { cho.current = false; setChay(false); };
  return {
    t, chay, giam, khung,
    bam: () => { if (chay) return dung(); cho.current = false; if (t >= dai) setT(0); setDen(dai); setChay(true); },
    tua: (x) => { dung(); setT(x); },
    doan: (a, b) => { cho.current = false; if (giam) return setT(b); setT(a); setDen(b); setChay(true); }, // chạy riêng một bước rồi dừng
  };
}

// Đang ở bước nào của cảnh: [số thứ tự bước, số giây đã trôi trong bước]. Đúng ranh giới thì vẫn thuộc bước trước, để dừng ở đó đọc được.
export function buocCua(giay, t) {
  let i = 0, dau = 0;
  while (i < giay.length - 1 && t > dau + giay[i]) dau += giay[i++];
  return [i, t - dau];
}
