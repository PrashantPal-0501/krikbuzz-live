const BUCKETS = ['0-5', '6-10', '11+'];
const bucketOf = r => r <= 5 ? '0-5' : r <= 10 ? '6-10' : '11+';
const points = (guess, runs) => {
  const gap = Math.abs(BUCKETS.indexOf(guess) - BUCKETS.indexOf(bucketOf(runs)));
  return gap === 0 ? 10 : gap === 1 ? 3 : 0;
};
const isLegal = b => b.extra !== 'wide' && b.extra !== 'noball';

// Score is always rebuilt from the balls of one innings
function score(balls) {
  const s = { runs: 0, wickets: 0, legal: 0, fours: 0, sixes: 0, bat: {}, bowl: {} };
  for (const b of balls) {
    s.runs += b.runs;
    if (isLegal(b)) s.legal++;
    if (b.wicket) { s.wickets++; s.bowl[b.bowler] = (s.bowl[b.bowler] || 0) + 1; }
    if (!b.extra) {
      s.bat[b.batter] = (s.bat[b.batter] || 0) + b.runs;
      if (b.runs === 4) s.fours++;
      if (b.runs === 6) s.sixes++;
    }
  }
  s.overs = `${Math.floor(s.legal / 6)}.${s.legal % 6}`;
  s.runRate = s.legal ? +(s.runs * 6 / s.legal).toFixed(2) : 0;
  s.ended = s.legal >= 120 || s.wickets >= 10;
  return s;
}
module.exports = { BUCKETS, points, score, isLegal };
