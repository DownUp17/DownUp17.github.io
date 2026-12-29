// scripts/fetchPentakills.mjs — 2011년부터 모든 대회의 펜타킬(Leaguepedia Pentakills) → 선수 페이지 하이라이트.
//   Vod의 t=는 펜타킬 20~40초 전을 가리킴(2021·2023~2025 경기 타임라인과 비교해 확인, 2026-12-29).
//   Vod에 시각이 없으면 경기 시작 위치(VodGameStart) + 타임라인(V5·V4 data)의 킬 시각으로 계산. 계산 결과는 scripts/data/pentakillCache.json에 캐시.
//   출력: client/src/data/lolPentakills.json { players: { 선수 페이지 ID: [{ v, s, e } | { v }(시각 모름) | { u }(유튜브 밖) | {}(영상 없음), k:5, c, sk?(스킨 번호), vs, tour, at }] } }
// shortcut: 선수 페이지가 있는 선수만 저장 — 페이지가 늘면 다시 실행
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
const OUT = path.join(root, 'client/src/data/lolPentakills.json');
const CACHE = path.join(root, 'scripts/data/pentakillCache.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  for (let i = 0; i < 6; i++) {
    try {
      const j = await (await fetch('https://lol.fandom.com/api.php?' + new URLSearchParams({ format: 'json', ...params }), { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; stats-script/1.0)' } })).json();
      if (!j.error) return j;
      if (j.error.code !== 'ratelimited') throw Object.assign(new Error(JSON.stringify(j.error)), { fatal: true });
    } catch (e) { if (e.fatal) throw e; }
    await sleep(15000 * (i + 1));
  }
  throw new Error('Leaguepedia 재시도 초과');
}
async function cargo(params) {
  const out = [];
  for (let offset = 0; ; offset += 500) {
    const rows = (await api({ action: 'cargoquery', limit: '500', offset, ...params })).cargoquery.map((x) => x.title);
    out.push(...rows);
    if (rows.length < 500) return out;
    await sleep(2000);
  }
}

const videoId = (url) => String(url).match(/(?:youtu\.be\.?\/|youtube\.com\/.*[?&]v=|\/live\/|\/embed\/)([\w-]{11})/)?.[1];
const startOf = (url) => {
  const m = String(url).match(/[?&#](?:t|start)=(?=\d)(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?/);
  return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : null;
};
// 연속 5킬(다음 킬까지 10초, 마지막 킬은 30초 안) → [첫 킬, 마지막 킬](초). 두 번 이상이면 모두
export const pentaRuns = (times) => {
  const out = []; let run = [];
  for (const t of times) {
    if (run.length && t - run.at(-1) > (run.length === 4 ? 30 : 10.5)) run = [];
    run.push(t);
    if (run.length === 5) { out.push([run[0], t]); run = []; }
  }
  return out;
};
console.assert(startOf('https://www.youtube.com/watch?v=RMSPINHRTUY&t=59m42s') === 3582 && startOf('https://youtu.be/sRvesgbkjqE?t=17080') === 17080 && startOf('https://youtu.be/sRvesgbkjqE') === null, '영상 시각 자체검사 실패');
console.assert(JSON.stringify(pentaRuns([5, 100, 103, 105, 109, 134, 300])) === '[[100,134]]', '펜타킬 구간 자체검사 실패');

// 선수 페이지 ID → 이름·본명 (PlayerPage가 여는 페이지와 같은 출처)
const stripTag = (n) => String(n || '').trim().split(' ').pop().replace(/^[A-Z0-9]{2,5}(?=[A-Z][a-z])/, ''); // client/src/utils/stripTag.js와 같음
const pages = {};
const put = (id, p, name) => { pages[id] ??= { name: name.trim(), full: [p.firstName, p.lastName].filter(Boolean).join(' ') }; };
for (const t of Object.values(read('client/src/data/lolRosters.json').rosters)) for (const p of t.players) put(p.id, p, p.name);
for (const [id, p] of Object.entries(read('client/src/data/lolExtraPlayers.json').players)) put(id, p, p.name);
for (const [id, p] of Object.entries(read('client/src/data/lolPlayerStats.json').players)) put(id, p, stripTag(p.name));
// ID 없는 계약 선수의 임시 페이지(n-이름)
const known = new Set(Object.values(pages).map((p) => p.name.toLowerCase()));
const contracted = [...(read('client/src/data/lckStove2027.json').teams || []).flatMap((t) => Object.values(t.players || {}).flat()).filter((p) => p?.basis === '계약' && p.name), ...read('client/src/data/lolTpr.json').teams.flatMap((t) => t.players || [])];
for (const p of contracted) if (!known.has(p.name.toLowerCase())) put(`n-${p.name.toLowerCase()}`, {}, p.name);

const pentas = await cargo({ tables: 'Pentakills', fields: 'DateSort,OverviewPage,Team,TeamVs,Name,Link,Champion,Vod', order_by: 'DateSort,Link,Champion,N' });
await sleep(2000);
const links = await cargo({ tables: 'Pentakills=P,PlayerRedirects=R,Players=PL', join_on: 'P.Link=R.AllName,R.OverviewPage=PL.OverviewPage', fields: 'P.Link=link,PL.OverviewPage=page,PL.ID=id,PL.Name=name,PL.NameFull=full', group_by: 'P.Link,PL.OverviewPage', order_by: 'P.Link' });
await sleep(2000);
const games = await cargo({ tables: 'Pentakills=P,ScoreboardPlayers=S,MatchScheduleGame=G', join_on: 'P.Link=S.Link,S.GameId=G.GameId',
  fields: 'P.DateSort=d,P.Link=link,P.Champion=champ,P.TeamVs=vs,P.Vod=vod,S.DateTime_UTC=at,S.Side=side,S.GameId=gid,G.RiotPlatformGameId=rid,G.VodGameStart=gs',
  where: 'P.OverviewPage=S.OverviewPage AND P.Champion=S.Champion AND P.Kills=S.Kills AND P.Deaths=S.Deaths AND P.Assists=S.Assists AND P.Team=S.Team', order_by: 'S.GameId,P.Link' });
const keyOf = (r) => [r.DateSort ?? r.d, r.Link ?? r.link, r.Champion ?? r.champ, r.TeamVs ?? r.vs, r.Vod ?? r.vod].join('|');
const gameOf = Object.fromEntries(games.map((g) => [keyOf(g), g]));

// Leaguepedia 선수 → 선수 페이지. 같은 닉네임이 여럿이면 본명이 겹치는 사람, 하나뿐이면 그 사람(NOT_SAME 제외)
const NOT_SAME = new Set(['Frosty (Parsa Baghai)']); // 사이트의 frosty는 José Leal
const words = (s) => String(s || '').normalize('NFD').toLowerCase().replace(/&nbsp;/g, ' ').replace(/[^a-z ]/g, '').split(' ').filter(Boolean);
const byName = {};
for (const l of links) if (!NOT_SAME.has(l.page)) ((byName[l.id.toLowerCase()] ??= {})[l.page] ??= { ...l, links: new Set() }).links.add(l.link);
const pagesOfLink = {}; const unsure = [];
for (const [id, p] of Object.entries(pages)) {
  let c = Object.values(byName[p.name.toLowerCase()] || {});
  if (c.length > 1) c = c.filter((l) => words(`${l.full} ${l.name}`).some((w) => words(p.full).includes(w)));
  if (c.length > 1) unsure.push(`${p.name}: ${c.map((l) => l.page).join(' / ')}`);
  if (c.length === 1) for (const l of c[0].links) (pagesOfLink[l] ??= []).push(id);
}
const mine = pentas.filter((r) => pagesOfLink[r.Link]);

// 시각 없는 건은 타임라인으로 계산
const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
const timed = (r) => videoId(r.Vod) && startOf(r.Vod) != null;
const todo = mine.map((r) => [r, gameOf[keyOf(r)]]).filter(([r, g]) => !timed(r) && g?.rid && videoId(g.gs) && startOf(g.gs) != null && !(`${g.rid}|${r.Link}` in cache));
console.log(`펜타킬 ${pentas.length} · 선수 페이지 있는 건 ${mine.length} · 영상 시각 있음 ${mine.filter(timed).length} · 계산할 것 ${todo.length} · 헷갈리는 이름 ${unsure.join(', ') || '없음'}`);
if (process.argv.includes('--dry')) process.exit();
for (const [r, g] of todo) {
  const j = await api({ action: 'query', titles: ['V5', 'V4'].flatMap((v) => [`${v} data:${g.rid}`, `${v} data:${g.rid}/Timeline`]).join('|'), prop: 'revisions', rvprop: 'content', rvslots: 'main' });
  const text = Object.fromEntries(Object.values(j.query.pages).filter((p) => p.revisions).map((p) => [p.title.replace(/ data:.*?(\/Timeline)?$/, '$1'), JSON.parse(p.revisions[0].slots.main['*'])]));
  const v = text['V5/Timeline'] ? 'V5' : 'V4'; const tl = text[`${v}/Timeline`]; const main = text[v];
  let hit = null;
  if (tl && main) {
    const champ = r.Champion.replace(/[^a-z]/gi, '').toLowerCase();
    const events = (tl.frames || tl.info.frames).flatMap((f) => f.events);
    const p = main.participants.find((x) => String(x.championName || '').toLowerCase() === champ)?.participantId;
    // V4에는 챔피언 이름이 없어(번호만) 5연속 킬이 한 번뿐인 경기에서만 사용
    const who = p ? [p] : [...Array(10)].map((_, i) => i + 1);
    const runs = who.flatMap((id) => pentaRuns(events.filter((e) => e.type === 'CHAMPION_KILL' && e.killerId === id).map((e) => e.timestamp / 1000)));
    let pause = 0; const from = events.filter((e) => e.type === 'PAUSE_START');
    if (runs.length === 1) {
      for (const s of from) { const e = events.find((x) => x.type === 'PAUSE_END' && x.realTimestamp > s.realTimestamp); if (e && s.timestamp / 1000 < runs[0][0]) pause += (e.realTimestamp - s.realTimestamp) / 1000; }
      hit = [Math.round(runs[0][0] + pause), Math.round(runs[0][1] + pause)];
    }
  }
  cache[`${g.rid}|${r.Link}`] = hit;
  await sleep(1500);
}
fs.writeFileSync(CACHE, JSON.stringify(cache));

const champId = (c) => c.replace(/^Wukong$/, 'MonkeyKing').replace(/ &.*$/, '').replace(/^Renata Glasc$/, 'Renata').replace(/[^A-Za-z]/g, '');
const tourOf = (o) => o.replace(/^(\d{4}) Season World Championship/, 'Worlds').replace(/^\d{4} Mid-Season Invitational/, 'MSI').replace(/^\d{4} First Stand/, 'First Stand')
  .replace(/\/\d{4} Season\//, ' ').replace(/ Season$/, '').replace(/ Season(?= Playoffs)/, '').replace(/\//g, ' ');
// Leaguepedia는 대소문자만 바뀐 옛 이름을 현재 이름으로 적음 — 2024년까지는 BNK FearX, 2025년부터 BNK FEARX (2군 포함)
const vsName = (n, at) => n.replace(/ \(.*\)$/, '').replace(/^BNK FEARX/, at && at < Date.UTC(2025, 0, 1) ? 'BNK FearX' : 'BNK FEARX');
console.assert(vsName('BNK FEARX Academy', Date.UTC(2024, 10, 10)) === 'BNK FearX Academy' && vsName('BNK FEARX', Date.UTC(2025, 3, 1)) === 'BNK FEARX', '팀 이름 자체검사 실패');
// Leaguepedia에 영상이 없는 경기를 직접 찾아 넣은 것(LPL 중계 채널 @lplchinese 세트별 영상, 킬 시각은 lolesports livestats로 확인) — 날짜|선수|챔피언
const MANUAL = {
  "2025-05-19|Peyz|Kai'Sa": { v: 'XnFKQuW8RgA', s: 1992, e: 2036 },
  "2025-08-11|Peyz|Kai'Sa": { v: 'O6SHXEvnXs8', s: 2066, e: 2110 },
};
const START_LATE = 20; // fetchHighlights.mjs와 같은 보정
const players = {}; const kind = { 직접: 0, 시각: 0, 계산: 0, 처음부터: 0, 외부: 0, 없음: 0 };
for (const r of mine) {
  const g = gameOf[keyOf(r)]; const v = videoId(r.Vod); const hit = g && cache[`${g.rid}|${r.Link}`];
  const at = Date.parse(g?.at ? `${g.at.replace(' ', 'T')}Z` : r.DateSort) || null;
  let clip;
  const manual = MANUAL[`${r.DateSort.slice(0, 10)}|${r.Link}|${r.Champion}`];
  if (manual) { clip = manual; kind.직접++; }
  else if (timed(r)) { const s = startOf(r.Vod); clip = { v, s: Math.max(0, s - 5), e: s + 75 }; /* 첫 킬이 몇 초 먼저인 경우가 있어 5초 앞부터 */ kind.시각++; }
  else if (hit) { const t = startOf(g.gs) - START_LATE; clip = { v: videoId(g.gs), s: Math.max(0, t + hit[0] - 12), e: t + hit[1] + 14 }; kind.계산++; }
  else if (v) { clip = { v }; kind.처음부터++; }
  else if (/^https?:/.test(r.Vod)) { clip = { u: r.Vod }; kind.외부++; }
  else { clip = {}; kind.없음++; }
  for (const id of pagesOfLink[r.Link]) (players[id] ??= []).push({ ...clip, k: 5, c: champId(r.Champion), vs: vsName(r.TeamVs, at), tour: tourOf(r.OverviewPage), at });
}
// 비공개(403)·삭제(404)된 유튜브 영상은 눌러도 재생되지 않으므로 '영상 없음'으로
const all = Object.values(players).flat(); const dead = new Set(); const queue = [...new Set(all.map((h) => h.v).filter(Boolean))];
await Promise.all([...Array(6)].map(async () => {
  for (let v; (v = queue.pop());) {
    const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(`https://www.youtube.com/watch?v=${v}`)).catch(() => null);
    if (r?.status === 403 || r?.status === 404) dead.add(v);
  }
}));
for (const h of all) if (dead.has(h.v)) { delete h.v; delete h.s; delete h.e; }
// 선수가 실제로 쓴 스킨 번호 — LCK 2025년~ 중계의 경기 직전 AR 배너를 보고 직접 확인한 것만 (키: 영상|챔피언, 0 = 기본 스킨). 2024년까지의 배너와 다른 대회 화면은 늘 기본 일러스트라 알 수 없음
const skins = read('scripts/data/pentakillSkins.json');
for (const h of all) if (skins[`${h.v}|${h.c}`]) h.sk = skins[`${h.v}|${h.c}`];
for (const l of Object.values(players)) l.sort((a, b) => (b.at || 0) - (a.at || 0));
fs.writeFileSync(OUT, JSON.stringify({ updatedAt: new Date().toISOString().slice(0, 10), players }));
console.log(`저장: 선수 ${Object.keys(players).length}명 · ${JSON.stringify(kind)} · 재생 불가 영상 ${dead.size}`);
