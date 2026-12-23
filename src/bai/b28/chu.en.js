// How a length of time reads. Keep the same three functions as chu.js.
const so = (n, don) => `${n} ${don}${n === 1 ? '' : 's'}`;
export const CHU_HAN = { giay: (n) => so(n, 'second'), phut: (n) => so(n, 'minute'), gio: (n) => so(n, 'hour') };
