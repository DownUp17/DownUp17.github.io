// 선수 페이지 하이라이트 — 펜타킬 장면 카드, 누르면 유튜브 영상을 그 위치부터 재생.
//   데이터: data/lolPentakills.json (scripts/fetchPentakills.mjs, 2011년~). 용량이 커서 필요할 때만 불러옴.
//   v+s: 그 장면부터 재생 · v만: 시각을 몰라 영상 처음부터 · u: 유튜브 밖 영상 링크 · 없음: 기록만
//   sk: 선수가 그 경기에서 쓴 스킨 번호 — 확인된 경기만, 없으면 기본 일러스트
//   멀티킬·솔로킬까지 다시 넣으려면 lolHighlights.json(scripts/fetchHighlights.mjs) 사용
// shortcut: 유튜브는 영상 중간 장면의 썸네일을 제공하지 않아 챔피언 일러스트를 썸네일로 씀
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ExternalLink, Play } from 'lucide-react';

const KIND = { 5: '펜타킬', 4: '쿼드라킬', 3: '트리플킬', 2: '더블킬', 1: '솔로킬' };
const COLOR = { 5: '#E8C77E', 4: '#C084FC', 3: '#60A5FA' };
const dateOf = (at) => new Date(at).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium' });
const metaOf = (h) => [h.tour, h.at && dateOf(h.at)].filter(Boolean).join(' · ');
const nameOf = (h) => h.t || KIND[h.k]; // t: 펜타킬이 아닌 명장면 이름
const titleOf = (h) => `${nameOf(h)}${h.x ? ` vs ${h.x}` : ''}`;
const FEW = 6; // 처음에 보여줄 개수 — 2·3·6열 어디서든 줄이 꽉 참
let dataP;

export default function Highlights({ playerId }) {
  const [data, setData] = useState(null);
  const [open, setOpen] = useState(null);
  const [all, setAll] = useState(false);
  useEffect(() => { (dataP ??= import('../data/lolPentakills.json')).then((m) => setData(m.default)).catch(() => {}); }, []);
  useEffect(() => { setOpen(null); setAll(false); }, [playerId]);
  const list = data?.players?.[playerId]; // 최신순으로 저장돼 있음
  if (!list?.length) return null;
  return (
    <section className="mt-10">
      <div className="flex items-center justify-between mb-3">
        <h2 className="!my-0 text-xs font-black text-white/50">하이라이트</h2>
        {list.length > FEW && (
          <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="inline-flex items-center gap-1 text-xs font-bold text-white/60 hover:text-white transition-colors">
            {all ? '접기' : <>모두보기 <ArrowRight size={13} /></>}
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 sm:gap-3">
        {(all ? list : list.slice(0, FEW)).map((h, i) => {
          const live = h.v || h.u;
          const Tag = h.v ? 'button' : h.u ? 'a' : 'div';
          const label = `${titleOf(h)} ${h.c} · ${h.vs}전`;
          const act = h.v ? { type: 'button', onClick: () => setOpen(h), 'aria-label': `${label} 재생` } : h.u ? { href: h.u, target: '_blank', rel: 'noreferrer', 'aria-label': `${label} 새 창에서 보기` } : {};
          return (
            <Tag key={i} {...act}
              className={`group block text-left rounded-xl overflow-hidden border border-white/[0.08] bg-[#232733]/80 ${live ? 'transition-all hover:-translate-y-0.5 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-[#C8963E]' : ''}`}>
              <div className="relative aspect-video bg-white/5">
                <img src={`https://cdn.communitydragon.org/latest/champion/${h.c}/splash-art/centered${h.sk ? `/skin/${h.sk}` : ''}`} alt="" loading="lazy"
                  className={`w-full h-full object-cover object-[50%_25%] ${live ? '' : 'opacity-45'}`} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                {live && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/5 transition-colors">
                    <span className="w-9 h-9 rounded-full bg-black/60 flex items-center justify-center">{h.v ? <Play size={16} fill="currentColor" className="text-white ml-0.5" /> : <ExternalLink size={15} className="text-white" />}</span>
                  </span>
                )}
                <span className="absolute left-1.5 top-1.5 px-1.5 py-0.5 rounded text-[11px] font-black bg-black/75" style={{ color: COLOR[h.k] || '#fff' }}>{nameOf(h)}</span>
                {!live && <span className="absolute right-1.5 bottom-1.5 px-1 rounded text-[10px] bg-black/75 text-white/85">영상 없음</span>}
              </div>
              <div className="p-2 sm:p-2.5">
                <div className="text-xs sm:text-sm font-bold text-white/90 truncate">vs {h.vs}</div>
                <div className="text-[11px] text-white/45 truncate mt-0.5">{metaOf(h)}</div>
              </div>
            </Tag>
          );
        })}
      </div>
      <p className="text-white/25 text-[11px] mt-3">
        기록·영상 위치 <a href="https://lol.fandom.com" target="_blank" rel="noreferrer" className="underline">Leaguepedia</a> (CC BY-SA)
      </p>
      {open && createPortal(<Player h={open} onClose={() => setOpen(null)} />, document.body)}
    </section>
  );
}

// 유튜브 공식 iframe API — 처음 재생할 때 한 번만 불러옴
let ytP;
const loadYT = () => (ytP ??= new Promise((ok, no) => {
  if (window.YT?.Player) return ok(window.YT);
  window.onYouTubeIframeAPIReady = () => ok(window.YT);
  document.head.append(Object.assign(document.createElement('script'), { src: 'https://www.youtube.com/iframe_api', onerror: () => { ytP = null; no(); } }));
}));

const Player = ({ h, onClose }) => {
  const close = useRef(null);
  const frame = useRef(null);
  // 구간 밖으로는 재생되지 않게: 끝에 닿으면 멈추고, 다시 재생하거나 구간 밖으로 옮기면 처음으로
  useEffect(() => {
    if (h.s == null) return undefined;
    let yt, timer, dead = false, done = false;
    loadYT().then((YT) => {
      if (dead) return;
      const check = () => {
        const t = yt.getCurrentTime?.();
        if (t == null || yt.getPlayerState() !== 1) return;
        if (done || t < h.s - 2 || t > h.e + 2) { done = false; yt.seekTo(h.s, true); } else if (t >= h.e) { done = true; yt.pauseVideo(); }
      };
      yt = new YT.Player(frame.current, { events: { onReady: () => { timer = setInterval(check, 200); }, onStateChange: check } });
    }).catch(() => {});
    return () => { dead = true; clearInterval(timer); };
  }, [h]);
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
          <span className="text-xs text-white/40 truncate">{h.vs}전 · {metaOf(h)}{h.s == null && ' · 장면 시각을 몰라 영상 처음부터 재생'}</span>
          <button ref={close} type="button" onClick={onClose} aria-label="닫기" className="ml-auto text-white/50 hover:text-white text-lg">✕</button>
        </div>
        <iframe ref={frame} className="w-full aspect-video bg-black" title={titleOf(h)} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin" src={`https://www.youtube-nocookie.com/embed/${h.v}?${h.s == null ? '' : `start=${h.s}&enablejsapi=1&origin=${location.origin}&`}autoplay=1&rel=0&playsinline=1`} />
        <a href={`https://youtu.be/${h.v}${h.s == null ? '' : `?t=${h.s}`}`} target="_blank" rel="noreferrer" className="block px-4 py-2.5 text-xs text-white/45 hover:text-white">재생이 안 되면 유튜브에서 보기 ↗</a>
      </div>
    </div>
  );
};
