import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { API_BASE } from '../utils/apiBase';

const QUEUE = { 420: '솔로랭크', 440: '자유랭크', 450: '칼바람', 400: '일반', 490: '빠른대전' };
const TIER_KO = { IRON: '아이언', BRONZE: '브론즈', SILVER: '실버', GOLD: '골드', PLATINUM: '플래티넘', EMERALD: '에메랄드', DIAMOND: '다이아몬드', MASTER: '마스터', GRANDMASTER: '그랜드마스터', CHALLENGER: '챌린저' };
const QTYPE_KO = { RANKED_SOLO_5x5: '솔로랭크', RANKED_FLEX_SR: '자유랭크' };

const champImg = (id) => `https://cdn.communitydragon.org/latest/champion/${id}/square`;
const kda = (k, d, a) => ((k + a) / Math.max(1, d)).toFixed(2);

// 최근 경기를 챔피언별로 묶어 판수·승률·평균 KDA·CS 집계
const champStats = (matches) => Object.values(matches.reduce((acc, m) => {
  const c = acc[m.championId] ||= { id: m.championId, name: m.champion, games: 0, wins: 0, k: 0, d: 0, a: 0, cs: 0 };
  c.games++; c.wins += m.win; c.k += m.kills; c.d += m.deaths; c.a += m.assists; c.cs += m.cs;
  return acc;
}, {})).sort((x, y) => y.games - x.games || y.wins - x.wins);

const LolStatsPage = () => {
  const [params, setParams] = useSearchParams();
  const [input, setInput] = useState(params.get('id') || '');
  const [state, setState] = useState({ loading: false, data: null, error: null });
  const id = params.get('id');

  React.useEffect(() => {
    if (!id) return;
    setState({ loading: true, data: null, error: null });
    fetch(`${API_BASE}/api/lol/summoner?id=${encodeURIComponent(id)}`)
      .then(async r => { const j = await r.json(); if (!r.ok) throw new Error(j.message); return j; })
      .then(data => setState({ loading: false, data, error: null }))
      .catch(e => setState({ loading: false, data: null, error: e.message }));
  }, [id]);

  const d = state.data;
  return (
    <main className="max-w-4xl mx-auto px-4 py-10 w-full">
      <form onSubmit={e => { e.preventDefault(); if (input.trim()) setParams({ id: input.trim() }); }}
        className="flex items-center gap-2 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
        <Search size={20} className="text-gray-400" />
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="소환사 검색 (이름#KR1)"
          aria-label="Riot ID" className="flex-1 outline-none font-bold text-gray-700" />
        <button className="px-4 py-1.5 rounded-xl bg-[#0AC8B9] text-white font-bold text-sm">검색</button>
      </form>

      {state.loading && <p className="mt-10 text-center text-gray-400">불러오는 중…</p>}
      {state.error && <p className="mt-10 text-center text-red-500 font-bold">{state.error}</p>}
      {d && (
        <div className="mt-8 space-y-6">
          <h1 className="text-2xl font-black text-gray-800">{d.gameName} <span className="text-gray-400">#{d.tagLine}</span></h1>
          <div className="grid sm:grid-cols-2 gap-3">
            {d.ranks.length ? d.ranks.filter(r => QTYPE_KO[r.queueType]).map(r => (
              <div key={r.queueType} className="bg-white rounded-2xl border border-gray-100 p-4">
                <div className="text-xs font-bold text-gray-400">{QTYPE_KO[r.queueType]}</div>
                <div className="text-lg font-black text-gray-800">{TIER_KO[r.tier] || r.tier} {r.rank} · {r.leaguePoints}LP</div>
                <div className="text-sm text-gray-500">{r.wins}승 {r.losses}패 ({Math.round(r.wins / (r.wins + r.losses) * 100)}%)</div>
              </div>
            )) : <div className="text-gray-400">랭크 정보 없음</div>}
          </div>
          <section className="bg-white rounded-2xl border border-gray-100 p-4">
            <h2 className="text-sm font-black text-gray-500 mb-3">최근 {d.matches.length}경기 챔피언 통계</h2>
            <div className="space-y-2">
              {champStats(d.matches).map(c => (
                <div key={c.id} className="flex items-center gap-3 text-sm">
                  <img src={champImg(c.id)} alt="" width={36} height={36} className="rounded-lg" />
                  <div className="w-28 font-bold text-gray-800">{c.name}</div>
                  <div className={`w-24 font-bold ${c.wins / c.games >= 0.6 ? 'text-red-500' : 'text-gray-600'}`}>{Math.round(c.wins / c.games * 100)}% <span className="text-xs text-gray-400">{c.wins}승 {c.games - c.wins}패</span></div>
                  <div className="flex-1 text-gray-600">{(c.k / c.games).toFixed(1)} / {(c.d / c.games).toFixed(1)} / {(c.a / c.games).toFixed(1)} <span className="text-xs text-gray-400 font-bold">KDA {kda(c.k, c.d, c.a)}</span></div>
                  <div className="text-gray-500">CS {(c.cs / c.games).toFixed(0)}</div>
                </div>
              ))}
            </div>
          </section>
          <div className="space-y-2">
            {d.matches.map(m => (
              <div key={m.id} className={`flex items-center gap-4 rounded-xl px-4 py-3 border-l-4 ${m.win ? 'bg-blue-50 border-blue-500' : 'bg-red-50 border-red-500'}`}>
                <div className="w-20 text-xs">
                  <div className={`font-black ${m.win ? 'text-blue-600' : 'text-red-600'}`}>{m.win ? '승리' : '패배'}</div>
                  <div className="text-gray-500">{QUEUE[m.queueId] || '기타'}</div>
                  <div className="text-gray-400">{Math.floor(m.duration / 60)}분 {m.duration % 60}초</div>
                </div>
                <img src={champImg(m.championId)} alt="" width={44} height={44} className="rounded-lg" />
                <div className="w-24 font-bold text-gray-800">{m.champion}</div>
                <div className="flex-1 font-black text-gray-700">{m.kills} / <span className="text-red-500">{m.deaths}</span> / {m.assists}
                  <span className="ml-2 text-xs text-gray-400 font-bold">KDA {kda(m.kills, m.deaths, m.assists)}</span></div>
                <div className="text-sm text-gray-500">CS {m.cs}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
};

export default LolStatsPage;
