// Text shown in the simulation. Same keys and same order as chu.js.
export const SU_THAT = {
  khop: 'Filled, only the response got lost',
  cho: 'In the queue, not filled yet',
  chua: 'Never reached the broker',
};
export const KET_CUC = {
  dung: { ten: 'As intended', y: '1 order, and the program knows' },
  doi: { ten: 'Doubled', y: '2 instead of 1' },
  lech: { ten: 'Wrong records', y: 'don’t match the account' },
  lo: { ten: 'Missed', y: 'the order never went out' },
};
// Each case: [what the account really has, what the program thinks it has].
export const CACH = {
  'gui-lai': { ten: 'Resend', kq: { khop: ['2 contracts', '1'], cho: ['2 orders waiting', '1'], chua: ['1 order', '1'] } },
  'huy-gui': { ten: 'Cancel, resend', kq: { khop: ['2 contracts, since a filled order can’t be canceled', '1'], cho: ['1 new order', '1'], chua: ['1 order', '1'] } },
  thoi: { ten: 'Assume no order', kq: { khop: ['1 contract', 'nothing'], cho: ['1 order waiting', 'nothing'], chua: ['nothing', 'nothing'] } },
};
export const TRA_LOI = {
  khop: 'Answer: filled, 1 contract',
  cho: 'Answer: waiting, not filled yet',
  khong: 'Answer: no order with this ID',
  im: 'The question times out too, no answer',
};
export const VIEC = {
  ghi: { ten: 'Record 1 contract held', y: 'and carry on' },
  hoi: { ten: 'Do nothing yet, ask again soon', y: 'alert you if it keeps failing' },
  gui: { ten: 'Send the order again', y: 'with the same request ID' },
  bo: { ten: 'Skip it, wait for the next signal', y: 'as if the order never existed' },
};
