// scripts/fetchCareers.mjs — 경력(lolPlayerCareers.json)이 비어 있는 선수만 Leaguepedia Tenures로 채움. 이미 있는 경력은 건드리지 않음.
//   대상: 현재 로스터·올해 기록이 있는 선수(키 = lolesports ID) + ID 없는 2027 계약 선수(키 = 소문자 닉네임, PlayerPage가 이름으로도 찾음)
//   동명이인은 본명 또는 2026년 이후 소속팀으로 확인된 경우만 저장하고, 확인 못 한 선수는 이름을 출력
// 실행: node scripts/fetchCareers.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../client/src/data');
const J = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const OUT = path.join(dir, 'lolPlayerCareers.json');
const file = J('lolPlayerCareers.json');
const rosters = J('lolRosters.json').rosters;
const SEASON = 2026; // 2027 소속은 화면에서 계약 데이터로 따로 표시
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lc = (s) => String(s || '').trim().toLowerCase();
const letters = (s) => lc(s).normalize('NFD').replace(/[^a-z]/g, '');

async function cargo(params) {
  for (let i = 0; i < 12; i++) {
    let j;
    try { j = await (await fetch('https://lol.fandom.com/api.php?' + new URLSearchParams({ action: 'cargoquery', format: 'json', limit: '500', ...params }), { headers: { 'User-Agent': 'TotalDU-TPR/1.0 (totaldu.com)' } })).json(); } catch { await sleep(10000); continue; }
    if (j.error?.code === 'ratelimited') { await sleep(30000); continue; }
    if (j.error) throw new Error(JSON.stringify(j.error));
    if (j.cargoquery.length >= 500) throw new Error('500행 도달 — 묶음 크기를 줄여야 함');
    await sleep(3000);
    return j.cargoquery.map((x) => x.title);
  }
  throw new Error('레이트 리밋 재시도 초과');
}
async function batched(params, field, values, size) {
  const out = [];
  for (let i = 0; i < values.length; i += size) {
    out.push(...await cargo({ ...params, where: `${field} IN (${values.slice(i, i + size).map((v) => JSON.stringify(v)).join(',')})` }));
    console.log(`  ${params.tables} ${Math.min(i + size, values.length)}/${values.length}`);
  }
  return out;
}

// 11~12월 입단은 다음 시즌부터, 1월 이탈은 전 시즌까지
//   팀 이름의 구분용 괄호("LYON (2024 American Team)")는 떼고, 국가대표는 제외, 같은 팀이 이어지면 하나로 합침
const toCareer = (rows) => rows.filter((t) => t.DateJoin && !/\(National Team\)/.test(t.Team)).sort((a, b) => a.DateJoin.localeCompare(b.DateJoin)).map((t) => {
  const season = (d, shift) => +d.slice(0, 4) + shift(+d.slice(5, 7));
  return { team: t.Team.replace(/ \(.*\)$/, ''), from: season(t.DateJoin, (m) => (m >= 11 ? 1 : 0)), to: t.DateLeave ? Math.min(season(t.DateLeave, (m) => (m === 1 ? -1 : 0)), SEASON) : SEASON };
}).filter((c) => c.from <= c.to).reduce((out, c) => {
  const last = out.at(-1);
  if (last?.team === c.team && c.from <= last.to + 1) last.to = Math.max(last.to, c.to); else out.push(c);
  return out;
}, []);
{
  const got = toCareer([{ Team: 'B', DateJoin: '2025-11-20' }, { Team: 'A', DateJoin: '2023-12-01', DateLeave: '2025-01-05' }, { Team: 'C', DateJoin: '2026-12-01' }, { Team: 'B (X)', DateJoin: '2026-03-01' }]);
  console.assert(JSON.stringify(got) === '[{"team":"A","from":2024,"to":2024},{"team":"B","from":2026,"to":2026}]', '시즌 계산 자체검사 실패', got);
}

// 팀 약칭 → 팀 이름들
const teamNames = {};
for (const t of J('gprTeams.json').teams) (teamNames[t.short] ??= []).push(t.name);
for (const [k, r] of Object.entries(rosters)) if (r.team?.name) (teamNames[k] ??= []).push(r.team.name);
for (const [k, v] of Object.entries(J('lolTeamsAll.json').byCode)) (teamNames[k] ??= []).push(v[0]);
for (const t of J('lolTpr.json').teams) (teamNames[t.short] ??= []).push(t.name); // 참가 예정 팀(TE 등)
const generic = /^(team|esports|gaming|the)$/;
const plain = (n) => lc(n).replaceAll('ø', 'o').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // Leviatán = Leviatan, LØS = LOS
const org = (n) => plain(n).split(/\s+/).find((w) => !generic.test(w)); // 구단 비교용 첫 단어(2군 포함)

const PAGE = { yinova: 'YiNova' }; // 팀 표기가 달라 자동 확인이 안 되는 선수(JDG: Beijing JDG Esports ↔ JD Gaming)
const targets = new Map(); // key → { name, real, teams }
const add = (key, name, code, p = {}) => {
  if (!key || key === '-' || file.players[key]?.length || file.players[lc(name)]?.length) return;
  const t = targets.get(key) || { name: name.trim(), real: [], teams: new Set(), full: [] };
  if (p.firstName && p.lastName) t.real = [letters(p.firstName), letters(p.lastName)];
  for (const n of teamNames[code] || []) { t.teams.add(org(n)); t.full.push(plain(n)); } // full: 스폰서명이 앞에 붙은 팀(예: Relove Deep Cross Gaming)
  if (code) t.teams.add(lc(code));
  targets.set(key, t);
};
const known = new Set();
for (const [code, r] of Object.entries(rosters)) for (const p of r.players) { add(p.id, p.name, code, p); known.add(lc(p.name)); }
for (const [id, p] of Object.entries(J('lolPlayerStats.json').players)) {
  // "WBGHang"처럼 붙은 약칭은 알려진 팀 약칭일 때만 떼어냄
  const [, code, name] = p.name.match(/^(\S+) +(.+)$/) || (() => { const c = Object.keys(teamNames).filter((k) => p.name.startsWith(k)).sort((a, b) => b.length - a.length)[0] || ''; return [0, c, p.name.slice(c.length)]; })();
  add(id, name, code); known.add(lc(name));
}
for (const p of Object.values(J('lolExtraPlayers.json').players)) known.add(lc(p.name));
for (const t of J('lolTpr.json').teams) for (const p of t.players) if (!known.has(lc(p.name))) add(lc(p.name), p.name, t.short);
console.log(`경력 없는 선수 ${targets.size}명`);

const names = [...new Set([...targets.values()].map((t) => t.name))];
const redirects = await batched({ tables: 'PlayerRedirects=PR,Players=P', join_on: 'PR.OverviewPage=P.OverviewPage', fields: 'PR.AllName=AllName,P.ID=ID,P.OverviewPage=Page,P.Name=Name,P.NameFull=NameFull' }, 'P.ID', names, 40);
const cands = new Map(); // 페이지 → 후보
for (const r of redirects) cands.set(r.Page, r);
const ten = {};
for (const t of await batched({ tables: 'Tenures', fields: 'Player,Team,DateJoin,DateLeave' }, 'Player', [...cands.keys()], 40)) (ten[lc(t.Player)] ??= []).push(t);

let done = 0; const missed = [];
for (const [key, t] of targets) {
  const list = [...cands.values()].filter((c) => lc(c.ID) === lc(t.name));
  const byReal = t.real.length ? list.filter((c) => { const n = letters(`${c.Name || ''} ${c.NameFull || ''}`); return t.real.every((x) => x && n.includes(x)); }) : [];
  const byTeam = list.filter((c) => (ten[lc(c.Page)] || []).some((x) => (!x.DateLeave || x.DateLeave >= `${SEASON}-01-01`) && (t.teams.has(org(x.Team)) || t.full.some((n) => n.includes(plain(x.Team))))));
  const pick = PAGE[lc(t.name)] ? list.filter((c) => c.Page === PAGE[lc(t.name)]) : byReal.length === 1 ? byReal : byTeam;
  const career = pick.length === 1 ? toCareer(ten[lc(pick[0].Page)] || []) : [];
  if (career.length) { file.players[key] = career; done++; } else missed.push(`${t.name}[${[...t.teams].join('/')}] 후보 ${list.length}(${list.map((c) => `${c.Page}: ${c.Name}, ${(ten[lc(c.Page)] || []).filter((x) => (x.DateLeave || '9') > '2025').map((x) => x.Team).join('/')}`).join(' | ')})·본명 ${byReal.length}·팀 ${byTeam.length}`);
}
file.updatedAt = new Date().toISOString();
fs.writeFileSync(OUT, JSON.stringify(file));
console.log(`채움 ${done}명 / 못 채움 ${missed.length}명`); console.log(missed.join('\n'));
