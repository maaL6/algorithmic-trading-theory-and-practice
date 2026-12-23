// Text for the fake config file and for what you can do after the leak. Same keys as chu.js.
// Line names (API_KEY, MAX_ROUND…) are variable names, identical in both versions, and live in mo-phong.js.
// DONG: [value, explanation that follows right after the line name].
export const DONG = {
  key: ['"FAKE-7f21"', 'is half of the key. Add API_SECRET and anyone can log in.'],
  secret: ['"FAKE-b93e"', 'is the other half of the key. Only your own machine should ever read it.'],
  phien: ['"FAKE-55c0"', 'is the token you got this morning with the OTP. Whoever has it can place orders without another OTP.'],
  tk: ['"FAKE-0001"', 'is your account number. It can’t place orders by itself, but it’s enough for someone to call you and pose as your broker.'],
  may: ['"example.com"', 'is the server address, which is in the public documentation. Without it, the code has nothing to connect to.'],
  ma: ['"VN30F1M"', 'is the name of the contract, which is public. Without it, the code doesn’t know what to trade.'],
  lo: ['-3', 'is the stop-loss. Leave it blank and the freelancer’s results won’t match yours.'],
  loi: ['4', 'is the take-profit. The freelancer needs it to get the same results as you.'],
  vong: ['3', 'is the most positions the algorithm may open in a day. The freelancer needs it to get the same results as you.'],
};

// y: what happens while the thief can still place orders. sau: what you read if the orders were already blocked.
export const VIEC_CHU = {
  xoaTep: { ten: 'Delete the file from the repo', y: 'It’s gone from the front page, but it’s still in the commit history, and the bots made their copy long ago. The orders keep coming.', sau: 'Worth doing, but no longer urgent. The key is dead, so what’s left in the repo is a useless string.' },
  matKhau: { ten: 'Change your login password', y: 'The password is for you to log in with. Programs log in with the API key, and that still works. The orders keep coming.', sau: 'It does no harm. But the orders stopped when the key died, not because of a new password.' },
  tatMay: { ten: 'Shut down your laptop', y: 'The orders are coming from their computer, not yours. All you’ve done is lose sight of your account.', sau: 'The orders have already stopped. Shutting down now only makes it harder to look through them.' },
  xoaKhoa: { ten: 'Revoke the API key on your broker’s website', y: 'The key stops working, and their next order is rejected.' },
  goi: { ten: 'Call your broker to disable the API key', y: 'You spend 6 minutes on the phone before they disable the key. It’s slower, but it stops the orders too.' },
  soLenh: { ten: 'Check the order history and close their position', y: 'You close the position they opened. Less than a minute later, they open another one.', sau: 'They left you long 1 contract. You close it, so the account no longer gains or loses with the price.' },
};
