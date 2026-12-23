// Text used by the simulation: six conditions, six stocks, four moments to buy. Keys must match mo-phong.js.
export const CHU_DK = {
  thang: { ten: 'Time listed', donVi: 'months', loai: 'it hasn’t been listed long enough' },
  von: { ten: 'Free-float value', donVi: 'billion VND', loai: 'its free-float value is too small' },
  gtgd: { ten: 'Value traded per day', donVi: 'billion VND', loai: 'too little value trades each day' },
  kl: { ten: 'Volume per day', donVi: 'thousand shares', loai: 'too few shares trade each day' },
  fol: { ten: 'Foreign room filled', donVi: '%', loai: 'too little of its foreign room is filled' },
  pe: { ten: 'P/E', donVi: 'times', loai: 'its P/E is too high' },
};
export const toiThieu = (x) => `≥${x}`;
export const khoangPE = (x) => `≤${x}`;

export const CHU_MA = {
  nui: { ten: 'Hill', y: 'As a new stock it would fail three rows: 8.6 billion VND and 120,000 shares a day, and a P/E of 30. But it’s already in the index, so the limits are easier: 8 billion, 100,000 shares, and a P/E of up to 42.' },
  bien: { ten: 'Ocean', y: 'The only new stock that meets every condition. The fund will have to buy it.' },
  rung: { ten: 'Forest', y: '9.1 billion VND a day would be enough for a stock already in the index. A new one needs 10 billion.' },
  may: { ten: 'Cloud', y: 'Its free-float value is 1,700 billion VND, and every stock needs at least 2,000 billion.' },
  gio: { ten: 'Wind', y: 'A P/E of 31 is under the cap of 42 for stocks already in the index, but the cap for a new stock is 28.' },
  sao: { ten: 'Star', y: 'Only 76% of its foreign room is filled. A stock already in the index needs at least 80%.' },
};

export const CHU_LUC = {
  som: { ten: 'Right now', khi: 'with 25 days to go' },
  baocao: { ten: 'After the reports', khi: 'with 16 days to go' },
  congbo: { ten: 'After the list', khi: 'with 10 days to go' },
  cungquy: { ten: 'With the fund', khi: 'on the fund’s buying day' },
};
