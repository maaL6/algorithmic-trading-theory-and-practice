// An invented scenario. The groups and people are made up, with names borrowed from folk tales. so: which of the book’s seven signs a line shows.
// dang: suspicious but not one of the seven signs, so flagging it doesn’t count as a mistake. Same ids as ho-so.js.
export const DAU_HIEU = [
  { so: 1, ten: 'Claims a 100% win rate', trang: '196', y: 'Everyone who really trades loses some of the time.' },
  { so: 2, ten: 'Won’t show a full statement', trang: '196', y: 'They only show off a few winning trades.', cau: 'saoke' },
  { so: 3, ten: 'Announces trades after the price has moved', trang: '196–197', y: 'The price in the alert is already gone.' },
  { so: 4, ten: 'Posts nonstop, and it’s always a win', trang: '198', y: 'They want you to feel that money is always coming in.' },
  { so: 5, ten: 'Private group, fees, offers to trade for you', trang: '198', y: 'This is where you lose your money. The book estimates that 95% of the accounts in private groups are fake.' },
  { so: 6, ten: 'Attacks people who ask hard questions', trang: '198', y: 'Side accounts join in to look like a majority.', cau: 'tre' },
  { so: 7, ten: 'Dodges questions about code', trang: '198–199', y: 'Someone who really wrote the bot could answer this in a minute.', cau: 'code' },
];

export const CHAT = [
  { id: 'm1', gio: '9:14', ai: 'Master Cuoi', chu: 'SHORTED at 1,699.3! Already up 5 points. The bot got in before the whole market did.', so: 3 },
  { id: 'm2', gio: '9:20', ai: 'Tam', chu: 'Hi, what time does the afternoon session open?', loi: 'This is a normal question from a beginner.' },
  { id: 'm3', gio: '9:41', ai: 'Master Cuoi', chu: '23 out of 23 trades won this week. The bot hasn’t lost a single one since I started this group.', so: 1 },
  { id: 'm4', gio: '10:30', ai: 'Master Cuoi', chu: '9:45, in profit. 10:00, still in profit. 10:15, still in profit. 10:30, new trade, in profit again! Money comes in every 15 minutes, so keep your notifications on.', so: 4 },
  { id: 'm5', gio: '10:52', ai: 'Thach Sanh', chu: 'I got in late today and lost 2 points. Feeling pretty down.', loi: 'Someone being honest about a loss. They aren’t selling anything, and they may be a victim too.' },
  { id: 'm6', gio: '11:05', ai: 'Master Cuoi', chu: 'Only 3 spots left in the VIP room. Message me to join the private group, 3 million VND a month. Too busy? Hand me 200 million or more and I’ll trade it for you.', so: 5 },
  { id: 'm7', gio: '11:12', ai: 'Tam', chu: 'My app was a bit slow this morning. Anyone else?', loi: 'This is an everyday technical problem.' },
];

export const LUOT = 4;
export const CAU = {
  ai: { hoi: 'What technology does your bot use?', dap: [{ id: 'a-ai', ai: 'Master Cuoi', chu: 'AI, machine learning, neural networks, market sentiment. It’s got everything!', loi: 'Suspicious, because these words are often used to lure beginners (p. 196). But anyone can use impressive words, so the book doesn’t count this among the seven signs.', dang: true }] },
  saoke: { hoi: 'Could I see last month’s full account statement?', dap: [{ id: 'a-saoke', ai: 'Master Cuoi', chu: 'My statement is confidential. Have a look at these three winning trades for now.', so: 2 }] },
  lai: { hoi: 'How much can I make in a month?', dap: [{ id: 'a-lai', ai: 'Master Cuoi', chu: 'Stick with me and you’ll double your money. The bot already cuts out all the risk, so don’t worry.', loi: 'Very suspicious. Every scam of this kind promises quick money without any risk (p. 199), although the book doesn’t list it as a separate sign.', dang: true }] },
  tre: { hoi: 'Why do the alerts always come after the price has moved?', dap: [{ id: 'a-tre', ai: 'Master Cuoi', chu: 'No money, and still picking holes. People like you never get anywhere in life.', so: 6 }, { id: 'a-tre2', ai: 'So Dua', chu: 'If you don’t believe him, leave the group and stop bothering the Master!', so: 6 }] },
  anh: { hoi: 'Do you have screenshots of your winning trades?', dap: [{ id: 'a-anh', ai: 'Master Cuoi', chu: 'Here, five from this morning, all of them green.', loi: 'Suspicious, because they’re all winners. But if you ask for pretty screenshots, that’s what you get. Ask for the full statement and you’ll see them dodge.', dang: true }] },
  code: { hoi: 'Does the bot use the candle’s closing price or the live price for its signals? Could I see that function?', dap: [{ id: 'a-code', ai: 'Master Cuoi', chu: 'It’s a proprietary algorithm. You wouldn’t understand it anyway.', so: 7 }] },
};
export const DONG = [...CHAT, ...Object.values(CAU).flatMap((c) => c.dap)];
export const dongHien = (hoi) => [...CHAT, ...hoi.flatMap((k) => CAU[k].dap)];
export const timDuoc = (danh) => [...new Set(DONG.filter((d) => d.so && danh.includes(d.id)).map((d) => d.so))].sort();
export const batNham = (danh) => DONG.filter((d) => !d.so && !d.dang && danh.includes(d.id)).length;

export const BOM = [
  { ai: 'Bom', chu: 'I lost 4.2 million VND in November. The full statement is attached: 61 trades, 29 of them losers.' },
  { ai: 'Bom', chu: 'This notebook is about writing code. I don’t post buy or sell calls, because I’m not licensed to give advice.' },
  { ai: 'Cam', chu: 'Your backtest fills the order at the same closing price that gave the signal. That’s look-ahead bias.' },
  { ai: 'Bom', chu: 'You’re right. I’ve fixed it, and the backtest profit dropped by half. The new version is up.' },
  { ai: 'Cam', chu: 'Could I send you 200 million to trade for me?' },
  { ai: 'Bom', chu: 'Sorry, no. If you want someone to manage your money, look for a licensed fund management company.' },
];
