// GRID(Riot Open Access) — 2024년~ 주요 리그 끝난 경기 상세 → client/src/data/matches/{연도}.json (대진표 클릭 시 경기 보기)
//   실시간·일정·로스터는 기존(lolesports) 그대로. 여기선 끝난 경기만.
//   세트별 챔피언 피해량은 GRID에 없어(총 피해량뿐) Leaguepedia ScoreboardPlayers.DamageToChampions를 날짜·선수·챔피언으로 붙임.
//   GRID_API_KEY는 .env. 목록·경기는 scripts/data/gridCache.json에 저장 → 중단돼도 이어서, 다음 실행은 새 경기만.
//   제한: Central Data 분당 20회 → 요청 사이 3.3초.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const KEY = readFileSync(resolve(root, '.env'), 'utf8').match(/GRID_API_KEY=(\S+)/)?.[1];
if (!KEY) throw new Error('.env에 GRID_API_KEY 없음');
const CACHE = resolve(root, 'scripts/data/gridCache.json');
const OUTDIR = resolve(root, 'client/src/data/matches');
const teamMap = JSON.parse(readFileSync(resolve(root, 'client/src/data/gridTeamMap.json'), 'utf8')).teams;
// GRID 아이템 id는 UUID → Data Dragon 번호. shortcut: 맵에 없는 신규 아이템은 표시 안 됨, 패치로 새 아이템 나오면 맵 갱신
const itemMap = JSON.parse(readFileSync(resolve(root, 'scripts/data/gridItems.json'), 'utf8'));
const MAJOR = /^(LCK|LPL|LEC|LCS|LTA|LCP|CBLOL|PCS|VCS|LJL)\b|MSI|Mid-Season|World|First Stand/i;
const MINOR = /Challengers|Academy|GRID-TEST|\bCL\b|Youth|Amateur/i;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function gql(path, query) {
  for (let i = 0; i < 6; i++) {
    const r = await fetch('https://api-op.grid.gg/' + path, { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': KEY }, body: JSON.stringify({ query }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (r?.ok && j?.data) { await sleep(3300); return j.data; }
    console.log(`  재시도(${r?.status}) ${String(j?.errors?.[0]?.message || '').slice(0, 80)}`);
    await sleep(60000);
  }
  throw new Error('GRID 요청 실패');
}

const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, 'utf8')) : {};
cache.list ??= {}; cache.series ??= {};
const save = () => writeFileSync(CACHE, JSON.stringify(cache));

// 1) 시리즈 목록(주요 리그) — 마지막 수집 시각 이후만
const from = cache.listedUntil || '2024-01-01T00:00:00Z';
const until = new Date().toISOString();
let after = cache.cursor || null;
do {
  const d = await gql('central-data/graphql', `{ allSeries(filter:{titleId:3, startTimeScheduled:{gte:"${from}", lte:"${until}"}}, first:50${after ? `, after:"${after}"` : ''}) { pageInfo { hasNextPage endCursor } edges { node { id startTimeScheduled tournament { name } teams { baseInfo { id } } } } } }`);
  for (const { node: n } of d.allSeries.edges) if (MAJOR.test(n.tournament.name) && !MINOR.test(n.tournament.name)) cache.list[n.id] = { at: n.startTimeScheduled, tour: n.tournament.name, t: n.teams.map((t) => t.baseInfo.id) };
  after = d.allSeries.pageInfo.hasNextPage ? d.allSeries.pageInfo.endCursor : null;
  cache.cursor = after; save();
  process.stdout.write(`\r시리즈 목록 ${Object.keys(cache.list).length}`);
} while (after);
// 끝나지 않은 경기가 다음에 다시 잡히도록 1주 여유
cache.listedUntil = new Date(Date.now() - 7 * 864e5).toISOString(); delete cache.cursor; save();
console.log();

// 2) 경기 상세(끝난 시리즈만, 이미 받은 건 건너뜀)
const todo = Object.entries(cache.list).filter(([id, s]) => !cache.series[id] && s.at < until);
console.log(`새로 받을 시리즈 ${todo.length}`);
for (const [i, [id]] of todo.entries()) {
  const d = await gql('live-data-feed/series-state/graphql', `{ seriesState(id:"${id}") { finished games { finished duration teams { id name side won kills structuresDestroyed players { name character { name } kills deaths killAssistsGiven netWorth inventory { items { id } } ... on GamePlayerStateLol { visionScore } } } } } }`).catch(() => null);
  const st = d?.seriesState;
  if (!st?.finished) continue; // 진행 중·데이터 없음 → 다음 실행 때 다시
  cache.series[id] = st.games.filter((g) => g.finished);
  if (i % 20 === 0) { save(); console.log(`  ${i + 1}/${todo.length}`); }
}
save();

// 3) Leaguepedia 세트별 챔피언 피해량 — 키: UTC 날짜|선수|챔피언
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const dayOf = (iso) => iso.slice(0, 10);
const dmg = new Map();
async function cargo(params) {
  for (let i = 0; i < 6; i++) {
    const url = 'https://lol.fandom.com/api.php?' + new URLSearchParams({ action: 'cargoquery', format: 'json', limit: '500', ...params });
    let j;
    try { j = await (await fetch(url, { headers: { 'User-Agent': 'TotalDU-TPR/1.0 (totaldu.com)' } })).json(); } catch { await sleep(10000 * (i + 1)); continue; }
    if (j.error?.code === 'ratelimited') { await sleep(30000 * (i + 1)); continue; }
    if (j.error) throw new Error(`Cargo 오류: ${JSON.stringify(j.error)}`);
    await sleep(3000);
    return j.cargoquery.map((x) => x.title);
  }
  throw new Error('Cargo 재시도 초과');
}
const years = [...new Set(Object.values(cache.list).map((s) => s.at.slice(0, 4)))];
for (const y of years) {
  for (let off = 0; ; off += 500) {
    const rows = await cargo({ offset: String(off), tables: 'ScoreboardPlayers=SP,Tournaments=T', join_on: 'SP.OverviewPage=T.OverviewPage', fields: 'SP.Link=L,SP.Champion=C,SP.DateTime_UTC=D,SP.DamageToChampions=G', where: `T.TournamentLevel="Primary" AND SP.DamageToChampions>0 AND SP.DateTime_UTC>="${y}-01-01" AND SP.DateTime_UTC<"${+y + 1}-01-01"`, order_by: 'SP.DateTime_UTC' });
    for (const r of rows) {
      const k = norm(r.L.replace(/\s*\(.*\)\s*$/, '')) + '|' + norm(r.C);
      for (const d of [r.D.slice(0, 10), dayOf(new Date(Date.parse(r.D.replace(' ', 'T') + 'Z') - 864e5).toISOString())]) dmg.set(d + '|' + k, +r.G); // GRID 시작 시각과 날짜가 하루 어긋나는 경우 대비
    }
    process.stdout.write(`\rLeaguepedia ${y} ${off + rows.length}`);
    if (rows.length < 500) break;
  }
}
console.log();

// 4) 연도별 파일 — 팀은 사이트 약칭(gridTeamMap, 2군은 "약칭:2"), 시간은 분
const mins = (iso) => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?/.exec(iso || ''); return m ? (+(m[1] || 0)) * 60 + (+(m[2] || 0)) + (+(m[3] || 0)) / 60 : 0; };
console.assert(Math.abs(mins('PT36M7.127S') - 36.12) < 0.01 && mins('PT1H2M') === 62, 'duration 파서');
const out = {}; let hit = 0, all = 0;
for (const [id, games] of Object.entries(cache.series)) {
  const s = cache.list[id]; if (!s) continue;
  const code = (gid, name) => teamMap[gid] || name;
  const G = games.filter((g) => mins(g.duration) >= 10).map((g) => ({
    m: Math.round(mins(g.duration) * 10) / 10,
    t: g.teams.map((t) => ({
      c: code(t.id, t.name), s: t.side, w: t.won ? 1 : 0, k: t.kills, tw: t.structuresDestroyed,
      p: t.players.map((p) => {
        const dm = [dayOf(s.at), dayOf(new Date(Date.parse(s.at) + 864e5).toISOString())].map((d) => dmg.get(d + '|' + norm(p.name) + '|' + norm(p.character?.name))).find((x) => x != null);
        all++; if (dm != null) hit++;
        return { n: p.name, ch: p.character?.name, k: p.kills, d: p.deaths, a: p.killAssistsGiven, g: p.netWorth, v: Math.round(p.visionScore || 0), dm: dm ?? null, it: (p.inventory?.items || []).map((x) => itemMap[x.id]).filter(Boolean) };
      }),
    })),
  }));
  if (!G.length) continue;
  const teams = G[0].t.map((t) => t.c);
  const score = teams.map((c) => G.filter((g) => g.t.find((t) => t.c === c)?.w).length);
  (out[s.at.slice(0, 4)] ??= []).push({ id, at: s.at, tour: s.tour, teams, score, games: G });
}
mkdirSync(OUTDIR, { recursive: true });
for (const [y, list] of Object.entries(out)) writeFileSync(resolve(OUTDIR, `${y}.json`), JSON.stringify(list.sort((a, b) => a.at.localeCompare(b.at))) + '\n');
console.log(`저장: ${Object.entries(out).map(([y, l]) => `${y} ${l.length}시리즈`).join(', ')} · 챔피언 피해량 매칭 ${hit}/${all}`);
