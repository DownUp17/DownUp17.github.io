// scripts/fetchChampBuilds.mjs
// 2026 챔피언별 시작 아이템·1~3코어 순서 — lolesports livestats details 프레임을 2분 간격으로 훑어 완성 아이템이 처음 보인 순서로 정함.
//   게임 목록은 fetchPlayerStats.mjs 캐시(scripts/data/gameStatsCache.json)를 재사용. 게임별 결과는 scripts/data/buildCache.json에 캐시.
//   출력: client/src/data/lolChampBuilds.json { champs: { DDragon챔피언ID: { 포지션(top·jungle·mid·bottom·support): { n, start: [[아이템키, 수]…], core: [[1코어 상위3], [2코어], [3코어]], boots } } } }
//   집계만 다시: node scripts/fetchChampBuilds.mjs --agg
//   아이템키 = 'DDragon id|한글명'. 승패는 livestats에 없어 집계하지 않음.
// shortcut: 2분 간격이라 2분 안에 연달아 완성한 두 코어는 아이템 번호 순으로 정렬됨, 정확도가 더 필요하면 간격을 줄일 것(요청 수 비례 증가)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FEED = 'https://feed.lolesports.com/livestats/v1';
const GAMES_FILE = path.join(__dirname, 'data', 'gameStatsCache.json');
const CACHE_FILE = path.join(__dirname, 'data', 'buildCache.json');
const OUT_FILE = path.join(__dirname, '..', 'client', 'src', 'data', 'lolChampBuilds.json');
const STEP = 2 * 60e3;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getJson = async (url) => {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url); if (r.status === 204 || r.status === 400 || r.status === 404) return null; if (r.ok) { const t = await r.text(); return t ? JSON.parse(t) : null; } } catch { /* 재시도 */ }
    await sleep(800 * (i + 1));
  }
  return null;
};
const at = (ms) => new Date(Math.floor(ms / 10000) * 10000).toISOString();

const dv = (await getJson('https://ddragon.leagueoflegends.com/api/versions.json'))[0];
const [ien, iko] = await Promise.all(['en_US', 'ko_KR'].map((lc) => getJson(`https://ddragon.leagueoflegends.com/cdn/${dv}/data/${lc}/item.json`)));
const isBoots = (it) => it.tags?.includes('Boots') && it.gold?.total >= 900;
const isCore = (it) => !it.into && it.gold?.total >= 2000 && !isBoots(it) && !it.consumed;
const key = (id) => `${id}|${iko.data[id]?.name || ien.data[id]?.name || id}`;

async function gameBuild(gid) {
  const w = await getJson(`${FEED}/window/${gid}`);
  if (!w?.frames?.length || !w.gameMetadata) return null;
  const t0 = new Date(w.frames[0].rfc460Timestamp).getTime();
  const meta = [...w.gameMetadata.blueTeamMetadata.participantMetadata, ...w.gameMetadata.redTeamMetadata.participantMetadata];
  const P = Object.fromEntries(meta.map((m) => [m.participantId, { champ: m.championId, role: m.role, start: null, core: [], boots: null }]));
  for (let t = t0 + 90e3; t < t0 + 70 * 60e3; t += STEP) {
    const d = await getJson(`${FEED}/details/${gid}?startingTime=${at(t)}`);
    const f = d?.frames?.[0]; if (!f) break;
    for (const p of f.participants) {
      const s = P[p.participantId]; if (!s) continue;
      const items = (p.items || []).map(String);
      if (!s.start) s.start = items.filter((i) => ien.data[i] && ien.data[i].gold?.total < 1000 && !['3340', '3363', '3364'].includes(i)).sort(); // 장신구 제외
      for (const i of items.filter((i) => ien.data[i] && isCore(ien.data[i])).sort()) if (!s.core.includes(i)) s.core.push(i);
      if (!s.boots) s.boots = items.find((i) => ien.data[i] && isBoots(ien.data[i])) || null;
    }
    const wl = await getJson(`${FEED}/window/${gid}?startingTime=${at(t)}`);
    if (wl?.frames?.at(-1)?.gameState === 'finished') break;
    await sleep(40);
  }
  return Object.values(P);
}

let cache = {};
try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch { /* 최초 실행 */ }
const gids = Object.keys(JSON.parse(fs.readFileSync(GAMES_FILE, 'utf8')).games);
// 게임 8개씩 동시에(게임 하나는 2분 간격 프레임을 차례로 조회해야 해서 느림)
const todo = process.argv.includes('--agg') ? [] : gids.filter((g) => !cache[g]);
let done = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (todo.length) {
    const gid = todo.shift();
    const b = await gameBuild(gid).catch(() => null);
    if (b) cache[gid] = b;
    if (++done % 50 === 0) { fs.writeFileSync(CACHE_FILE, JSON.stringify(cache)); console.log(`게임 ${done}/${done + todo.length}`); }
  }
}));
fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));

const C = {};
const inc = (o, k) => { o[k] = (o[k] || 0) + 1; };
for (const ps of Object.values(cache)) for (const p of ps) {
  const c = ((C[p.champ] ??= {})[p.role] ??= { n: 0, start: {}, core: [{}, {}, {}], boots: {} }); c.n++;
  if (p.start?.length) inc(c.start, p.start.map(key).join('+'));
  p.core.slice(0, 3).forEach((i, n) => inc(c.core[n], key(i)));
  if (p.boots) inc(c.boots, key(p.boots));
}
const top = (o, k) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k);
const champs = Object.fromEntries(Object.entries(C).map(([id, rs]) => [id, Object.fromEntries(Object.entries(rs).map(([r, c]) => [r, { n: c.n, start: top(c.start, 3), core: c.core.map((o) => top(o, 3)), boots: top(c.boots, 3) }]))]));
fs.writeFileSync(OUT_FILE, JSON.stringify({ updatedAt: new Date().toISOString().slice(0, 10), season: 2026, dd: dv, games: Object.keys(cache).length, champs }) + '\n');
console.log(`저장: 챔피언 ${Object.keys(champs).length} · 게임 ${Object.keys(cache).length}`);
