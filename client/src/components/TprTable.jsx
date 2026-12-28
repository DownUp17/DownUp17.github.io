// TPR(TotalDU 자체 레이팅) — 팀별 2027 계약 확정 선수만, 선수별 이전 팀 GPR(월즈 종료 시점) 평균. 데이터: scripts/buildTpr.mjs → lolTpr.json
//   UI는 GprTable과 같은 표(리그 필터·점수 막대).
import React, { useState } from 'react';
import tpr from '../data/lolTpr.json';
import gpr from '../data/lolGpr.json';
import { TeamLogo } from './GprTable';
import { textOn, lighten } from '../utils/colorContrast';

const leagueColor = Object.fromEntries(gpr.regions.map((r) => [r.key, r.color]));
const ranked = [...(tpr.teams || [])].sort((a, b) => b.tpr - a.tpr);
const maxScore = Math.max(...ranked.map((t) => t.tpr));
const minScore = Math.min(...ranked.map((t) => t.tpr)); // 최저 팀 = 막대 0%
const rankOf = {};
ranked.forEach((t, i) => { rankOf[t.short] = i > 0 && ranked[i - 1].tpr === t.tpr ? rankOf[ranked[i - 1].short] : i + 1; });
// 참가 예정 팀 중 영입 선수가 없어 TPR을 못 낸 팀 → 표 맨 아래 '-'로 표시
const plannedPending = (tpr.pending || []).filter((t) => t.planned).map((t) => ({ ...t, tpr: null, players: [], coverage: '0/0', roles: 0 }));
const leagues = [...gpr.regions].sort((a, b) => b.score - a.score).filter((r) => ranked.some((t) => t.league === r.key));
const rosterText = (t) => t.players.map((p) => `${p.name}${p.prevGpr != null ? `${p.predicted ? ' [예측]' : ''} (${p.prevTeam} ${p.prevYear} ${p.prevGpr}${p.teamGames ? ` · ${p.games}/${p.teamGames}경기` : ''}${p.weight < 1 ? ` · 반영 ${Math.round(p.weight * 100)}%` : ''})` : ' (GPR 없음)'}`).join('\n');

export default function TprTable({ logoOf, selectedTeam, onTeamClick }) {
  const [selected, setSelected] = useState([]);
  const toggle = (k) => setSelected((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const visible = [...ranked, ...plannedPending].filter((t) => !selected.length || selected.includes(t.league));
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {leagues.map((r) => {
          const on = selected.includes(r.key);
          return (
            <button key={r.key} onClick={() => toggle(r.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-black border transition-all ${on ? '' : 'text-white/45 border-white/10 hover:border-white/30 hover:text-white/70 bg-transparent'}`}
              style={on ? { backgroundColor: r.color, borderColor: r.color, color: textOn(r.color) } : {}}>
              {r.name}
            </button>
          );
        })}
        {selected.length > 0 && (
          <button onClick={() => setSelected([])} className="px-3 py-1.5 rounded-lg text-xs font-bold text-white/45 border border-white/10 hover:border-white/30 hover:text-white/70 bg-transparent">전체 보기</button>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse tabular-nums">
          <thead>
            <tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
              <th className="text-center font-bold py-2 px-2 w-10">#</th>
              <th className="text-left font-bold py-2 pr-2">팀</th>
              <th className="text-center font-bold py-2 px-2">리그</th>
              <th className="text-center font-bold py-2 px-3 w-1/3">TPR 점수</th>
              <th className="text-center font-bold py-2 px-2">반영</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((t) => {
              const col = leagueColor[t.league] || '#888';
              return (
                <tr key={t.short} title={rosterText(t)} onClick={() => onTeamClick?.(t.short)}
                  className={`border-b border-white/[0.04] cursor-pointer transition-colors ${selectedTeam === t.short ? 'bg-white/10' : 'hover:bg-white/5'}`}>
                  <td className="py-2 px-2 text-center text-white/40 font-mono">{rankOf[t.short] ?? '-'}</td>
                  <td className="py-2 pr-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <TeamLogo src={logoOf?.(t.short) || t.logo} />
                      <span className="font-bold text-white/90 truncate">{t.name}</span>
                      <span className="text-white/40 text-xs shrink-0">{t.short}</span>
                      {t.planned && <span className="text-[10px] font-bold text-violet-300/80 border border-violet-300/30 rounded px-1 shrink-0" title="2027 리그 참가 예정 — 공식 발표 전(언론 보도 기준)">예정</span>}
                    </div>
                  </td>
                  <td className="py-2 px-2 text-center">
                    <span className="text-xs font-black px-2 py-0.5 rounded" style={{ color: textOn(col), backgroundColor: col }}>{t.league}</span>
                  </td>
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-3.5 bg-white/5 rounded-full overflow-hidden min-w-[60px]">
                        <div className="h-full rounded-full" style={{ width: `${t.tpr == null ? 0 : ((t.tpr - minScore) / (maxScore - minScore || 1)) * 100}%`, backgroundColor: col }} />
                      </div>
                      <span className="font-mono font-black tabular-nums w-10 text-right" style={{ color: lighten(col) }}>{t.tpr ?? '-'}</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 text-center text-white/50 font-mono whitespace-nowrap">
                    {t.coverage}{t.predicted ? <span className="ml-1.5 text-[10px] font-sans font-bold text-sky-300/70" title="계약 발표 전 — 스토브리그 유력 선수로 예측한 값">예측</span> : !t.complete && <span className="ml-1.5 text-[10px] font-sans font-bold text-amber-300/70" title="로스터 미확정 — 계약 확정 선수만 반영한 잠정값">잠정 {t.roles}/5</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-white/30">
        2027 계약 확정 선수만 반영(산출 {ranked.length}팀 중 로스터 확정 {ranked.filter((t) => t.complete).length}팀, '잠정 n/5'는 확정된 포지션 수 · 산출 불가 {tpr.pending?.length ?? 0}팀). 선수별 이전 팀의 월즈 종료 시점 GPR 평균(쉰 시즌 1개당 반영 50% × 출전 게임/팀 전체 게임) · 행에 마우스를 올리면 선수별 반영값 · 기준일 {tpr.refDate} · 출처 {tpr.source} / {tpr.gprBase}
      </p>
    </div>
  );
}
