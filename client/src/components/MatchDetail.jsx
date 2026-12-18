// 대진표 경기 카드 → 세트별 상세(GRID 2024~ 주요 리그 + Leaguepedia 챔피언 피해량). 데이터: data/matches/{연도}.json (scripts/fetchGrid.mjs)
//   연도별 파일은 필요할 때만 불러옴(용량 큼). 카드 높이를 바꾸지 않도록 버튼은 카드 가운데 구분선 위에 겹쳐 표시.
import React, { createContext, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import RoleIcon from './RoleIcon';
import rosters from '../data/lolRosters.json';

export const MatchYearContext = createContext(null);
const files = import.meta.glob('../data/matches/*.json', { import: 'default' });
const cache = {};
const load = (y) => {
  const f = files[`../data/matches/${y}.json`];
  return f ? (cache[y] ??= f()) : Promise.resolve(null);
};

// 같은 두 팀 시리즈 중 스코어가 맞는 것(재대결이면 마지막 것)
export const findSeries = (list, a, b, sa, sb) => {
  const c = list?.filter((s) => s.teams.includes(a) && s.teams.includes(b) && a !== b);
  if (!c?.length) return null;
  const ok = c.filter((s) => sa == null || sb == null || (s.score[s.teams.indexOf(a)] === +sa && s.score[s.teams.indexOf(b)] === +sb));
  return (ok.length ? ok : sa == null ? c : []).at(-1) || null;
};

const CHAMP_FIX = { wukong: 'monkeyking', nunuwillump: 'nunu', renataglasc: 'renata' };
const champKey = (n) => { const k = String(n || '').toLowerCase().replace(/[^a-z0-9]/g, ''); return CHAMP_FIX[k] || k; };
const DD = '16.24.1'; // shortcut: 아이템 아이콘 Data Dragon 버전 고정 — 새 아이템 아이콘이 안 나오면 올릴 것

// 포지션 정렬 — GRID 경기 데이터의 roles는 비어 있어, 1순위 lolesports 공식 로스터(lolRosters),
//   2순위 Leaguepedia 연도별 선수 기록(lolPlayerYears), 그래도 없으면 팀에서 비어 있는 포지션을 원래(GRID) 순서대로 채운다.
const ROLES = ['top', 'jungle', 'mid', 'bottom', 'support'];
const ROLE_OF = { top: 'top', jungle: 'jungle', mid: 'mid', bot: 'bottom', bottom: 'bottom', support: 'support' };
const OFFICIAL = {};
for (const t of Object.values(rosters.rosters)) for (const p of t.players) OFFICIAL[p.name.toLowerCase()] = p.role;
let yearsP;
export const withRoles = (players, byName, official = OFFICIAL) => {
  const known = players.map((p) => { const n = p.n.trim().toLowerCase(); return ROLE_OF[official[n]] || ROLE_OF[String(byName?.[n]?.[0]?.[1] || '').toLowerCase()]; });
  const free = ROLES.filter((r) => !known.includes(r));
  return players.map((p, i) => ({ ...p, role: known[i] || free.shift() }))
    .sort((a, b) => ROLES.indexOf(a.role) - ROLES.indexOf(b.role));
};

export const MatchButton = ({ a, b }) => {
  const year = useContext(MatchYearContext);
  const [series, setSeries] = useState(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let live = true;
    if (!year || !a?.short || !b?.short) return undefined;
    load(year).then((l) => live && setSeries(findSeries(l, a.short, b.short, a.score, b.score)));
    return () => { live = false; };
  }, [year, a?.short, b?.short, a?.score, b?.score]);
  if (!series) return null;
  return (
    <>
      {/* 경기 카드 전체를 덮는 투명 버튼 — 카드(가장 가까운 relative 조상) 어디를 눌러도 기록이 열림 */}
      <button type="button" onClick={(e) => { e.stopPropagation(); setOpen(true); }} aria-label="세트 기록 보기" title="세트 기록 보기"
        className="absolute inset-0 z-10 cursor-pointer transition-colors hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#C8963E]" />
      {open && createPortal(<MatchModal s={series} year={year} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
};

const MatchModal = ({ s, year, onClose }) => {
  const [gi, setGi] = useState(0);
  const [byName, setByName] = useState(null);
  useEffect(() => { (yearsP ??= import('../data/lolPlayerYears.json')).then((m) => setByName(m.default.years[year] || {})); }, [year]);
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  const g = s.games[gi];
  const kst = new Date(s.at).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' });
  return (
    <div className="lol-page fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3" onClick={onClose}>
      <div role="dialog" aria-modal="true" className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#14181d] border border-white/10 p-4 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 mb-3">
          <h3 className="font-black">{s.teams[0].replace(':2', ' 2군')} {s.score[0]} : {s.score[1]} {s.teams[1].replace(':2', ' 2군')}</h3>
          <span className="text-xs text-white/40">{s.tour.replace(/\s*\(.*\)\s*$/, '')} · {kst}</span>
          <button type="button" onClick={onClose} aria-label="닫기" className="ml-auto text-white/50 hover:text-white text-lg">✕</button>
        </div>
        <div className="flex gap-1.5 mb-3">
          {s.games.map((x, i) => (
            <button key={i} type="button" onClick={() => setGi(i)}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${i === gi ? 'bg-white/20 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}>{i + 1}세트</button>
          ))}
          <span className="ml-auto text-xs text-white/40 self-center">{Math.floor(g.m)}분 {Math.round((g.m % 1) * 60)}초</span>
        </div>
        {g.t.map((t) => (
          <div key={t.c} className="mb-3">
            <div className={`flex items-center gap-2 text-xs font-black mb-1 ${t.w ? 'text-sky-300' : 'text-red-300/80'}`}>
              <span>{t.c.replace(':2', ' 2군')}</span><span>{t.w ? '승' : '패'}</span>
              <span className="text-white/40 font-semibold">{t.s === 'blue' ? '블루' : t.s === 'red' ? '레드' : ''} · 킬 {t.k} · 포탑 {t.tw}</span>
            </div>
            <table className="w-full text-xs">
              <thead><tr className="text-white/30 text-left"><th className="font-semibold py-1">선수</th><th className="font-semibold">KDA</th><th className="font-semibold text-right">챔피언 피해량</th><th className="font-semibold text-right">골드</th><th className="font-semibold text-right">시야</th><th className="font-semibold pl-3">아이템</th></tr></thead>
              <tbody>
                {withRoles(t.p, byName).map((p) => (
                  <tr key={p.n} className="border-t border-white/5">
                    <td className="py-1"><span className="flex items-center gap-1.5">
                      <RoleIcon role={p.role} size={14} className="opacity-60 shrink-0" />
                      <img src={`https://cdn.communitydragon.org/latest/champion/${champKey(p.ch)}/square`} alt={p.ch} title={p.ch} width={22} height={22} className="rounded bg-white/5" />
                      <span className="font-bold truncate">{p.n}</span></span></td>
                    <td className="font-mono">{p.k}/{p.d}/{p.a}</td>
                    <td className="text-right font-mono">{p.dm != null ? p.dm.toLocaleString() : '-'}</td>
                    <td className="text-right font-mono">{p.g?.toLocaleString()}</td>
                    <td className="text-right font-mono">{p.v}</td>
                    <td className="pl-3"><span className="flex gap-0.5">{p.it.map((id, i) => <img key={i} src={`https://ddragon.leagueoflegends.com/cdn/${DD}/img/item/${id}.png`} alt="" width={18} height={18} className="rounded bg-white/10" onError={(e) => { e.currentTarget.style.display = 'none'; }} />)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        <p className="text-[10px] text-white/30">출처: GRID(Riot Open Access) · 챔피언 피해량 <a href="https://lol.fandom.com" target="_blank" rel="noreferrer" className="underline">Leaguepedia</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer" className="underline">CC BY-SA</a>)</p>
      </div>
    </div>
  );
};

// 자체 확인
console.assert(withRoles([{ n: 'A' }, { n: 'B' }, { n: 'X' }, { n: 'D' }, { n: 'E' }], { a: [['', 'Support']], b: [['', 'Top']], d: [['', 'Bot']], e: [['', 'Mid']] }, {}).map((p) => p.n).join('') === 'BXEDA', 'withRoles');
console.assert(withRoles([{ n: 'A' }, { n: 'B' }], { a: [['', 'Top']], b: [['', 'Mid']] }, { a: 'mid', b: 'top' }).map((p) => p.n).join('') === 'BA', 'withRoles 공식 우선');
console.assert(findSeries([{ teams: ['T1', 'GEN'], score: [3, 1] }, { teams: ['GEN', 'T1'], score: [3, 2] }], 'T1', 'GEN', 2, 3)?.score[0] === 3, 'findSeries');
