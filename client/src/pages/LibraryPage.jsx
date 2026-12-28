// LoL 자료실 — 선수·팀·챔피언 검색. 모든 연도에서 찾고, 선수·팀은 마지막으로 뛴 시즌 기록을 표시.
//   연도별 기록: Leaguepedia 경기 기록(lolChampStats.json, 1부 리그·국제대회).
//   선수 페이지 연결·사진·포지션은 현재 로스터(lolRosters)·로스터 밖 선수(lolExtraPlayers) 이름 기준.
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import rosters from '../data/lolRosters.json';
import gprTeams from '../data/gprTeams.json';
import extraPlayers from '../data/lolExtraPlayers.json';
import stove2027 from '../data/lckStove2027.json';
import stats from '../data/lolChampStats.json';
import playerStats from '../data/lolPlayerStats.json';
import { stripTag } from '../utils/stripTag';
import { TeamLogo } from '../components/GprTable';
import RoleIcon from '../components/RoleIcon';

export const YEARS = Object.keys(stats.years).sort((a, b) => b - a);
// 이름 → [마지막 시즌, 그 시즌 기록]
const latestOf = (key) => { const out = {}; for (const y of YEARS) for (const [n, v] of Object.entries(stats.years[y][key])) out[n] ??= [y, v]; return Object.entries(out).map(([n, [y, v]]) => [n, v, y]); };
const ALL_PLAYERS = latestOf('players');
const ALL_TEAMS = latestOf('teams');
const year = YEARS[0];
const data = stats.years[year];
const yearTag = (y) => (y && y !== year ? `${y} · ` : '');
export const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9가-힣]/g, '');
const PLAYER_INFO = {}; // 이름 → { id, role, image }
for (const r of Object.values(rosters.rosters)) for (const p of r.players) PLAYER_INFO[norm(p.name)] ??= p;
for (const [id, p] of Object.entries(extraPlayers.players)) PLAYER_INFO[norm(p.name)] ??= { ...p, id };
// 2027 계약 선수(esports ID 없음, 예: Deft) — 임시 선수 페이지 /player/n-이름 (PlayerPage CONTRACT_INFO와 같은 규칙)
for (const tm of stove2027.teams || []) for (const v of Object.values(tm.players || {})) for (const p of [].concat(v)) if (p?.basis === '계약' && p.name) PLAYER_INFO[norm(p.name)] ??= { name: p.name.trim(), id: `n-${p.name.trim().toLowerCase()}` };
// 로스터 밖 선수(예: OMG Juhan) — 올해 경기 기록(lolesports) 선수 ID로 연결
for (const [id, p] of Object.entries(playerStats.players || {})) PLAYER_INFO[norm(stripTag(p.name))] ??= { name: stripTag(p.name), id, role: p.role };
const TEAM_BY_NAME = Object.fromEntries(gprTeams.teams.map((t) => [norm(t.name), t]));
// Leaguepedia 챔피언 이름 → CommunityDragon 키
export const CD_KEY = { nunuwillump: 'nunu', wukong: 'monkeyking', renataglasc: 'renata' };
const champIcon = (c) => `https://cdn.communitydragon.org/latest/champion/${CD_KEY[norm(c)] || norm(c)}/square`;
// 챔피언 한글 이름(Data Dragon ko_KR) — 한글 검색·표시용
export const koName = (c) => stats.koNames?.[norm(c)] || '';
const champMatch = (c, k) => norm(c).includes(k) || norm(koName(c)).includes(k);
export const pct = (w, n) => (n ? `${Math.round((w / n) * 100)}%` : '-');

export const ChampImg = ({ c, size = 28 }) => (
  <img src={champIcon(c)} alt="" title={c} width={size} height={size} className="rounded shrink-0 bg-white/10" style={{ width: size, height: size }}
    onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />
);
const ROW = 'flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-left w-full';
const Row = ({ to, onClick, children }) => (to ? <Link to={to} className={ROW}>{children}</Link> : <button onClick={onClick} className={ROW}>{children}</button>);

// 챔피언 전용 페이지 주소 — 보고 있던 연도를 넘김
export const champPath = (c, year) => `/lol/library/champion/${encodeURIComponent(c)}${year ? `?year=${year}` : ''}`;

export default function LibraryPage() {
  const [q, setQ] = useState('');
  const k = norm(q);
  // 경기 기록이 없는 로스터·계약 선수(예: Carim)도 검색되게 0경기로 포함
  const players = useMemo(() => {
    if (!k) return [];
    const have = new Set(ALL_PLAYERS.map(([n]) => norm(n.replace(/\s*\(.*\)$/, ''))));
    const extra = Object.values(PLAYER_INFO).filter((p) => !have.has(norm(p.name))).map((p) => [p.name.trim(), { n: 0, w: 0, c: [], t: '' }]);
    return [...ALL_PLAYERS, ...extra].filter(([n]) => norm(n).includes(k)).sort((a, b) => (b[2] || year) - (a[2] || year) || b[1].n - a[1].n);
  }, [k]);
  const teams = useMemo(() => (k ? ALL_TEAMS.filter(([n]) => norm(n).includes(k) || norm(TEAM_BY_NAME[norm(n)]?.short) === k).sort((a, b) => b[2] - a[2] || b[1][0] - a[1][0]) : []), [k]);
  // 밴만 되고 픽되지 않은 챔피언도 목록에 포함
  const champs = useMemo(() => [...Object.entries(data.champs), ...Object.keys(data.bans || {}).filter((c) => !data.champs[c]).map((c) => [c, { n: 0, w: 0, r: {} }]),
    // 그 해 픽·밴이 한 번도 없던 챔피언도 전체 목록(koNames, Data Dragon 기준)에 0으로 포함
    ...Object.keys(stats.koNames || {}).filter((k) => !Object.keys(data.champs).concat(Object.keys(data.bans || {})).some((c) => norm(c) === k)).map((k) => [k, { n: 0, w: 0, r: {} }])].filter(([n]) => !k || champMatch(n, k))
    // 밴픽률(픽+밴 ÷ 그 해 경기) 높은 순, 같으면 경기 수
    .sort((a, b) => (b[1].n + (data.bans?.[b[0]] || 0)) - (a[1].n + (data.bans?.[a[0]] || 0)) || b[1].n - a[1].n), [k]);

  return (
    <div className="lol-page min-h-screen bg-gradient-to-br from-[#0a1428] via-[#1e2328] to-[#0a1428] p-4 md:p-6 text-white">
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        <h1 className="text-3xl md:text-4xl font-black text-white">LoL 데이터베이스</h1>
        <label className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 focus-within:border-[#C8963E]">
          <Search size={18} className="text-white/40" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="선수·팀·챔피언 검색 (예: Faker, T1, 애쉬)"
            className="flex-1 bg-transparent outline-none text-white placeholder:text-white/30" />
        </label>

        {!k && <p className="text-sm text-white/40">선수 {ALL_PLAYERS.length.toLocaleString()}명 · 팀 {ALL_TEAMS.length}개 · 챔피언 {champs.length}개를 검색할 수 있습니다.</p>}
            {k && !players.length && !teams.length && !champs.length && <p className="text-sm text-white/40">검색 결과가 없습니다.</p>}
            {teams.length > 0 && (
              <section>
                <h2 className="text-sm font-black text-white/50 mb-2">팀 {teams.length}</h2>
                {teams.map(([n, [g, w], y]) => {
                  const t = TEAM_BY_NAME[norm(n)];
                  return (
                    <Row key={n} to={t && `/lol/prediction/team/${t.short}`}>
                      <TeamLogo src={t?.logo} size={24} />
                      <span className="font-bold text-white/90">{n}</span>
                      {t && <span className="text-xs text-white/40">{t.short}</span>}
                      <span className="ml-auto text-xs text-white/50 font-mono">{yearTag(y)}{g}경기 · 승률 {pct(w, g)}</span>
                    </Row>
                  );
                })}
              </section>
            )}
            {players.length > 0 && (
              <section>
                <h2 className="text-sm font-black text-white/50 mb-2">선수 {players.length}</h2>
                {players.map(([n, p, y]) => {
                  // Leaguepedia 동명이인 표기 "Doran (Choi Hyeon-joon)" → 닉네임만
                  const nick = n.replace(/\s*\(.*\)$/, '');
                  // 동명이인: 괄호 속 실명의 성이 사이트 선수의 성과 다르면 다른 사람(예: 2014 Cloud Hu Zhen-Wei ≠ 현 Cloud 문현호) — 링크·사진 없음
                  const fam = norm(n.match(/\((\S+)/)?.[1]);
                  const cand = PLAYER_INFO[norm(nick)];
                  const info = cand && (!fam || !(cand.firstName || cand.lastName) || [cand.firstName, cand.lastName].some((x) => norm(x) === fam)) ? cand : null;
                  return (
                    <Row key={n} to={info?.id && `/lol/prediction/player/${info.id}`}>
                      {info?.image ? <img src={info.image} alt="" className="w-8 h-8 rounded-full object-cover bg-white/10 shrink-0" /> : <span className="w-8 h-8 rounded-full bg-white/10 shrink-0" />}
                      <span className="font-bold text-white/90">{nick}</span>
                      {info?.role && <RoleIcon role={info.role} size={14} className="opacity-60" />}
                      <span className="text-xs text-white/40 truncate">{p.t}</span>
                      <span className="ml-auto flex items-center gap-1">{p.c.slice(0, 3).map(([c]) => <ChampImg key={c} c={c} size={20} />)}</span>
                      <span className="text-xs text-white/50 font-mono w-36 text-right shrink-0">{p.n ? `${yearTag(y)}${p.n}경기 · ${pct(p.w, p.n)}` : '기록 없음'}</span>
                    </Row>
                  );
                })}
              </section>
            )}
        {champs.length > 0 && (
          <section className="flex flex-col gap-1">
            <div className="text-xs text-white/40 flex px-3 mb-1"><span className="font-black text-sm text-white/50">챔피언 {champs.length}</span><span className="ml-auto">{year} 승률 · 밴픽률 · 경기</span></div>
            {(k ? champs : champs.slice(0, 5)).map(([n, e]) => {
              const main = Object.entries(e.r).sort((a, b) => b[1][0] - a[1][0])[0]?.[0];
              return (
                <Row key={n} to={champPath(n, year)}>
                  <ChampImg c={n} />
                  <span className="font-bold text-white/90">{koName(n) || n}</span>
                  <RoleIcon role={main} size={14} className="opacity-60" />
                  <span className="ml-auto text-xs text-white/60 font-mono">{pct(e.w, e.n)} · {pct(e.n + (data.bans?.[n] || 0), data.games)} · {e.n}</span>
                </Row>
              );
            })}
          </section>
        )}
        <p className="text-[11px] text-white/30">출처 {stats.source} · 갱신 {stats.updatedAt}</p>
      </div>
    </div>
  );
}
