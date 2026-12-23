// Text used by the simulation: four questions, four deals, the answers, and the names of the delays. Keys must match mo-phong.js.
export const TEN_HOI = {
  phi: 'What does the whole round trip cost?',
  gio: 'How long after buying can we sell?',
  ban: 'Can we really sell on the expensive side?',
  tien: 'Once it’s sold, does the money come back so we can go again?',
};
export const CHU_HO = {
  btc: { ten: 'Bitcoin, South Korea and the US', y: 'One bitcoin costs 100 on a US exchange and 150 on a South Korean one, both in the same currency.' },
  'hai-san': { ten: 'A stock listed in two places', y: 'The same stock trades at $100.0 in New York and $100.5 in London, both converted to dollars.' },
  cao: { ten: 'VN30 futures above the basket', y: 'VN30 futures are at 1,254 points and the basket of 30 stocks is at 1,250. On the expiry date the two prices have to meet.' },
  thap: { ten: 'VN30 futures below the basket', y: 'On another day, VN30 futures are at 1,240 points and the basket of 30 stocks is at 1,250. On the expiry date the two prices have to meet.' },
};
export const TRA_LOI = {
  btc: { phi: 'About 0.5% for both exchanges and the coin transfer. That’s tiny next to a gap of 50%.', gio: 'Sending the coins to South Korea takes about an hour. The price can move in that time, but 50% leaves a lot of room.', ban: 'Yes. Plenty of people in South Korea want to buy.', tien: 'No. You’re paid in won, in a South Korean account, and moving money out of the country is restricted.' },
  'hai-san': { phi: 'About 0.3% for buying and selling together.', gio: 'Both exchanges are open right now. The system sends the two orders one second apart.', ban: 'Yes. You already hold some of this stock in both places.', tien: 'Yes. At the end of the day you move shares and cash between the two places to even things out.' },
  cao: { phi: 'About 0.375%: 0.35% for the basket of stocks and 0.025% for the futures.', gio: 'The system buys all 30 stocks and sells the futures within a minute.', ban: 'Yes. You can sell futures at any time without owning anything first.', tien: 'Yes. After the futures expire, you sell the basket and the cash comes in.' },
  thap: { phi: 'About 0.375%: 0.35% for the basket of stocks and 0.025% for the futures.', gio: 'Buying the futures takes a few seconds.', ban: 'No. The expensive side is the basket of 30 stocks. You don’t own it, and short selling stocks isn’t possible in Vietnam yet.', tien: 'Yes, if you can do both the buying and the selling.' },
};
export const TEN_TRE = { 1: '1 second', 60: '1 minute', 300: '5 minutes', 600: '10 minutes', 3600: '1 hour', 21600: '6 hours', 86400: '1 day' };
