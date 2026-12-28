// 선수 페이지 하이라이트 — 멀티킬·솔로킬 장면 카드, 누르면 유튜브 공식 다시보기를 그 위치부터 재생.
//   데이터: data/lolHighlights.json (scripts/fetchHighlights.mjs). 용량이 커서 필요할 때만 불러옴.
// shortcut: 유튜브는 영상 중간 장면의 썸네일을 제공하지 않아 챔피언 일러스트를 썸네일로 씀
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Play } from 'lucide-react';

const KIND = { 5: '펜타킬', 4: '쿼드라킬', 3: '트리플킬', 2: '더블킬', 1: '솔로킬' };
const COLOR = { 5: '#E8C77E', 4: '#C084FC', 3: '#60A5FA' };
const dateOf = (at) => new Date(at).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium' });
const titleOf = (h) => `${KIND[h.k]}${h.x ? ` vs ${h.x}` : ''}`;
let dataP;

export default function Highlights({ playerId }) {
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(null);
  useEffect(() => { (dataP ??= import('../data/lolHighlights.json')).then((m) => setData(m.default)).catch(() => {}); }, []);
  useEffect(() => { setOpen(null); }, [playerId]);
  const list = data?.players?.[playerId];
  if (!list?.length) return null;
  return (
    <section className="mt-10">
      <h2 className="text-xs font-black text-white/50 mb-3">하이라이트</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 sm:gap-3">
        {list.map((h) => (
          <button key={`${h.v}-${h.s}`} type="button" onClick={() => setOpen(h)} aria-label={`${titleOf(h)} 재생 · ${h.c} · ${h.vs}전`}
            className="group text-left rounded-xl overflow-hidden border border-white/[0.08] bg-[#232733]/80 transition-all hover:-translate-y-0.5 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-[#C8963E]">
            <div className="relative aspect-video bg-white/5">
              <img src={`https://cdn.communitydragon.org/latest/champion/${h.c}/splash-art/centered`} alt="" loading="lazy"
                className="w-full h-full object-cover object-[50%_25%]" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors">
                <span className="w-9 h-9 rounded-full bg-black/60 flex items-center justify-center"><Play size={16} fill="currentColor" className="text-white ml-0.5" /></span>
              </span>
              <span className="absolute left-1.5 top-1.5 px-1.5 py-0.5 rounded text-[11px] font-black bg-black/75" style={{ color: COLOR[h.k] || '#fff' }}>{KIND[h.k]}</span>
              <span className="absolute right-1.5 bottom-1.5 px-1 rounded text-[10px] tabular-nums bg-black/75 text-white/85">0:{String(Math.min(59, h.e - h.s)).padStart(2, '0')}</span>
            </div>
            <div className="p-2 sm:p-2.5">
              <div className="text-xs sm:text-sm font-bold text-white/90 truncate">{h.x ? `vs ${h.vs} ${h.x}` : `vs ${h.vs}`}</div>
              <div className="text-[11px] text-white/45 truncate mt-0.5">{h.tour} · {dateOf(h.at)}</div>
            </div>
          </button>
        ))}
      </div>
      <p className="text-white/25 text-[11px] mt-3">
        영상 유튜브 공식 다시보기 · 장면 시각 <a href="https://lol.fandom.com" target="_blank" rel="noreferrer" className="underline">Leaguepedia</a> (CC BY-SA)
      </p>
      {open && createPortal(<Player h={open} onClose={() => setOpen(null)} />, document.body)}
    </section>
  );
}

const Player = ({ h, onClose }) => {
  const close = useRef(null);
  useEffect(() => {
    const back = document.activeElement;
    close.current?.focus();
    const k = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => { removeEventListener('keydown', k); back?.focus?.(); };
  }, [onClose]);
  return (
    <div className="lol-page fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={titleOf(h)} className="w-full max-w-4xl rounded-2xl overflow-hidden bg-[#14181d] border border-white/10 text-white" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 px-4 py-3">
          <h3 className="font-black shrink-0">{titleOf(h)}</h3>
          <span className="text-xs text-white/40 truncate">{h.vs}전 · {h.tour} · {dateOf(h.at)}</span>
          <button ref={close} type="button" onClick={onClose} aria-label="닫기" className="ml-auto text-white/50 hover:text-white text-lg">✕</button>
        </div>
        <iframe className="w-full aspect-video bg-black" title={titleOf(h)} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin" src={`https://www.youtube-nocookie.com/embed/${h.v}?start=${h.s}&end=${h.e}&autoplay=1&rel=0&playsinline=1`} />
        <a href={`https://youtu.be/${h.v}?t=${h.s}`} target="_blank" rel="noreferrer" className="block px-4 py-2.5 text-xs text-white/45 hover:text-white">재생이 안 되면 유튜브에서 보기 ↗</a>
      </div>
    </div>
  );
};
