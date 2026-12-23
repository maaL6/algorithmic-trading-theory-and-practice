// Ids, capital changes and the right answers must match noi-dung.js: both versions share one saved progress.
// Every round is also a review question, so "text" has to make sense without the table next to it.
export default {
  ten: 'A week of following foreign money',
  phut: 6,
  moDau: [
    'Your desk has 100 million VND and an algorithm that trades [[vn30|VN30]] futures by following [[khoingoai|foreign investors]]. Every trade is 2 contracts with a [[catlo|stop-loss]] 30 [[diem|points]] away, so a wrong trade costs 2 × 30 × 100,000 = 6 million VND. To keep the math simple, any trade you open on a misread number hits its stop-loss.',
    'From Monday to Friday, each day brings one number that somebody wants you to believe.',
  ],
  von: { dau: 100, dat: 80, donVi: 'million VND' },
  vong: [
    {
      id: 'x11-o-dung-hinh', bai: [57], tom: 'Three data panels, only one still updating',
      text: 'It’s 11:20 on Monday. Your algorithm reads its data from a free portal. The foreign trading panel is still updating, but the price board for the 30 stocks is blank and the world index panel hasn’t moved since Friday night. The entry rule needs all three panels, and each wrong trade costs 6 million VND. What do you have the algorithm do?',
      options: [
        { id: 'dung', right: true, von: 0, text: 'Stop opening trades and tell you to find another source', why: 'The rule needs three numbers and right now only one of them is real. Missing a trade costs you no capital. A free portal doesn’t promise anyone anything, so the algorithm has to notice on its own when a panel hasn’t updated for too long.' },
        { id: 'so-0', von: -6, text: 'Read the blank panel as 0 and keep the algorithm running', why: 'To an algorithm, 0 is a perfectly valid number: it means the price hasn’t changed. It trades on information that doesn’t exist, and the trade loses 6 million.' },
        { id: 'toi-qua', von: -12, text: 'Fill in both broken panels with Friday’s numbers, they can’t be far off', why: 'This is even harder to catch than a blank panel, because every panel shows a number and nothing looks wrong. One trade in the morning and one in the afternoon, both based on last week’s prices, lose 12 million.' },
        { id: 'mot-o', von: -6, text: 'Drop the two broken conditions and trade on the foreign panel alone', why: 'Take two conditions out of a rule that has three and you have a different rule, one that nobody has backtested. Its first trade loses 6 million.' },
      ],
    },
    {
      id: 'x11-sang-thang', bai: [57, 58], tom: 'March contracts drop to zero after expiry',
      text: 'Tuesday. The March [[daohan|expiry date]] has just passed, and the number of March contracts held by foreign investors went from 9,200 to 0. Over the same days their April contracts went from 3,100 to 11,900, and the two later months together still come to 800. A colleague calls: “The foreigners are out, go short!” How do you read these numbers?',
      options: [
        { id: 'doi-thang', right: true, von: 0, text: 'They moved to April contracts, and the total is down by only 400', why: 'They used to hold 9,200 + 3,100 + 800 = 13,100 contracts, and now it’s 11,900 + 800 = 12,700. March contracts go to 0 by themselves when they expire, so you have to add up all the contract months to see whether foreign investors are still in.' },
        { id: 'xa', von: -6, text: 'They sold all 9,200 contracts, so follow them and short two', why: 'The March line is at 0 because that contract has expired. On its own, the line looks as if they had left, but the total hardly changed. Your short has no reason behind it and loses 6 million.' },
        { id: 'mua-them', von: -12, text: 'They just bought 8,800 more April contracts, so go long at twice the usual size', why: 'What they added in April is what they moved out of March. You go long four contracts on a signal that isn’t there and lose 4 × 3 = 12 million.' },
      ],
    },
    {
      id: 'x11-hai-gio-khac-nhau', bai: [58], tom: 'Backtested on 15:10 numbers, run on 14:00 numbers',
      text: 'Wednesday. You have a new rule: at 14:00, go long if net foreign buying is above 0.8% of everything traded on the exchange. The [[kiemthu|backtest]] shows a return of 35% a year. Then you find out that the historical file has just one number per day, recorded at 15:10. Each wrong trade costs 6 million VND. What do you do before you switch the algorithm on?',
      options: [
        { id: 'tu-ghi', right: true, von: 0, text: 'Not yet. Record the 14:00 number daily until you have enough, then backtest again', why: 'The backtest traded at 14:00 using a number from 15:10, so it could see more than an hour ahead. That’s look-ahead bias, and the 35% tells you nothing about the rule you’re about to run. Waiting takes time, but it doesn’t cost you any capital.' },
        { id: 'cung-dau', von: -12, text: 'Run it now, since the 14:00 number and the final one usually have the same sign', why: 'They may well have the same sign, but the rule asks whether the number is above 0.8%. It might only get there in the last half hour, or get there and fall back after the algorithm has already traded. The first two trades don’t match the backtest and lose 12 million.' },
        { id: 'giam-nua', von: -12, text: 'Run it, but only expect 17% to allow for the mismatch', why: 'Cut a wrong number in half and it’s still wrong. Nobody knows whether this rule makes or loses money on 14:00 numbers. The first two trades lose 12 million.' },
        { id: 'doi-gio', von: -6, text: 'Move the entry to 14:40, closer to when the final number comes out', why: '14:40 is still earlier than 15:10, so the backtest still sees the future. The first trade already loses 6 million.' },
      ],
    },
    {
      id: 'x11-nguong-cu', bai: [59], tom: 'Three months without a signal',
      text: 'Thursday. One of your rules goes long when net foreign buying tops 300 billion VND. You wrote it when the whole exchange traded 25,000 billion a day. Now it trades only 15,000 billion, and the algorithm hasn’t opened a single trade in three months, while servers and data cost you 1 million VND a month. How do you fix the threshold?',
      options: [
        { id: 'phan-tram', right: true, von: 0, text: 'Make it 1.2% of the exchange, 180 billion for now, and backtest again', why: '300 ÷ 25,000 = 1.2%. Keep that percentage and the threshold follows the size of the market: 1.2% of 15,000 billion is 180 billion. Once a rule has changed, you backtest it again from the start.' },
        { id: 'ha-dan', von: -12, text: 'Keep lowering it until the algorithm starts trading again', why: 'You’d be choosing a threshold that gives the algorithm something to do, without asking whether the number is big or small for this market. By the time you’re down to 40 billion it trades almost every day, and the first two trades lose 12 million.' },
        { id: 'mot-phan-ba', von: -3, text: 'Make it 2% of the exchange, because that’s what 300 billion comes to now', why: '2% of 15,000 billion is still 300 billion, so the algorithm sits idle for three more months and costs 3 million in servers and data. When the market grows back to its old size, the threshold becomes 500 billion, harder to reach than when you wrote the rule.' },
        { id: 'giu', von: -3, text: 'Leave it as it is, since you shouldn’t touch a rule that’s been backtested', why: 'The 300 billion threshold was backtested in a much bigger market. Leaving it alone won’t put you in a wrong trade, but three more idle months cost another 3 million in servers and data.' },
      ],
    },
    {
      id: 'x11-bay-muoi-ba', bai: [59, 58], tom: 'Right in 73% of sessions',
      text: 'Friday. A colleague has gone back over 500 sessions and noticed something. If the [[luyke|cumulative]] foreign number is negative at 10:48, it usually ends the day negative, and if it’s positive it usually ends positive. That holds in 73% of sessions. He wants to trade 6 contracts at a time on this, so one wrong trade would cost 18 million VND. What do you ask first?',
      options: [
        { id: 'ngau-nhien', right: true, von: 0, text: 'How often would a random line end the day on the same side?', why: 'A random line does it about 73% of the time as well. By 10:48 almost half the session is over, so almost half of the final number is already in there. Besides, your algorithm earns money from the price, so what you need to measure is how the price moves from 10:48 to the close.' },
        { id: 'vao', von: -18, text: 'Nothing. 73% over 500 sessions is good enough to trade on', why: 'Those 500 sessions prove very firmly something that makes you no money: the first half of the day is part of the whole day. The first 6-contract trade loses 18 million.' },
        { id: 'bon', von: -12, text: 'Could we start small, with just 4 contracts?', why: 'If you ask that, you’ve already accepted 73% as an edge. Fewer contracts only make the loss smaller: 4 × 3 = 12 million.' },
        { id: 'gio-khac', von: -6, text: 'If we wait until 14:00, does it go above 80%?', why: 'It does, but by then a random line gets to about 88% too. The closer you are to the end of the day, the easier it is to guess the sign of the final number, and the less room the price has left to move. The trade at 14:00 still loses 6 million.' },
      ],
    },
  ],
  khiThang: 'None of the right answers this week was to open a trade. From now on, ask three things about any number you’re shown: what went into it, what time of day you can get it, and whether it’s big or small for the whole market.',
  khiThua: 'Nearly all of this week’s numbers were correct. They just answered a different question from the one your algorithm was asking.',
};
