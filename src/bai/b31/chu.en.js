// Text shown in the simulation. Same shape as chu.js.
// The four grades of the correlation table on p. 108 of the Vietnamese edition, lowest first. The English edition doesn’t have this table.
export const XEP_LOAI = ['poor', 'acceptable', 'good', 'excellent'];

export const MA_THAT = `def position(lookback, threshold, entry_time, session):
    coin = random.Random(f"{lookback}/{threshold}/{entry_time}/{session}")
    return coin.choice([1, -1])   # 1 means buy, -1 means sell`;
