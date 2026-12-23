// Text for the automatic rules and the six kinds of error. Keep the structure of chu.js.
export const CHU_LUAT = {
  bien: ['Outside limits', 'Flags prices above 1,284 or below 1,116.'],
  sd: ['Over 3 std devs', 'Flags prices more than 3 standard deviations from the average. The standard deviation tells you how far prices usually sit from their average.'],
  tv: ['Far from median', 'Flags prices more than 10 points from the median, which is the middle price when you sort them from low to high.'],
};
export const CHU_LOI = {
  gio: ['Wrong time, row 02:07', 'This is 09:07 recorded in UTC, which runs 7 hours behind Vietnam. The price and volume are right. Sorted by time, the row jumps to the top of the table.'],
  trung: ['Duplicate, two rows at 09:02', 'They match digit for digit, so the average of the last three rows counts the same minute twice.'],
  thieu: ['Missing minute, 09:03', 'Nothing tells you it’s gone. You only notice by reading down the time column and finding a gap.'],
  go: ['Typo at 09:05', 'The table says 1,130.4 where the real price is 1,200.4. That still lies between the floor and the ceiling, so a limit check misses it.'],
  tran: ['Above the ceiling at 09:08', 'The table says 1,292.0 with the ceiling at 1,284. The exchange doesn’t allow trades at that price, so you know it’s wrong without checking anywhere.'],
  bang: ['Frozen price, 09:12 to 09:14', 'The price sits at its 09:11 level for three minutes while more than 3,500 contracts trade every minute. The market was moving. The recorder was stuck.'],
};
