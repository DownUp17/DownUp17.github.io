// scripts/fetchHighlights.mjs [연도=2026] [--limit=N] [--only=GameId일부]
// 선수별 주요 장면(멀티킬·솔로킬) → 유튜브 다시보기 재생 위치.
//   위치 = Leaguepedia MatchScheduleGame.VodGameStart(영상 속 게임 시작 초) + 경기 타임라인(V5 data)의 킬 시각.
//   게임 중 일시정지는 방송에 그대로 남으므로 그 길이만큼 뒤로 민다.
//   경기별 결과는 scripts/data/highlightCache.json에 캐시(끝난 경기는 안 바뀜) → 중단해도 이어서 진행.
//   출력: client/src/data/lolHighlights.json { players: { esportsPlayerId: [{ v, s, e, k, c, vs, tour, at }] } }
// shortcut: VodGameStart가 없는 경기(LPL 전체, LCK CUP·1~2R·Road to MSI)는 빠짐 — Leaguepedia에 채워지면 다음 실행 때 자동 포함
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const YEAR = process.argv.find((a) => /^\d{4}$/.test(a)) || '2026';
const opt = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const CACHE = path.join(root, 'scripts/data/highlightCache.json');
const OUT = path.join(root, 'client/src/data/lolHighlights.json');
const PER_PLAYER = 12;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  for (let i = 0; i < 6; i++) {
    try {
      const j = await (await fetch('https://lol.fandom.com/api.php?' + new URLSearchParams({ format: 'json', ...params }), { headers: { 'User-Agent': 'TotalDU-TPR/1.0 (totaldu.com)' } })).json();
      if (!j.error) return j;
      if (j.error.code !== 'ratelimited') throw Object.assign(new Error(JSON.stringify(j.error)), { fatal: true });
    } catch (e) { if (e.fatal) throw e; }
    await sleep(20000 * (i + 1));
  }
  throw new Error('Leaguepedia 재시도 초과');
}

// 'https://youtu.be/ID?t=540' · 'youtube.com/watch?v=ID&t=1h2m3s' · 'youtube.com/live/ID?t=5s' → { v, t }
export const parseVod = (url) => {
  const v = String(url).match(/(?:youtu\.be\/|[?&]v=|\/live\/|\/embed\/)([\w-]{11})/)?.[1];
  const raw = String(url).match(/[?&#](?:t|start)=([\dhms]+)/)?.[1];
  if (!v || !raw) return null;
  const m = raw.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  return m ? { v, t: (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) } : null;
};

// 일시정지 [[게임 시각(초), 길이(초)]] — 게임 시작 때의 PAUSE_END(0초)는 제외
export const pauses = (events) => {
  const out = []; let from = null;
  for (const e of events) {
    if (e.type === 'PAUSE_START') from = e;
    else if (e.type === 'PAUSE_END' && from) { out.push([from.timestamp / 1000, (e.realTimestamp - from.realTimestamp) / 1000]); from = null; }
  }
  return out;
};
// VodGameStart는 게임 시계 0초보다 12~27초 늦음(월즈 결승 3세트·LCK 결승·MSI 결승·LCS·CBLOL 영상의 게임 시계로 확인, 2026-12-28).
//   경기마다 달라 가운데 값만큼 당기고, 어긋나도 장면이 들어오도록 앞뒤로 여유를 둔다.
const START_LATE = 20;
export const clip = (t, s, e, ps = []) => {
  const at = (x) => t - START_LATE + x + ps.filter(([p]) => p < x).reduce((n, [, d]) => n + d, 0);
  return { s: Math.max(0, Math.round(at(s) - 12)), e: Math.round(at(e) + 14) };
};

// 타임라인 → 장면 [{ p: 참가자번호, k: 2~5(멀티킬)|1(솔로킬), s, e(초), x: 상대 참가자번호 }]
export const scenes = (events) => {
  const kills = events.filter((e) => e.type === 'CHAMPION_KILL' && e.killerId > 0);
  const out = [];
  for (const m of events.filter((e) => e.killType === 'KILL_MULTI')) {
    const mine = kills.filter((k) => k.killerId === m.killerId && k.timestamp <= m.timestamp).slice(-m.multiKillLength);
    if (mine.length < m.multiKillLength) continue;
    const s = mine[0].timestamp / 1000, e = m.timestamp / 1000;
    const prev = out.find((o) => o.p === m.killerId && o.s === s); // 더블 → 트리플로 이어진 같은 장면은 마지막 것만
    if (prev) Object.assign(prev, { k: m.multiKillLength, e }); else out.push({ p: m.killerId, k: m.multiKillLength, s, e });
  }
  for (const k of kills) {
    const t = k.timestamp / 1000;
    const helped = k.assistingParticipantIds?.length || (k.victimDamageReceived || []).some((d) => d.participantId > 0 && d.participantId !== k.killerId);
    if (!helped && !out.some((o) => o.p === k.killerId && t >= o.s && t <= o.e)) out.push({ p: k.killerId, k: 1, s: t, e: t, x: k.victimId });
  }
  return out;
};
{
  const K = (killerId, t, extra) => ({ type: 'CHAMPION_KILL', killerId, victimId: 6, timestamp: t, ...extra });
  const r = scenes([K(1, 1000), K(2, 5000, { assistingParticipantIds: [1] }), K(3, 9000), K(3, 12000), { killType: 'KILL_MULTI', killerId: 3, multiKillLength: 2, timestamp: 12000 }, K(3, 15000), { killType: 'KILL_MULTI', killerId: 3, multiKillLength: 3, timestamp: 15000 }]);
  console.assert(r.length === 2 && r[0].k === 3 && r[0].s === 9 && r[0].e === 15 && r[1].p === 1 && r[1].k === 1, '장면 추출 자체검사 실패', r);
  const ps = pauses([{ type: 'PAUSE_END', timestamp: 0, realTimestamp: 5 }, { type: 'PAUSE_START', timestamp: 100000, realTimestamp: 1000 }, { type: 'PAUSE_END', timestamp: 100000, realTimestamp: 61000 }]);
  console.assert(ps.length === 1 && clip(500, 50, 60, ps).s === 518 && clip(500, 200, 210, ps).s === 728, '일시정지 보정 자체검사 실패', ps);
  console.assert(parseVod('https://youtu.be/c5ZgeZ0QdDI?t=540').t === 540 && parseVod('https://www.youtube.com/live/Cr4GscNY8Ig?si=x&t=1h2m3s').t === 3723, '영상 주소 자체검사 실패');
}

const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
const save = () => fs.writeFileSync(CACHE, JSON.stringify(cache));

const games = [];
for (let offset = 0; ; offset += 500) {
  const rows = (await api({ action: 'cargoquery', limit: '500', offset, tables: 'MatchScheduleGame', fields: 'GameId,OverviewPage,VodGameStart,RiotPlatformGameId', order_by: 'GameId',
    where: `(OverviewPage RLIKE "^(LCK|LPL|LEC|LCS|LCP|CBLOL)/${YEAR} Season" OR OverviewPage RLIKE "^${YEAR} (Season World Championship|Mid-Season Invitational|First Stand)") AND OverviewPage NOT LIKE "%Showmatch%" AND VodGameStart IS NOT NULL AND RiotPlatformGameId IS NOT NULL` })).cargoquery.map((x) => x.title);
  games.push(...rows);
  if (rows.length < 500) break;
  await sleep(6000);
}
const todo = games.filter((g) => parseVod(g.VodGameStart) && !cache[g.RiotPlatformGameId] && (!opt('only') || g.GameId.includes(opt('only')))).slice(0, +opt('limit') || undefined);
console.log(`다시보기 위치가 있는 경기 ${games.length} · 새로 받을 경기 ${todo.length}`);
let bad = 0;
for (const [i, g] of todo.entries()) {
  const id = g.RiotPlatformGameId;
  const j = await api({ action: 'query', titles: `V5 data:${id}|V5 data:${id}/Timeline`, prop: 'revisions', rvprop: 'content', rvslots: 'main' });
  const text = Object.fromEntries(Object.values(j.query.pages).map((p) => [/Timeline$/.test(p.title) ? 'tl' : 'main', p.revisions?.[0]?.slots?.main?.['*']]));
  if (text.main && text.tl) {
    const main = JSON.parse(text.main); const tl = JSON.parse(text.tl);
    const events = (tl.frames || tl.info.frames).flatMap((f) => f.events);
    cache[id] = { at: main.gameCreation, p: main.participants.map((p) => [p.riotIdGameName || p.summonerName, p.championName]), s: scenes(events), z: pauses(events) };
  } else bad++;
  if (i % 20 === 19) { save(); console.log(`  ${i + 1}/${todo.length}`); }
  await sleep(2000);
}
save();

// 이름("BLG Bin") → esports 선수 ID: lolesports 경기 기록에 같은 이름으로 남아 있음
const stats = JSON.parse(fs.readFileSync(path.join(root, 'scripts/data/gameStatsCache.json'), 'utf8'));
const norm = (n) => String(n || '').replace(/\s/g, '').toLowerCase();
const pidOf = {};
for (const g of Object.values(stats.games)) for (const p of g.players) if (p.pid) pidOf[norm(p.name)] = p.pid;
const SCORE = { 5: 100, 4: 60, 3: 30, 2: 10, 1: 8 };
const players = {}; const lost = new Set();
for (const g of games) {
  const c = cache[g.RiotPlatformGameId]; const vod = parseVod(g.VodGameStart);
  if (!c || !vod) continue;
  const tour = g.OverviewPage.replace(`${YEAR} Season World Championship`, 'Worlds').replace(`${YEAR} Mid-Season Invitational`, 'MSI').replace(`${YEAR} First Stand`, 'First Stand').replace(`/${YEAR} Season/`, ' ').replace('/', ' ');
  for (const s of c.s) {
    const [name, champ] = c.p[s.p - 1]; const pid = pidOf[norm(name)];
    if (!pid) { lost.add(name); continue; }
    (players[pid] ??= []).push({ v: vod.v, ...clip(vod.t, s.s, s.e, c.z), k: s.k, c: champ,
      vs: c.p[s.p <= 5 ? 5 : 0][0].split(' ')[0], ...(s.x && { x: c.p[s.x - 1][0].split(' ').at(-1), xc: c.p[s.x - 1][1] }), tour, at: c.at });
  }
}
for (const id of Object.keys(players)) players[id] = players[id].sort((a, b) => SCORE[b.k] - SCORE[a.k] || b.at - a.at).slice(0, PER_PLAYER);
fs.writeFileSync(OUT, JSON.stringify({ updatedAt: new Date().toISOString().slice(0, 10), players }));
console.log(`저장: 선수 ${Object.keys(players).length}명 · 장면 ${Object.values(players).flat().length}개 · 데이터 없는 경기 ${bad} · ID 못 찾은 이름 ${[...lost].join(', ') || '없음'}`);
