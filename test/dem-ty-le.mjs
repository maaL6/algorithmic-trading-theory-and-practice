// Đếm trên n thị trường cùng kiểu: bao nhiêu bàn gãy ở bước 4 và bước 6 theo từng cách chỉnh. Mỗi giả thuyết một luồng.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import * as B from '../src/sim/ban.js';
export async function demTyLe(n) {
  const r = await Promise.all(Object.keys(B.GIA_THUYET).map((gt) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: { gt, n } }); w.on('message', ok); w.on('error', no); })));
  return { thiTruong: n, ...Object.fromEntries(r) };
}
if (!isMainThread && workerData?.gt) {
  const { gt, n } = workerData, out = { hong4: 0 };
  for (let seed = 1; seed <= n; seed++) {
    const o = B.banDoNhiet(seed, { giaThuyet: gt }), v = B.oVung(o), p = B.oDinh(o);
    for (const [k, q] of Object.entries({ vung: { i: v[0], j: v[1] }, dinh: { i: p[0], j: p[1] }, thu: { nhom: 5 }, muoi: { nhom: 10 } })) {
      const r = B.chayBan(seed, { giaThuyet: gt, ...q }, 6), c = (out[k] ??= { toi6: 0, hong6: 0 });
      if (k === 'vung' && r.hong === 4) out.hong4++;
      if (r.buoc[6]) { c.toi6++; if (r.hong === 6) c.hong6++; }
    }
  }
  parentPort.postMessage([gt, out]);
}
