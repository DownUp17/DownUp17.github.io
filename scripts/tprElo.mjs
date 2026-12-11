// scripts/tprElo.mjs — TPR 경기별 Elo 변동.
//   시즌 시작값(base) = buildTpr가 만든 TPR. 기준일(refDate 연도 1/1) 이후 완료된 경기를
//   lolesports 일정에서 모아 시간순으로 게임(세트) 단위 Elo 갱신 → teams[].tpr에 현재값 기록.
//   매번 base부터 다시 재생하므로 몇 번 돌려도 결과가 같다(상태 누적 없음).
// 실행: node scripts/tprElo.mjs   (buildTpr 끝에서, 자동 갱신 fetchGpr에서 호출)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { LOLESPORTS_API_KEY } from './lolesportsKey.mjs';

const K = 20;           // 게임 1판당 최대 변동폭
const ELO_SCALE = 400;  // simulateLol의 gameProb와 같은 스케일
const SLUGS = ['lck', 'lpl', 'lec', 'lcp', 'lcs', 'cblol-brazil', 'msi', 'worlds', 'first_stand'];

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'client', 'src', 'data', 'lolTpr.json');
const tpr = JSON.parse(fs.readFileSync(file, 'utf8'));
const since = '2027-01-01';

const api = async (ep, params) => {
  const res = await fetch(`https://esports-api.lolesports.com/persisted/gw/${ep}?` + new URLSearchParams({ hl: 'ko-KR', ...params }), { headers: { 'x-api-key': LOLESPORTS_API_KEY } });
  if (!res.ok) throw new Error(`${ep} HTTP ${res.status}`);
  return res.json();
};

const leagues = (await api('getLeagues', {})).data.leagues.filter((l) => SLUGS.includes(l.slug));
const series = new Map(); // match.id → { time, a, b, aw, bw }
for (const lg of leagues) {
  let token = null;
  for (let guard = 0; guard < 30; guard++) {
    const { data } = await api('getSchedule', { leagueId: lg.id, ...(token ? { pageToken: token } : {}) });
    const events = data.schedule.events || [];
    for (const e of events) {
      if (e.type !== 'match' || e.state !== 'completed' || (e.startTime || '') < since) continue;
      const [a, b] = e.match?.teams || [];
      if (!a?.code || !b?.code || !a.result || !b.result) continue;
      series.set(e.match.id, { time: e.startTime, a: a.code, b: b.code, aw: a.result.gameWins, bw: b.result.gameWins });
    }
    token = data.schedule.pages?.older;
    if (!token || (events[0]?.startTime || '') < since) break;
  }
}

const teams = Object.fromEntries(tpr.teams.map((t) => { t.base ??= t.tpr; t.eloGames = 0; return [t.short, { t, r: t.base }]; }));
const expected = (ra, rb) => 1 / (1 + 10 ** ((rb - ra) / ELO_SCALE));
let applied = 0;
for (const s of [...series.values()].sort((x, y) => (x.time < y.time ? -1 : 1))) {
  const A = teams[s.a], B = teams[s.b];
  if (!A || !B) continue; // TPR 없는 팀이 낀 경기는 제외
  // 세트 순서는 모르므로 시리즈 시작 시점 레이팅으로 게임별 기대승률 계산 후 합산
  const e = expected(A.r, B.r), n = s.aw + s.bw;
  const d = K * (s.aw - e * n);
  A.r += d; B.r -= d;
  A.t.eloGames += n; B.t.eloGames += n;
  applied++;
}
for (const { t, r } of Object.values(teams)) t.tpr = Math.round(r);
tpr.eloUpdatedAt = new Date().toISOString();
fs.writeFileSync(file, JSON.stringify(tpr, null, 2) + '\n');
console.log(`TPR Elo: ${since} 이후 시리즈 ${series.size}개 중 ${applied}개 반영 (K=${K}/게임)`);

// self-check: 동률 팀이 2:0 승리하면 정확히 +K
console.assert(Math.abs(K * (2 - expected(1500, 1500) * 2) - K) < 1e-9, 'Elo self-check 실패');
