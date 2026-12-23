// Text for the monitoring part, same keys as chu.js. The numbers that add up to money are in mo-phong.js.
export const VIEC = { yen: 'Leave it alone', dung: 'Stop the system, then close by hand', tay: 'Close by hand, leave the algorithm on' };

export const TRUC_CHU = {
  sotruot: {
    log: ['Long 1, entered at 1,040.0', 'Unrealized P&L: −2.2', 'Last tick 1 second ago'], cty: ['Position: long 1', 'Open orders: none', 'Price: 1,037.8'],
    hoi: 'You’re down 2.2 points and the price is still falling. The stop-loss is 3 points.',
    kq: {
      yen: 'The price reaches 1,037.0 and the algorithm closes the position right at the stop-loss. You lose 3 points, which is what you agreed to from the start.',
      dung: 'You save 0.8 points this time. But your test run ends at 10:20, and you’ve just overruled your own stop-loss because of a feeling. Nothing was broken, so there was no reason to stop.',
      tay: 'You close, so your account is flat. The algorithm doesn’t know that and still thinks it’s long 1. At 1,037.0 it sends a sell order to cut the loss, and now you’re short 1. The price is at 1,042.0 by the time you notice, and you’ve lost another 5 points.',
    },
  },
  cholenh: {
    log: ['Cut loss, sell order for 1 sent', 'Status: PENDING_NEW, which means sent but not filled', 'Sent 1 second ago'], cty: ['Position: long 1, P&L −3.2', 'Open orders: sell 1'],
    hoi: 'You’re past the 3-point stop-loss, and the position is still there.',
    kq: {
      yen: 'The order fills a second later and you lose 3.3 points. The position was only still there because the exchange hadn’t reported the fill yet.',
      dung: 'The algorithm’s order was already at the exchange, and stopping the system doesn’t pull it back. It fills, and then yours fills too. You’ve sold 2 when you only had 1, and getting rid of the extra contract costs you another 2 points.',
      tay: 'Both orders fill, so you end up short 1. The algorithm thinks it’s flat and opens a new position on top of that. By the time you’ve cleaned up, you’ve lost another 4 points.',
    },
  },
  treo: {
    log: ['Short 1, P&L −2.9', 'Last tick 4 minutes ago'], cty: ['Position: short 1, P&L −5.8', 'Open orders: none'],
    hoi: 'Your loss is almost twice the stop-loss, and nothing has been sent to close the position.',
    kq: {
      yen: 'The program has been frozen since 13:36. It sees no prices, so it never cuts the loss. The price keeps climbing, and you’re down 14 points by the time you give up.',
      dung: 'You stop the system, check that no orders are open, and close at a 6-point loss. That’s twice your stop-loss, but it ends there.',
      tay: 'You close at a 6-point loss. Half an hour later the program comes back to life, just as the price peaks. It still remembers being short 1 with a big loss, so it buys 1 at once. That extra contract costs you another 4 points.',
    },
  },
  lechso: {
    log: ['No position', 'Last order: buy 1, no fill reported', 'Last tick 1 second ago'], cty: ['Position: long 1, P&L +1.0', 'Open orders: none'],
    hoi: 'The log is running normally, but the two screens disagree.',
    kq: {
      yen: 'The algorithm thinks it’s flat, so it isn’t watching this position, and the position has no stop-loss. The price drops 9 points, and your 1-point profit turns into an 8-point loss.',
      dung: 'You close while you’re still 1 point up, and then go looking for the missing fill report. When the two screens disagree, your broker’s screen is the one with your money in it.',
      tay: 'The stray position is gone, with a profit of 1 point. But the algorithm still isn’t getting its fill reports. The next order goes wrong in exactly the same way and loses 3 points.',
    },
  },
  cuoingay: {
    log: ['Long 1, P&L +3.6', 'Last tick at 14:29:41', 'No “Close ATC” line'], cty: ['Position: long 1, P&L +3.6', 'Open orders: none', 'ATC session in progress'],
    hoi: 'The algorithm should have sent its end-of-day closing order at 14:29:50.',
    kq: {
      yen: 'At 14:45 the position is still open, and nothing is watching it overnight. The next morning the price opens 12 points lower, and your 3.6-point profit is now an 8.4-point loss.',
      dung: 'You stop the system, send an ATC order yourself, and keep 3.4 points. Tomorrow you only switch it back on once you know why the log went quiet at 14:29:41.',
      tay: 'You get out with a 3.4-point profit. The next morning the algorithm wakes up still thinking it’s long 1, and sells 1 to close a position that no longer exists. That loses you 4 points.',
    },
  },
};
