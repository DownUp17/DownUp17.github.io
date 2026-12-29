// client/src/pages/PlayerPage.jsx
// 선수 상세 — 로스터(lolRosters.json)와 시즌 기록(lolPlayerStats.json)을 esports 선수 ID로 연결해 표시.
import React, { useEffect, useState } from 'react';
import { kespaOnly } from '../utils/kespaOnly';
import { YearDropdown } from './PredictionPage';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Highlights from '../components/Highlights';
import RoleIcon, { ROLE_KO } from '../components/RoleIcon';
import rosters from '../data/lolRosters.json';
import gprTeamsData from '../data/gprTeams.json';
import playerStats from '../data/lolPlayerStats.json';
import { stripTag } from '../utils/stripTag';
import playerCareers from '../data/lolPlayerCareers.json';
import extraPlayers from '../data/lolExtraPlayers.json';
import { PLAYER_WORLDS_TEAM } from '../utils/championBg';
import ChampionBackground from '../components/ChampionBackground';
import AutoContrastLogo from '../components/AutoContrastLogo';
import { eraLogo } from '../utils/eraLogos';
import { eraLogoByName, finalTeamName } from '../utils/teamEra';
import stove2027 from '../data/lckStove2027.json';
import tpr from '../data/lolTpr.json';
import { PLANNED_TEAMS } from '../utils/plannedTeams';
import champDamage from '../data/lolChampDamage.json';
import samsungBlueLogo from '../assets/samsung-blue.webp';
import samsungWhiteLogo from '../assets/samsung-white.webp';
import samsungOzoneLogo from '../assets/samsung-ozone.webp';
import { photoFocus } from '../utils/photoFocus';

const gprTeamMap = Object.fromEntries(gprTeamsData.teams.map((t) => [t.short, t]));
// 같은 구단의 옛 이름은 한 팀으로 취급(예: SK Telecom T1 K·SK Telecom T1 → T1). 2군·아카데미는 별개.
const ORG_ALIASES = [
  [/^(SK Telecom T1( K| S| 1| 2)?|T1)$/i, 'T1'],
  [/^(Samsung (Galaxy|White|Blue|Ozone)|Samsung Galaxy (White|Blue|Ozone)|MVP (Blue|Ozone)|KSV|GEN|Gen\.G( Esports)?)$/i, 'GEN'],
  [/^(KOO Tigers|GE Tigers|ROX Tigers|HLE|Hanwha Life( Esports)?)$/i, 'HLE'],
  [/^(Incredible Miracle|Longzhu( Gaming)?|Kingzone DragonX|DragonX|DRX|DRX Shinhan Bank|Kiwoom DRX)$/i, 'DRX'],
  [/^(DAMWON( Gaming| Game)?|DWG KIA|DK|Dplus KIA)$/i, 'DK'], // 'DAMWON Game Academy'(2021 2군) 표기 포함
  [/^(KT Rolster|kt Rolster|KT Arrows|KT Bullets)$/i, 'KT'],
  [/^(Afreeca Freecs|Kwangdong Freecs|KDF|AF|DN Freecs|DN SOOPers)$/i, 'DNS'],
  [/^(ESC Ever|Hyper Youth|Fredit BRION|BRION|BRO|OK BRION|OKSavingsBank BRION|HANJIN BRION)$/i, 'BRO'],
  [/^(SANDBOX Gaming|Liiv SANDBOX|LSB|FearX|BNK FearX)$/i, 'BFX'],
  [/^(Team Dynamics|Dynamics|NS|Nongshim|NS RedForce|Nongshim RedForce)$/i, 'NS'],
  [/^(JD Gaming|JDG Intel Esports Club|Beijing JDG( Esports)?)$/i, 'JDG'],
  [/^(Invictus Gaming( Meituan)?)$/i, 'IG'],
  [/^(EDG|EDward Gaming|Edward Gaming)$/i, 'EDG'],
  [/^(Royal Never Give Up|(Star Horn )?Royal Club)$/i, 'RNG'],
  [/^(Snake Esports|LNG|LNG Esports|Suzhou LNG Esports)$/i, 'LNG'],
];
const orgOf = (name) => {
  const n = finalTeamName(name) || name.trim();
  for (const [re, k] of ORG_ALIASES) if (re.test(n) || re.test(name.trim())) return k;
  return n.toLowerCase();
};
// 팀 로고 — 같은 구단(옛 이름 포함)은 현재 팀 로고, 그 외는 이름이 같은 GPR·로스터 팀 로고
const ORG_SHORT = { T1: 'T1', GEN: 'GEN', HLE: 'HLE', DRX: 'KRX', DK: 'DK', KT: 'KT', DNS: 'DNS', BRO: 'BRO', BFX: 'BFX', NS: 'NS', JDG: 'JDG', IG: 'IG', EDG: 'EDG', LNG: 'LNG' };
const logoByName = {};
for (const t of gprTeamsData.teams) if (t.logo) logoByName[t.name.toLowerCase()] = t.logo;
for (const r of Object.values(rosters.rosters || {})) if (r.team?.image && r.team?.name) logoByName[r.team.name.toLowerCase()] ??= r.team.image;
// 같은 구단으로 묶이지만 로고가 따로 있던 자매팀 — 구단(GEN) 로고 대신 자기 로고
const SISTER_LOGO = { 'samsung blue': samsungBlueLogo, 'samsung galaxy blue': samsungBlueLogo, 'samsung white': samsungWhiteLogo, 'samsung galaxy white': samsungWhiteLogo, 'samsung ozone': samsungOzoneLogo, 'samsung galaxy ozone': samsungOzoneLogo };
const logoOfTeam = (name, year) => {
  if (SISTER_LOGO[name.trim().toLowerCase()]) return SISTER_LOGO[name.trim().toLowerCase()];
  const k = ORG_ALIASES.find(([re]) => re.test(name.trim()))?.[1];
  const era = k && year && eraLogo(k, year);
  if (era) return era;
  const sh = k && ORG_SHORT[k];
  const current = (sh && (gprTeamMap[sh]?.logo || rosters.rosters?.[sh]?.team?.image)) || logoByName[name.trim().toLowerCase()];
  // 올해까지 이어진 경력은 사이트의 현재 로고 — Leaguepedia 파일 이력이 옛 그림에 머문 팀이 있음(예: BNK FEARX)
  if (year >= 2026 && current) return current;
  // 2·3군은 1군 로고 — Leaguepedia 2군 로고 파일이 옛 그림(BNK FEARX Youth)이거나 삭제(Nongshim RedForce Academy, 404)된 경우가 있음
  const base = name.trim().replace(ACADEMY_RE, '');
  if (base !== name.trim()) { const r = logoOfTeam(base, year); if (r) return r; }
  // 그 당시 팀 이름의 로고(Leaguepedia) 우선, 없으면 현재 구단 로고
  return eraLogoByName(name, year) || (sh && (gprTeamMap[sh]?.logo || rosters.rosters?.[sh]?.team?.image)) || logoByName[name.trim().toLowerCase()] || null;
};
// 2·3군 → 1군: 같은 구단 2·3군(Academy·Rookies·Youth·Challengers 등)에서 곧바로 1군으로 올라온 경우만 1군 경력에 포함.
const ACADEMY_RE = /(\s+|\.)(E\.A\. Rookies|Esports Academy|Global Academy|Youth Team|Academy|Rookies|Youth|Challengers?|Chall\.|Scholars|Young|Junior|Trainee)$/i;
// 접미사로 알 수 없는 2·3군(아카데미) → 1군 이름
const ACADEMY_OF = {
  'INTZ Blue': 'INTZ', 'UOL Sexy Edition': 'Unicorns of Love', 'GIANTX PRIDE': 'GIANTX', 'Karmine Corp Blue': 'Karmine Corp',
  'SK Gaming Prime': 'SK Gaming', 'G2 Arctic': 'G2 Esports', 'Fnatic TQ': 'Fnatic', 'Movistar KOI Fénix': 'Movistar KOI',
  'Misfits Premier': 'Misfits Gaming', '100 Next': '100 Thieves', 'C9 Amateur': 'Cloud9', 'Cloud9 Amateur': 'Cloud9', 'EG Prodigies': 'Evil Geniuses',
  'VG Potential': 'Vici Gaming', 'ahq Fighter': 'ahq eSports Club', 'FunPlus Blaze': 'FunPlus Phoenix',
  'SuperMassive Blaze': 'Papara SuperMassive', 'Schalke Evolution': 'Schalke 04', 'FC Schalke 04 Evolution': 'FC Schalke 04 Esports', 'GC Busan SANDBOX': 'Liiv SANDBOX',
};
// 2·3군 이름의 약칭 → 1군 이름(1군 경력과 같은 구단인지 비교용)
const ACADEMY_BASE = {
  C9: 'Cloud9', EG: 'Evil Geniuses', TL: 'Team Liquid', FLY: 'FlyQuest', DIG: 'Dignitas', IMT: 'Immortals', GG: 'Golden Guardians',
  '100': '100 Thieves', iG: 'Invictus Gaming', WE: 'Team WE', OMG: 'Oh My God', UP: 'Ultra Prime', BLG: 'Bilibili Gaming',
  WBG: 'Weibo Gaming', TT: 'TT Gaming', TES: 'Top Esports', AL: "Anyone's Legend", 'SUP Blaze': 'Papara SuperMassive', SUP: 'Papara SuperMassive',
  paiN: 'paiN Gaming', RED: 'RED Canids', 'KaBuM!': 'KaBuM! Esports', Fluxo: 'Fluxo W7M', MVK: 'MVK Esports', CFO: 'CTBC Flying Oyster',
  DFM: 'DetonatioN FM', CGA: 'Crest Gaming Act', FENNEL: 'FENNEL', 'Team BDS': 'Team BDS', V3: 'V3 Esports', 'MGN Vikings': 'MGN Vikings Esports',
  'Team Heretics': 'Team Heretics', DCG: 'Deep Cross Gaming', 'PSG Talon': 'PSG Talon', NASR: 'NASR', R7: 'Rainbow7', Rensga: 'Rensga Esports',
  'LØS': 'LØS', LOUD: 'LOUD', FURIA: 'FURIA', INTZ: 'INTZ', 'Beşiktaş': 'Beşiktaş Esports', 'Fenerbahçe': 'Fenerbahçe', S2V: 'S2V Esports',
};
// LCK·LCK CL에 없던 한국 팀(KeSPA컵 지역 대표·아마추어)은 경력에서 제외
const NON_LEAGUE_KR = (name) => /^(Seoul|Busan|Daejeon|Gangwon|Gwangju|Gyeonggi|Gyeongnam|Incheon|Jeju|Jeonnam|Sejong|Ulsan|GC Busan Rising Star|Team GameUp Korean Edition|Game Coach Academy|Become a Pro Gamer|Shadow .+)$/.test(name) || /[가-힣]/.test(name);
const isAcademy = (name) => ACADEMY_RE.test(name) || name in ACADEMY_OF;
const baseOrg = (name) => {
  if (name in ACADEMY_OF) return orgOf(ACADEMY_OF[name]);
  const b = name.replace(ACADEMY_RE, '').trim();
  return orgOf(ACADEMY_BASE[b] || b);
};
// 같은 구단의 1군·2·3군이 끊김 없이 이어진 구간에 1군 경력이 하나라도 있으면 전부 1군 경력 하나로 합친다
//   (2군→1군 콜업, 1군→2군 강등 후 재콜업 모두). 이름·로고는 그 구간 마지막 1군 이름. 1군이 없는 2군 구간은 그대로.
const foldAcademy = (list) => {
  const out = [];
  let run = [];
  let side = [];
  const flush = () => {
    out.push(...side); // 겹친 팀은 구간보다 앞(오래된 쪽)에 둔다
    const main = run.filter((c) => !isAcademy(c.team));
    let name = (main.length ? main : run)[(main.length ? main : run).length - 1].team;
    // nameTo: 그 이름을 마지막으로 쓴 시즌 — 로고를 표시 이름과 같은 시기로 맞춘다
    let nameTo = Math.max(...run.filter((c) => c.team === name).map((c) => c.to));
    // 1군 이후 2군으로 뛴 시즌에 구단명이 바뀌었으면 마지막 2군 이름의 1군명으로(예: Quantum KDF 1군 2024 → DNS 2군 2026 ⇒ DN SOOPers)
    const lastA = run[run.length - 1];
    if (main.length && isAcademy(lastA.team) && lastA.to > nameTo && ACADEMY_RE.test(lastA.team)) { name = lastA.team.replace(ACADEMY_RE, ''); nameTo = lastA.to; }
    out.push({ team: name, from: Math.min(...run.map((c) => c.from)), to: Math.max(...run.map((c) => c.to)), nameTo });
    run = []; side = [];
  };
  for (const c of list) {
    const prev = run[run.length - 1];
    const runTo = run.length ? Math.max(...run.map((x) => x.to)) : -1;
    if (prev && baseOrg(prev.team) === baseOrg(c.team) && c.from <= runTo + 1) run.push(c);
    // 같은 기간에 겹친 다른 팀(지역·아마추어 팀 등)은 구간을 끊지 않고 따로 둔다
    //   구간 마지막 시즌까지 이어진 팀은 시즌 중 이적이므로 새 구간으로(예: Diable BFX→NS 2026)
    else if (prev && c.to < runTo) side.push(c);
    else { if (run.length) flush(); run = [c]; }
  }
  if (run.length) flush();
  return out;
};
// 연속된 같은 구단 기간을 하나로 합치고, 표시 이름은 가장 최근 이름으로.
// 한글 이름 팀(아마추어 대회 팀) 제외 — LCK·LCK CL·KeSPA CUP·KeG 참가 팀이면 아래 목록에 넣어 남긴다.
//   (현재 경력 데이터의 한글 팀명은 모두 아마추어 대회 팀이라 비어 있음)
const KOREAN_NAME_KEEP = new Set([]);
const isAmateurKorean = (name) => /[가-힣]/.test(name) && !KOREAN_NAME_KEEP.has(name);
const mergeCareer = (list0) => {
  const list = foldAcademy(list0.filter((c) => !isAmateurKorean(c.team)).map((c) => ({ ...c })));
  const out = [];
  for (const c of list) {
    const last = out[out.length - 1];
    if (last && orgOf(last.team) === orgOf(c.team) && c.from <= last.to + 1) { last.to = Math.max(last.to, c.to); last.team = c.team; last.nameTo = c.nameTo ?? c.to; continue; }
    out.push({ ...c });
  }
  return out;
};
// 활동 시즌 표기: 2015-2019 / 1시즌이면 2020
// 경력 표시 이름 — Leaguepedia는 현재 구단명 하나로 기록하므로 그 시즌 공식 명칭으로(승부예측 페이지 과거 연도 표기와 같은 기준)
const ERA_CAREER_NAME = { 'JD Gaming': (y) => (y >= 2024 ? 'JDG Intel Esports' : 'JDG Intel Esports Club') };
const careerName = (c) => ERA_CAREER_NAME[c.team]?.(c.nameTo ?? c.to) || c.team;
const fmtYears = (c) => (c.from === c.to ? String(c.from) : `${c.from}-${c.to}`);
const pct = (x) => (x == null ? '-' : `${Math.round(x * 100)}%`);

// 2027 계약 확정(basis '계약') 선수 → 팀 약칭 (스토브리그 데이터)
const CONTRACT_2027 = {};
// esports ID 없는 계약 선수용 임시 페이지(/player/n-이름) — ID가 생기면 로스터 쪽 링크가 자동으로 실제 ID로 바뀜
const CONTRACT_INFO = {};
for (const tm of stove2027.teams || []) for (const [role, v] of Object.entries(tm.players || {})) for (const pl of [].concat(v)) if (pl?.basis === '계약' && pl.name) {
  CONTRACT_2027[pl.name.toLowerCase()] = tm.short;
  CONTRACT_INFO[pl.name.toLowerCase()] = { name: pl.name, role, note: '' };
}
// 전 리그 2027 계약 확정 선수(TPR, Leaguepedia 기준) — LCK는 위 스토브리그 데이터 우선. 예측 선수는 제외
for (const tm of tpr.teams || []) for (const pl of tm.players || []) {
  const n = pl.name.toLowerCase();
  CONTRACT_INFO[n] ??= { name: pl.name, role: { Bot: 'bottom', Support: 'support' }[pl.role] || pl.role.toLowerCase(), note: '', short: tm.short };
  if (!pl.predicted) CONTRACT_2027[n] ??= tm.short;
}
// LoL Hall of Legends 헌액 선수(2024 Faker · 2025 Uzi · 2026 Caps)
const HALL_OF_LEGENDS = new Set(['faker', 'uzi', 'caps']);
// 선수 ID → { player, teamShort }
const findPlayer = (id) => {
  for (const [short, r] of Object.entries(rosters.rosters || {})) {
    const p = (r.players || []).find((x) => x.id === id);
    if (p) return { player: p, teamShort: short, roster: r };
  }
  return null;
};

const Stat = ({ label, value, sub }) => (
  <div className="p-3 lg:p-5 rounded-xl text-center lg:text-left bg-[#232733]/80 border border-white/[0.08]">
    <div className="text-[11px] lg:text-xs text-white/50 font-bold mb-1 lg:mb-2">{label}</div>
    <div className="tabular-nums font-black text-white/90 text-base sm:text-lg lg:text-3xl">{value}</div>
    {sub && <div className="tabular-nums text-[11px] text-white/50 mt-0.5 lg:mt-1">{sub}</div>}
  </div>
);

// ID가 없던 선수(복귀·신규 계약)의 경력은 이름으로 저장돼 있음 → 나중에 lolesports ID가 생겨도(예: Deft) 이어지게 이름으로도 찾음
const careerOf = (id, name) => playerCareers.players?.[id] || playerCareers.players?.[String(name || '').trim().toLowerCase()] || [];

const PlayerPage = () => {
  const { playerId: rawId } = useParams();
  // 계약 임시 ID(n-이름)여도 기록에 같은 이름의 lolesports ID가 있으면 그 ID로 (예전 경력·기록 연결)
  const playerId = rawId.startsWith('n-') ? (Object.keys(playerStats.players || {}).find((k) => stripTag(playerStats.players[k].name).toLowerCase() === rawId.slice(2)) || rawId) : rawId;
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, [playerId]);
  // 지난 시즌 기록(Leaguepedia, 2011~) — 용량이 커서 따로 불러옴
  const [py, setPy] = useState(null);
  const [year, setYear] = useState(null);
  useEffect(() => { import('../data/lolPlayerYears.json').then((m) => setPy(m.default)).catch(() => {}); }, []);
  useEffect(() => { setYear(null); }, [playerId]);

  const found = findPlayer(playerId);
  const s = playerStats.players?.[playerId];
  // 로스터 밖 선수(복귀 예정·명예의 전당) — 경력만 표시
  const extra = !found && !s ? extraPlayers.players?.[playerId] || (playerId.startsWith('n-') ? CONTRACT_INFO[playerId.slice(2)] : null) : null;
  if (!found && !s && !extra) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a1428] via-[#1e2328] to-[#0a1428] flex items-center justify-center text-white">
        <div className="text-center">
          <p className="text-white/50 text-lg font-bold">선수를 찾을 수 없습니다</p>
          <button onClick={() => navigate(-1)} className="mt-4 text-sm text-white/40 hover:text-white/70">← 돌아가기</button>
        </div>
      </div>
    );
  }
  // 로스터 밖 선수(2군 등)는 경기 데이터 이름에 팀 약칭이 붙어 있음("T1A Cloud") → 닉네임만
  // 경기 데이터 이름은 팀 약칭이 붙어 있음("T1A Cloud", 띄어쓰기 없는 "OMGJuhan") → 닉네임만
  const p = found?.player || extra || { name: stripTag(s.name), role: s.role, ...extraPlayers.players?.[playerId] };
  const team = found ? gprTeamMap[found.teamShort] : null;
  const teamLogo = team?.logo || found?.roster?.team?.image;
  const realName = [p.lastName, p.firstName].filter(Boolean).join(' ');
  // Worlds 우승 선수 → 우승 당시 팀의 배경(팀 페이지와 같은 이미지)
  const career = mergeCareer((careerOf(playerId, p.name)).filter((c) => !NON_LEAGUE_KR(c.team)));
  // 2027 소속 확정: 같은 팀이면 현재 팀 기간을 2027까지, 다른 팀이면 별도 표시
  const t27 = CONTRACT_2027[String(p.name || '').trim().toLowerCase()] || extra?.short; // 로스터 이름 끝 공백("Cloud ") 있음
  // 잔류 = 2027 팀이 지금 로스터 팀이고 경력 마지막 팀도 같은 구단일 때만. lolesports 로스터가 이미 새 팀으로 바뀐 이적생(예: BFX→KT)은 이적으로 처리
  const curOrg = found && orgOf(team?.name || found.roster?.team?.name || found.teamShort);
  const stay27 = t27 && found && t27 === found.teamShort && (!career.length || orgOf(career[career.length - 1].team) === curOrg);
  if (stay27 && career.length) career[career.length - 1] = { ...career[career.length - 1], to: 2027 };
  // 다른 팀과 2027 계약이 확정됐으면 그 팀(2027)을 이적 목록 맨 위에 둔다
  const next27 = t27 && !stay27 && (found || extra || s) ? { team: (gprTeamMap[t27] || PLANNED_TEAMS[t27])?.name || t27, from: 2027, to: 2027 } : null;
  // 1군 로스터(lolesports)에 있어도 1군 출전이 KeSPA CUP뿐이면(예: Haetae — KeSPA CUP만 T1, 나머지 T1A) 1군 선수로 치지 않고 경력상 마지막 팀을 소속으로 표시, 후보 표시 없음
  const rawCareer0 = careerOf(playerId, p.name);
  const acadNow = !!(found && !next27 && kespaOnly(playerId));
  const acadC = acadNow && rawCareer0[rawCareer0.length - 1]; // 2군 이름 그대로(1군과 합쳐지기 전)
  // 연도별 기록: 올해는 lolesports(CtO 포함), 지난 시즌은 Leaguepedia. 동명이인은 그 해 경력 팀(같은 구단)으로 구분
  const rawCareer = careerOf(playerId, p.name);
  const pastOf = (y) => {
    const list = py?.years?.[y]?.[String(p.name || '').trim().toLowerCase()];
    if (!list) return null;
    const teams = rawCareer.filter((c) => c.from <= y && y <= c.to).map((c) => orgOf(c.team.replace(ACADEMY_RE, '')));
    const mine = rawCareer.length ? list.filter((e) => teams.includes(orgOf(e[0].replace(ACADEMY_RE, '')))) : [list.slice().sort((a, b) => b[2] - a[2])[0]];
    if (!mine.length) return null;
    const v = Array(11).fill(0); const ch = {}; let vs = 0, vsMin = 0;
    for (const e of mine) { e.slice(2, 13).forEach((x, i) => (v[i] += x)); for (const [c, n] of e[13]) ch[c] = (ch[c] || 0) + n; vs += e[14] || 0; vsMin += e[15] || 0; }
    const [g, , K, D, A, cs, go, min, dm, tdm, tk] = v;
    const r1 = (x) => Math.round(x * 10) / 10;
    return { games: g, k: r1(K / g), d: r1(D / g), a: r1(A / g), kda: Math.round(((K + A) / Math.max(D, 1)) * 100) / 100,
      // shortcut: 옛 경기는 골드 기록이 일부 빠져 있음(경기당 8천 미만이면 미표시), 정확히 하려면 골드 있는 경기 시간만 따로 수집
      csm: min ? r1(cs / min) : '-', gpm: min && go / g > 8000 ? Math.round(go / min) : '-', dmgShare: tdm ? dm / tdm : null, kp: tk ? (K + A) / tk : null,
      vspm: vsMin ? Math.round((vs / vsMin) * 100) / 100 : '-', // 시야점수/분 — 시야점수 기록이 있는 경기(대략 2017~)만
      champions: Object.entries(ch).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([c, n]) => [c.replace(/^Wukong$/, 'MonkeyKing').replace(/ &.*$/, '').replace(/^Renata Glasc$/, 'Renata').replace(/[^A-Za-z]/g, ''), n]) };
  };
  const cur = String(playerStats.season);
  const years = [...(s ? [cur] : []), ...Object.keys(py?.years || {}).filter((y) => y !== cur && pastOf(+y)).sort((a, b) => b - a)];
  const sel = year && years.includes(year) ? year : years[0];
  // 올해 기록(lolesports)엔 시야점수가 없어 Leaguepedia 올해 기록에서 가져옴
  const st = sel === cur ? s && { ...s, vspm: pastOf(+cur)?.vspm ?? '-' } : sel && pastOf(+sel);
  const bgKey = PLAYER_WORLDS_TEAM[String(p.name || '').split(' ').pop().toLowerCase()];

  return (
    <div className="lol-page relative overflow-hidden min-h-screen bg-gradient-to-br from-[#0a1428] via-[#1e2328] to-[#0a1428] p-4 md:p-8 text-white">
      <ChampionBackground bgKey={bgKey} resetKey={playerId} />
      <div className="relative w-full text-left">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-white/40 hover:text-white/70 transition-colors text-sm font-bold mb-6">
          <ChevronLeft size={16} />
          돌아가기
        </button>

        {/* 넓은 화면: 왼쪽 선수 정보·경력 / 오른쪽 시즌 기록이 남은 너비 전부. 좁은 화면: 위아래로 쌓임 */}
        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] lg:items-start">
        {/* 선수 헤더 */}
        <div className="flex items-center gap-5 pb-8 border-b border-white/[0.08] lg:flex-col lg:items-stretch lg:p-5 lg:rounded-2xl lg:border lg:bg-[#232733]/80">
          <div className="w-24 h-24 lg:w-full lg:h-auto lg:aspect-square rounded-2xl overflow-hidden bg-white/5 shrink-0">
            {p.image && <img src={p.image} alt={p.name} className="w-full h-full object-cover" style={photoFocus(p.image)} onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
          </div>
          <div className="min-w-0">
            <h1 className="!my-0 !leading-normal text-2xl md:text-3xl lg:text-4xl font-black tracking-[-0.02em] text-white truncate">{p.name}</h1>
            {realName && <p className="text-white/50 text-sm mt-0.5">{realName}</p>}
            <div className="flex items-center gap-3 mt-2 text-sm text-white/60 flex-wrap">
              <span className="inline-flex items-center gap-1"><RoleIcon role={p.role} size={16} /></span>
              {HALL_OF_LEGENDS.has(String(p.name || '').trim().toLowerCase()) && <span className="text-[11px] font-black text-[#E8C77E] border border-[#E8C77E]/40 rounded px-1.5">명예의 전당</span>}
              {extra && !next27 && <span className="text-[11px] font-bold text-white/40">{extra.note}</span>}
              {(found || next27) && (
                <button onClick={() => navigate(`/lol/prediction/team/${next27 ? t27 : found.teamShort}`)} className="inline-flex items-center gap-1.5 font-bold text-white/80 hover:text-white">
                  <AutoContrastLogo src={next27 ? (gprTeamMap[t27] || PLANNED_TEAMS[t27])?.logo : acadNow ? logoOfTeam(acadC.team, acadC.to) : teamLogo} className="w-5 h-5 object-contain" />
                  {next27 ? next27.team : acadNow ? acadC.team : (team?.name || found.teamShort)}
                  {next27 ? <span className="font-normal text-white/45">(2027)</span> : acadNow ? <span className="font-normal text-white/45">({fmtYears(acadC)})</span> : career.length > 0 && <span className="font-normal text-white/45">({fmtYears(career[career.length - 1])})</span>}
                </button>
              )}
              {p.starter === false && !next27 && !acadNow && <span className="text-[11px] font-bold text-white/40 border border-white/15 rounded px-1">후보</span>}
            </div>
            {/* 역대 팀 — 팀 이름(입단 시즌 - 마지막 활동 시즌), 1시즌이면 팀 이름(시즌). 출처 Leaguepedia */}
            {(career.length > 1 || next27 || extra || (!found && career.length > 0)) && (
              <ul className="mt-2 flex flex-col gap-1 text-xs text-white/55 lg:mt-5 lg:pt-5 lg:border-t lg:border-white/[0.08] lg:gap-2 lg:text-sm">
                {(next27 || extra || !found ? career.slice() : career.slice(0, -1)).reverse().map((c, i) => {
                  const lg = logoOfTeam(c.team, c.nameTo ?? c.to);
                  return (
                    <li key={i} className="flex items-center gap-1.5">
                      {lg ? <AutoContrastLogo src={lg} className="w-4 h-4 object-contain shrink-0" onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} /> : <span className="w-4 h-4 shrink-0" />}
                      <span>{careerName(c)}({fmtYears(c)})</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {st ? (
          <div className="min-w-0">
            <h2 className="flex items-center text-xs font-black text-white/50 mb-3">
              {years.length > 1 ? <YearDropdown years={years} value={sel} onChange={(y) => setYear(String(y))} ariaLabel="시즌 선택" /> : sel} <span className="ml-1">시즌 기록</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
              <Stat label="경기" value={st.games} />
              <Stat label="KDA" value={st.kda} sub={`${st.k} / ${st.d} / ${st.a}`} />
              <Stat label="CS/분" value={st.csm} />
              <Stat label="골드/분" value={st.gpm} />
              <Stat label="시야점수/분" value={st.vspm ?? '-'} />
              <Stat label="DMG 비중" value={pct(st.dmgShare)} />
              <Stat label="킬 관여" value={pct(st.kp)} />
              {/* 챔피언에게 가한 피해/분(Leaguepedia, 주요 리그·국제대회) — 해당 연도 기록 없으면 숨김 */}
              {(() => { const g = champDamage.players?.[stripTag(p.name).trim().toLowerCase()]?.[sel]; return g && <Stat label="DMG/분" value={g.dpm.toLocaleString()} sub={<>주요 대회 {g.g}경기 · <a href="https://lol.fandom.com" target="_blank" rel="noreferrer" className="underline">Leaguepedia</a> (CC BY-SA)</>} />; })()}
            </div>


            {st.champions?.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xs font-black text-white/50 mb-3">주 챔피언</h2>
                <div className="flex flex-col gap-1.5 lg:gap-3 lg:p-5 lg:rounded-xl lg:border lg:border-white/[0.08] lg:bg-[#232733]/80">
                  {st.champions.map(([c, n]) => (
                    <div key={c} className="flex items-center gap-3 text-sm">
                      {/* 챔피언 아이콘(CommunityDragon, 챔피언 alias 기준) — 로드 실패 시 이름으로 대체 */}
                      <img src={`https://cdn.communitydragon.org/latest/champion/${c}/square`} alt={c} title={c}
                        className="w-8 h-8 lg:w-11 lg:h-11 rounded-md object-cover shrink-0 bg-white/5"
                        onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('span'), { textContent: c, className: 'w-8 text-[10px] font-bold text-white/70 truncate' })); }} />
                      <div className="flex-1 h-2 rounded bg-white/5 overflow-hidden">
                        <div className="h-full bg-white/40" style={{ width: `${(n / st.games) * 100}%` }} />
                      </div>
                      <span className="w-10 text-right tabular-nums lg:text-base text-white/60">{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <p className="text-white/25 text-[11px] mt-6">경기당 평균 · 출처 {sel === cur ? 'lolesports' : 'Leaguepedia'} 경기 데이터</p>
          </div>
        ) : (
          <p className="text-white/30 text-sm text-center py-16">시즌 기록 없음</p>
        )}
        </div>
        <Highlights playerId={playerId} />
      </div>
    </div>
  );
};

export default PlayerPage;
