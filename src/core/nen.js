// Nền sáng hay tối. Chưa chọn thì theo máy; bấm nút thì nhớ lựa chọn trên trình duyệt này.
// Đoạn script ngắn trong index.html và vi.html đặt data-nen trước khi vẽ, nên trang không nháy trắng.
import { useEffect, useLayoutEffect, useState } from 'preact/hooks';

export const KHOA_NEN = 'chin.nen';
const may = matchMedia('(prefers-color-scheme: dark)');
const daChon = () => { try { const v = localStorage.getItem(KHOA_NEN); return v === 'toi' || v === 'sang' ? v : null; } catch { return null; } };

function dat(nen) {
  document.documentElement.dataset.nen = nen;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--desk').trim());
}

export function useNen() {
  const [nen, setNen] = useState(() => daChon() ?? (may.matches ? 'toi' : 'sang'));
  useLayoutEffect(() => dat(nen), [nen]); // đổi ngay trong cùng khung hình với cú bấm
  useEffect(() => {
    const theoMay = () => setNen(daChon() ?? (may.matches ? 'toi' : 'sang'));
    const tabKhac = (e) => { if (e.key === KHOA_NEN || e.key === null) theoMay(); };
    may.addEventListener('change', theoMay);
    addEventListener('storage', tabKhac);
    return () => { may.removeEventListener('change', theoMay); removeEventListener('storage', tabKhac); };
  }, []);
  const doi = () => {
    const moi = nen === 'toi' ? 'sang' : 'toi';
    try { localStorage.setItem(KHOA_NEN, moi); } catch { /* trình duyệt chặn lưu thì chỉ đổi cho lần mở này */ }
    setNen(moi);
  };
  return [nen, doi];
}
