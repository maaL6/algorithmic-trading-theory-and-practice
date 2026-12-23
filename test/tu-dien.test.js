// Từ điển: tìm ra đúng từ khi gõ kiểu nào cũng được, và không có hai mục trùng tên.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TERMS } from '../src/data/thuat-ngu.js';
import { chuanBi, timTu } from '../src/core/tim-tu.js';

const EN = globalThis.__CHIN_EN__ === true;
const DS = chuanBi(Object.entries(TERMS).map(([k, [ten, nghia]]) => ({ k, ten, nghia })).sort((a, b) => a.ten.localeCompare(b.ten)), !EN);
const dau = (go) => timTu(DS, go)[0]?.k, co = (go, k) => timTu(DS, go).some((x) => x.k === k);

test('Từ điển: gạch nối, khoảng trắng, hoa thường và dấu tiếng Việt đều như nhau', () => {
  for (const [go, k] of [['stop loss', 'catlo'], ['STOP-LOSS', 'catlo'], ['stoploss', 'catlo'], ['take profit', 'chotloi'], ['look ahead', 'nhintruoc'], ['look-ahead', 'nhintruoc'], ['volatility', 'dolechchuan'], ['mid price', 'giagiua'],
    ['phantom', 'phantomfill'], ['touch rule', 'touchrule'], ['lookback', 'lookback'], ['front running', 'frontrunning'], ['forex', 'forex'], ['VND', 'vnd'], ['desk', 'desk'], ['online monitoring', 'giamsat']]) assert.equal(dau(go), k, go);
  for (const go of ['in sample', 'in-sample', 'out of sample', 'out-of-sample']) assert.ok(co(go, 'trongmau'), go);
  if (!EN) for (const [go, k] of [['truot gia', 'truotgia'], ['trượt giá', 'truotgia'], ['ky quy', 'kyquy'], ['vi the', 'vithe'], ['do lech chuan', 'dolechchuan']]) assert.ok(co(go, k), go);
});

test('Từ điển: gõ đúng chữ viết tắt thì mục đó đứng đầu, gõ ngắn chỉ tính đầu từ', () => {
  for (const [go, k] of [['LO', 'lenhlo'], ['sma', 'sma'], ['MDD', 'mdd'], ['HFT', 'tansuatcao'], ['M&A', 'sapnhap'], ['p/e', 'pe'], ['T+0', 't0'], ['api', 'api'], ['ATO', 'ato']]) assert.equal(dau(go), k, go);
  for (const go of ['LO', 'SMA', 'ATC']) for (const x of timTu(DS, go)) assert.ok(` ${x.tim} ${x.ca}`.includes(` ${go.toLowerCase()}`), `${go}: ${x.ten}`);
  assert.deepEqual(timTu(DS, 'zzzz'), []);
  assert.equal(timTu(DS, ' - ').length, DS.length);
});

test('Từ điển: mỗi tên chỉ có một mục', () => {
  const ten = DS.map((x) => x.tim);
  assert.deepEqual(ten.filter((x, i) => ten.indexOf(x) !== i), []);
});
