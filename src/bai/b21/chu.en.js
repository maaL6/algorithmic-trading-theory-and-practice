// What the grid does at each move, shown after “price 1,730:”. Same keys as chu.js.
export const VIEC = {
  ban: (sl, bac) => `the grid sells ${sl} more ${sl === 1 ? 'contract' : 'contracts'} at level ${bac}`,
  mua: (bac) => `the grid buys back the contract it sold at level ${bac} and takes the profit`,
  het: 'the grid has no levels left to sell at, but the loss keeps growing',
  dong: (hd) => `all ${hd} contracts are closed and the grid is off`,
  dung: 'the grid is off',
};
