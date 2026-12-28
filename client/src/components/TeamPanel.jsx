// client/src/components/TeamPanel.jsx
import AutoContrastLogo from './AutoContrastLogo';
import React, { useEffect } from 'react';
import { kespaOnly } from '../utils/kespaOnly';
import RoleIcon from './RoleIcon';
import { X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PLANNED_TEAMS } from '../utils/plannedTeams';
import rosters from '../data/lolRosters.json';
import gprTeamsData from '../data/gprTeams.json';
import gpr from '../data/lolGpr.json';
import { textOn } from '../utils/colorContrast';
// 팀 상세 페이지와 같은 로스터(2027 시즌 전에는 계약 확정 선수만)
import { contracted2027 } from '../pages/TeamPage';
import { photoFocus } from '../utils/photoFocus';

const gprTeamMap = Object.fromEntries(gprTeamsData.teams.map(t => [t.short, t]));
const leagueColorMap = Object.fromEntries(gpr.regions.map(r => [r.key.toLowerCase(), r.color]));

const ROLE_ORDER = ['top', 'jungle', 'mid', 'bottom', 'support'];

const TeamPanel = ({ teamShort, onClose, onNavigate }) => {
  const team = gprTeamMap[teamShort] || PLANNED_TEAMS[teamShort];
  const roster = rosters.rosters[teamShort];
  const leagueColor = leagueColorMap[team?.league?.toLowerCase()] || '#888';
  const navigate = useNavigate();

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!team) return null;

  const c27 = contracted2027(teamShort);
  const list = c27 || (roster?.players || []).filter((x) => !kespaOnly(x.id));
  const playersByRole = {};
  for (const p of list) {
    if (!playersByRole[p.role]) playersByRole[p.role] = [];
    playersByRole[p.role].push(p);
  }

  return (
    <>
      {/* 배경 오버레이 (모바일에서만 반투명) */}
      <div
        className="fixed inset-0 z-40 lg:hidden"
        style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        onClick={onClose}
      />

      {/* 패널 */}
      <div
        className="lol-page fixed top-0 right-0 h-full z-50 flex flex-col text-left shadow-[-24px_0_48px_-12px_rgba(0,0,0,0.6)]"
        style={{
          width: 'min(360px, 100vw)',
          background: `radial-gradient(420px 220px at 100% 0%, color-mix(in srgb, ${leagueColor} 15%, transparent), transparent 70%), #141924`,
          borderLeft: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* 헤더 */}
        <div className="flex items-start gap-3 px-5 pt-5 pb-4 shrink-0 border-b border-white/[0.06]">
          {team.logo && (
            <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
              <AutoContrastLogo src={team.logo} alt={team.short} className="w-8 h-8 object-contain" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <span className="inline-block text-[10px] font-black tracking-[0.12em] px-1.5 py-px rounded mb-1 border border-white/15"
              style={{ backgroundColor: leagueColor, color: textOn(leagueColor) }}>
              {team.league}
            </span>
            <div className="font-black text-white text-lg leading-normal tracking-[-0.02em] truncate">{team.name}</div>
            <div className="flex items-center gap-3 mt-1 text-xs text-white/45 tabular-nums">
              <span>{team.planned ? 'TPR' : 'GPR'} <span className="font-bold text-white/85">{(team.planned ? team.tpr : team.score) ?? '-'}</span></span>
              {team.planned && <span className="font-bold text-violet-300/80" title="2027 리그 참가 예정 — 공식 발표 전(언론 보도 기준)">예정</span>}
              {team.w != null && <span>{team.w}승 {team.l}패</span>}
            </div>
          </div>
          <button onClick={onClose} aria-label="닫기" className="shrink-0 -mr-1.5 p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#C8963E]">
            <X size={18} />
          </button>
        </div>

        {/* 선수 목록 */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {list.length > 0 ? (
            <div className="flex flex-col gap-5">
              {ROLE_ORDER.map(role => {
                const players = playersByRole[role];
                if (!players?.length) return null;
                return (
                  <div key={role}>
                    <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.12em] text-white/35">
                      <RoleIcon role={role} size={15} className="opacity-70" />
                      <span className="flex-1 h-px bg-white/[0.06] ml-1" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {players.map(p => (
                        <div key={p.name} onClick={p.id ? () => navigate(`/lol/prediction/player/${p.id}`) : undefined}
                          {...(p.id && { role: 'link', tabIndex: 0, onKeyDown: (e) => { if (e.key === 'Enter') navigate(`/lol/prediction/player/${p.id}`); } })}
                          className={`group flex items-center gap-3 p-2 rounded-xl bg-[#232733] border border-white/[0.08] transition-colors${p.id ? ' cursor-pointer hover:bg-[#2a2f3d] hover:border-white/15 focus-visible:outline-2 focus-visible:outline-[#C8963E]' : ''}`}
                          style={{ opacity: p.starter === false ? 0.55 : 1 }}>
                          <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-white/5">
                            {p.image
                              ? <img src={p.image} alt={p.name} className="w-full h-full object-cover" style={photoFocus(p.image)}
                                  onError={e => { e.currentTarget.style.display = 'none'; }} />
                              : <div className="w-full h-full flex items-center justify-center text-white/20 text-xs">?</div>
                            }
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-white text-sm leading-tight tracking-[-0.01em]">{p.name}</span>
                              {p.starter === false && <span className="text-[9px] font-bold text-white/45 border border-white/15 rounded px-1">후보</span>}
                            </div>
                            {(p.firstName || p.lastName) && (
                              <div className="text-white/35 text-xs mt-0.5 truncate">
                                {[p.firstName, p.lastName].filter(Boolean).join(' ')}
                              </div>
                            )}
                          </div>
                          {p.id && <ArrowRight size={14} className="shrink-0 text-white/0 group-hover:text-white/40 transition-colors" />}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-white/30 text-sm text-center py-12">선수 정보 없음</p>
          )}
        </div>

        {/* 상세 페이지 버튼 */}
        <div className="px-5 py-4 shrink-0 border-t border-white/[0.06]">
          <button
            onClick={onNavigate}
            className="w-full flex items-center justify-center gap-2 h-11 rounded-full border border-white/15 font-bold text-sm transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ backgroundColor: leagueColor, color: textOn(leagueColor) }}
          >
            상세 페이지
            <ArrowRight size={15} />
          </button>
          <p className="text-white/25 text-[10px] text-center mt-2">한 번 더 클릭해도 이동합니다</p>
        </div>
      </div>
    </>
  );
};

export default TeamPanel;
