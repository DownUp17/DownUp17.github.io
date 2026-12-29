// client/src/pages/TeamPage.jsx
import AutoContrastLogo from '../components/AutoContrastLogo';
import React, { useEffect, useState } from 'react';
import { kespaOnly, academyTeam } from '../utils/kespaOnly';
import RoleIcon from '../components/RoleIcon';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import rosters from '../data/lolRosters.json';
import gprTeamsData from '../data/gprTeams.json';
import gpr from '../data/lolGpr.json';
import teamTitles from '../data/lolTitles.json';
import playerStats from '../data/lolPlayerStats.json';
import leaguesData from '../data/lolLeagues.json';
import { textOn } from '../utils/colorContrast';
import ChampionBackground from '../components/ChampionBackground';
import tpr from '../data/lolTpr.json';
import { PLANNED_TEAMS } from '../utils/plannedTeams';
import extraPlayers from '../data/lolExtraPlayers.json';
import stove from '../data/lckStove2027.json';
import { photoFocus } from '../utils/photoFocus';

const gprTeamMap = Object.fromEntries(gprTeamsData.teams.map(t => [t.short, t]));
const leagueColorMap = Object.fromEntries(gpr.regions.map(r => [r.key.toLowerCase(), r.color]));


const ROLE_ORDER = ['top', 'jungle', 'mid', 'bottom', 'support'];
// lolesports getLeagues — 리그 공식 로고(리그 이름 → 이미지)
const leagueLogo = Object.fromEntries((leaguesData.leagues || []).map((l) => [l.name.toUpperCase(), l.image]));
// 시즌 기록(lolPlayerStats.json, livestats 집계) — esports 선수 ID로 연결
const statOf = (p) => (p?.id ? playerStats.players?.[p.id] : null);
// 2027 시즌 시작 전까지는 TPR 산출에 쓰는 2027 계약 확정 선수만 로스터에 표시(전 리그). 다른 팀에서 온 선수도 포함, 빈 포지션 허용.
// shortcut: 시작일 수기 지정 — 2027 첫 대회 일정이 나오면 맞춰 수정
const STOVE_UNTIL = '2027-01-14';
const ALL_PLAYERS = [...Object.values(rosters.rosters).flatMap((r) => r.players || []), ...Object.entries(extraPlayers.players).map(([id, p]) => ({ ...p, id }))];
const TPR_ROLE = { Top: 'top', Jungle: 'jungle', Mid: 'mid', Bot: 'bottom', Support: 'support' };
// 다른 팀과 2027 '계약'이 확정된 선수(로스터에 남아 있어도 이 팀 2군으로 치지 않음)
const signedElsewhere = (name, short) => (tpr.teams || []).some((t) => t.short !== short && t.players.some((x) => !x.predicted && x.name.trim().toLowerCase() === name.trim().toLowerCase()))
  || stove.teams.some((t) => t.short !== short && Object.values(t.players).flat().some((x) => x?.basis === '계약' && x.name.trim().toLowerCase() === name.trim().toLowerCase()));
export const contracted2027 = (short) => {
  if (new Date().toISOString().slice(0, 10) >= STOVE_UNTIL) return null;
  // TPR 대상 팀이 아니면(계약 확정 선수 0명 등) 빈 로스터
  const tm = tpr.teams?.find((t) => t.short === short);
  // 스토브리그 '계약'(공식 발표) 선수도 포함 — 다른 팀과 '계약'이 확정된 선수는 TPR 명단에서 제외
  const lc = (n) => n.toLowerCase();
  const signed = stove.teams.flatMap((t) => Object.entries(t.players).flatMap(([role, p]) => [].concat(p).filter((x) => x.basis === '계약').map((x) => ({ team: t.short, role, name: x.name }))));
  const mine = signed.filter((x) => x.team === short);
  const list = [
    ...(tm?.players || []).filter((s) => !signed.some((x) => x.team !== short && lc(x.name) === lc(s.name))),
    ...mine.filter((x) => !tm?.players?.some((s) => lc(s.name) === lc(x.name))),
  ];
  return list.map((s) => {
    const own = rosters.rosters[short]?.players?.find((p) => p.name.trim().toLowerCase() === s.name.toLowerCase());
    const p = own || ALL_PLAYERS.find((x) => x.name.trim().toLowerCase() === s.name.toLowerCase());
    return { ...(p || { name: s.name, id: `n-${lc(s.name)}` }), role: TPR_ROLE[s.role] || s.role, starter: true };
  });
};

const TeamPage = () => {
  const { teamShort } = useParams();
  const navigate = useNavigate();
  const team = gprTeamMap[teamShort] || PLANNED_TEAMS[teamShort];
  const roster = rosters.rosters[teamShort];
  const leagueColor = leagueColorMap[team?.league?.toLowerCase()] || '#888';
  // 상세 페이지 진입 시 항상 최상단부터 표시(이전 페이지의 스크롤 위치가 남지 않게).
  useEffect(() => { window.scrollTo(0, 0); }, [teamShort]);
  if (!team) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a1428] via-[#1e2328] to-[#0a1428] flex items-center justify-center text-white">
        <div className="text-center">
          <p className="text-white/50 text-lg font-bold">팀을 찾을 수 없습니다</p>
          <button onClick={() => navigate(-1)} className="mt-4 text-sm text-white/40 hover:text-white/70">← 돌아가기</button>
        </div>
      </div>
    );
  }

  // 포지션별 열 — 한 포지션에 여러 명이면 주전 먼저, 후보까지 모두.
  const c27 = contracted2027(teamShort);
  // 로스터는 1·2군 공용 → 2군(2군 팀 소속·KeSPA CUP만 출전·2027 미계약)도 모두 표시, 포지션마다 1군 먼저.
  const all = roster?.players || [];
  const pool = c27 ? [...c27, ...all.filter((x) => !c27.some((c) => c.name.toLowerCase() === x.name.trim().toLowerCase()) && !signedElsewhere(x.name, teamShort) && !tpr.left?.[teamShort]?.includes(x.name.trim().toLowerCase())).map((x) => ({ ...x, academy: true }))]
    : all.map((x) => (kespaOnly(x.id) ? { ...x, academy: true } : x));
  // 현재 로스터만 — 2군 표시 선수 중 경력(Leaguepedia) 마지막 팀이 다른 팀이면 이미 떠난 선수로 보고 제외
  const base = (roster?.team?.name || team.name || '').toLowerCase();
  const current = (p) => { const t = academyTeam(p.id)?.trim().toLowerCase(); return !p.academy || !t || !base || t.startsWith(base); };
  const columns = ROLE_ORDER.map((role) => pool.filter((p) => p.role === role && current(p))
    .sort((x, y) => (!!x.academy - !!y.academy) || ((x.starter === false) - (y.starter === false))));
  const starters = columns.flat();
  // 우승 경력 — API에 없어 수기 관리(lolTitles.json). 팀 약칭 → [{ name, detail }].
  const titles = teamTitles.titles?.[teamShort] || [];

  return (
    <div className="lol-page relative overflow-hidden min-h-screen bg-gradient-to-br from-[#0a1428] via-[#1e2328] to-[#0a1428] p-6 md:p-12 text-white">
      <ChampionBackground bgKey={teamShort} resetKey={teamShort} />
      <div className="relative max-w-3xl mx-auto text-left">

        {/* 뒤로가기 */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 h-8 pl-2 pr-3 rounded-full border border-white/10 bg-black/20 backdrop-blur-sm text-white/55 hover:text-white hover:border-white/25 transition-colors text-xs font-bold mb-10 focus-visible:outline-2 focus-visible:outline-[#C8963E]"
        >
          <ChevronLeft size={16} />
          돌아가기
        </button>

        {/* 팀 헤더 */}
        <div className="flex items-center gap-5 md:gap-6 mb-10 pb-8 border-b border-white/[0.08]">
          {(team.logo || roster?.team?.image) && (
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <AutoContrastLogo src={team.logo || roster.team.image} alt={team.short} className="w-14 h-14 md:w-16 md:h-16 object-contain" />
            </div>
          )}
          <div className="min-w-0">
            <span
              className="inline-flex items-center gap-1 text-[11px] font-black tracking-[0.1em] px-2 py-0.5 rounded-md mb-2 border border-white/15"
              style={{ backgroundColor: leagueColor, color: textOn(leagueColor) }}
            >
              {leagueLogo[team.league?.toUpperCase()] && <img src={leagueLogo[team.league.toUpperCase()]} alt="" className="w-3.5 h-3.5 object-contain" />}
              {team.league}
            </span>
            <h1 className="text-3xl md:text-[40px] leading-[1.1] font-black tracking-[-0.03em] text-white">{team.name}</h1>
            <div className="flex items-center gap-2 mt-3 flex-wrap text-xs tabular-nums">
              <span className="px-2.5 h-7 inline-flex items-center gap-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50">{team.planned ? 'TPR' : 'GPR'} <span className="font-bold text-white">{(team.planned ? team.tpr : team.score) ?? '-'}</span></span>
              {team.planned && <span className="px-2.5 h-7 inline-flex items-center rounded-full border border-violet-300/30 text-violet-300/80 font-bold" title="2027 리그 참가 예정 — 공식 발표 전(언론 보도 기준)">예정</span>}
              {team.w != null && <span className="px-2.5 h-7 inline-flex items-center rounded-full bg-white/[0.06] border border-white/[0.08] text-white/80 font-bold">{team.w}승 {team.l}패</span>}
              {roster?.team?.homeLeague?.region && <span className="px-2.5 h-7 inline-flex items-center rounded-full bg-white/[0.06] border border-white/[0.08] text-white/50">{roster.team.homeLeague.region}</span>}
            </div>
          </div>
        </div>

        {/* 주전 선수 — 역할 순서대로 가로 일렬 배치 */}
        {starters.length > 0 ? (
          <div>
            <h2 className="text-[11px] font-bold tracking-[0.15em] text-white/40 mb-4">{c27 ? '선수' : '로스터'}</h2>
            <div className="grid grid-cols-5 gap-2 sm:gap-3 items-start">
              {columns.map((col, ci) => (<div key={ci} className="flex flex-col gap-2 sm:gap-3">{col.map(p => (
                <div
                  key={p.name}
                  onClick={p.id ? () => navigate(`/lol/prediction/player/${p.id}`) : undefined}
                  {...(p.id && { role: 'link', tabIndex: 0, onKeyDown: (e) => { if (e.key === 'Enter') navigate(`/lol/prediction/player/${p.id}`); } })}
                  className={`flex flex-col items-center text-center p-2 sm:p-3 rounded-2xl bg-[#232733]/80 backdrop-blur-sm border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]${p.id ? ' cursor-pointer transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#2a2f3d]/90 focus-visible:outline-2 focus-visible:outline-[#C8963E]' : ''}`}
                >
                  <div className="w-full aspect-square max-w-[80px] rounded-xl overflow-hidden bg-white/5 mb-2.5">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                        style={photoFocus(p.image)}
                        onError={e => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/20 text-xs">?</div>
                    )}
                  </div>
                  <span className="font-black text-white text-sm sm:text-base leading-normal tracking-[-0.01em] truncate max-w-full">{p.name}</span>
                  <span
                    className="mt-1.5 text-[10px] sm:text-xs font-black px-2 py-0.5 rounded-lg"
                    style={{ backgroundColor: leagueColor + '25', color: leagueColor }}
                  >
                    <RoleIcon role={p.role} size={16} className="align-middle" />
                  </span>
                  {statOf(p) && (
                    <div className="mt-2 pt-2 w-full border-t border-white/[0.06] text-[10px] sm:text-xs text-white/45 leading-snug tabular-nums">
                      <div>KDA <span className="text-white/85 font-bold">{statOf(p).kda}</span></div>
                      <div>골드/분 {statOf(p).gpm}</div>
                    </div>
                  )}
                  {!p.academy && p.starter === false && <span className="mt-1 text-[10px] font-bold text-white/40 border border-white/15 rounded px-1">후보</span>}
                </div>
              ))}</div>))}
            </div>
          </div>
        ) : (
          <p className="text-white/30 text-sm text-center py-16">{c27 ? '2027 계약 확정 선수 없음' : '선수 정보 없음'}</p>
        )}

        {/* 우승 경력 */}
        {titles.length > 0 && (
          <div className="mt-10">
            <h2 className="text-[11px] font-bold tracking-[0.15em] text-white/40 mb-4">우승 경력 <span className="text-white/25 tabular-nums">{titles.length}</span></h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {titles.map((t, i) => {
                const fg = t.gradient ? '#fff' : (t.color ? textOn(t.color) : 'rgba(255,255,255,0.9)');
                const bg = t.gradient
                  ? { backgroundImage: t.gradient, backgroundOrigin: 'border-box', backgroundClip: 'border-box' }
                  : { backgroundColor: t.color || 'rgba(255,255,255,0.04)' };
                // 클릭 시 해당 대회로 이동 — link: { tab, year?, event?, sub? }
                const href = t.link ? (() => {
                  const q = new URLSearchParams();
                  if (t.link.year) q.set('year', t.link.year);
                  if (t.link.event) q.set('event', t.link.event);
                  if (t.link.sub) q.set('sub', t.link.sub);
                  const qs = q.toString();
                  return `/lol/prediction/${t.link.tab}${qs ? `?${qs}` : ''}`;
                })() : null;
                return (
                  <div
                    key={i}
                    role={href ? 'link' : undefined}
                    tabIndex={href ? 0 : undefined}
                    onClick={href ? () => { navigate(href); window.scrollTo(0, 0); } : undefined}
                    onKeyDown={href ? (e) => { if (e.key === 'Enter') { navigate(href); window.scrollTo(0, 0); } } : undefined}
                    className={`px-3.5 py-3 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]${href ? ' cursor-pointer transition-all hover:brightness-110 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white' : ''}`}
                    style={{ ...bg, border: `1px solid ${t.gradient ? 'transparent' : 'rgba(255,255,255,0.12)'}` }}
                  >
                    <span className="font-bold text-sm" style={{ color: fg }}>{t.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <p className="text-white/25 text-[11px] text-right mt-10 pt-4 border-t border-white/[0.06]">
          출처: {team.planned ? `Leaguepedia (CC BY-SA) · ${tpr.generatedAt.slice(0, 10)}` : `lolesports.com · ${rosters.updatedAt}`} 기준
        </p>
      </div>
    </div>
  );
};

export default TeamPage;
