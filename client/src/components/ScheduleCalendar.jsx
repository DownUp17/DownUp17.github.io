// 정규 시즌 일정 — 작은 달력을 누르면 큰 달력이 펼쳐지고, 날짜마다 경기를 팀 로고로 표시. 날짜를 누르면 그날 경기 상세
//   schedule: [{ at, time, a, b }] (at = 한국 시간으로 옮긴 값이라 getUTC*로 읽음), 시간순
import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { TeamLogo } from './GprTable';

const DAY = 86400000;
const WEEK = '일월화수목금토';
const dayOf = (at) => Math.floor(at / DAY); // 날짜 번호
const monthOf = (day) => { const d = new Date(day * DAY); return d.getUTCFullYear() * 12 + d.getUTCMonth(); };
const label = (day) => { const d = new Date(day * DAY); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 (${WEEK[d.getUTCDay()]})`; };
// 달의 칸(앞쪽 빈칸은 null)
const cellsOf = (month) => {
  const first = Date.UTC(Math.floor(month / 12), month % 12, 1) / DAY;
  const next = Date.UTC(Math.floor(month / 12), (month % 12) + 1, 1) / DAY;
  return [...Array(new Date(first * DAY).getUTCDay()).fill(null), ...Array.from({ length: next - first }, (_, i) => first + i)];
};
console.assert(cellsOf(2027 * 12).filter((d) => d == null).length === 5 && cellsOf(2027 * 12 + 1).filter((d) => d != null).length === 28, '달력 칸 자체검사 실패');

export default function ScheduleCalendar({ schedule, logoOf, nameOf, codeOf }) {
  const byDay = {};
  for (const m of schedule) (byDay[dayOf(m.at)] ??= []).push(m);
  const days = Object.keys(byDay).map(Number).sort((a, b) => a - b);
  const [today] = useState(() => dayOf(Date.now() + 9 * 3600000));
  const start = days.find((d) => d >= today) ?? days[0]; // 다음 경기일, 시즌이 끝났으면 첫 경기일
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(start);
  const [month, setMonth] = useState(monthOf(start));
  const months = [monthOf(days[0]), monthOf(days.at(-1))];
  const go = (to) => { setMonth(to); setPicked(days.find((d) => monthOf(d) === to) ?? picked); };
  const cells = cellsOf(month);
  const title = `${Math.floor(month / 12)}년 ${(month % 12) + 1}월`;
  const arrow = 'w-9 h-9 grid place-items-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-20 disabled:pointer-events-none transition-colors';

  return (
    <section className={`text-left rounded-xl bg-white/5 border border-white/10 ${open ? '' : 'w-fit max-w-full'}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-3 sm:p-4 text-left rounded-xl hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#C8963E]">
        {!open && (
          <span aria-hidden className="w-32 shrink-0 rounded-lg overflow-hidden border border-white/10 bg-black/25">
            <span className="block py-1 text-center text-[11px] font-black text-[#14181d] bg-[#E8C77E]">{(month % 12) + 1}월</span>
            <span className="grid grid-cols-7 gap-px p-1.5 text-[9px] leading-none tabular-nums text-center">
              {cells.map((d, i) => <span key={i} className={`py-[3px] rounded-sm ${byDay[d] ? 'font-black text-[#E8C77E] bg-[#E8C77E]/20' : 'text-white/35'}`}>{d != null && new Date(d * DAY).getUTCDate()}</span>)}
            </span>
          </span>
        )}
        <span className="min-w-0 break-keep">
          <span className="block text-sm font-black text-[#E8C77E]">경기 일정</span>
          <span className="block mt-1 text-xs text-white/55">{label(days[0])} – {label(days.at(-1))}</span>
          <span className="block mt-0.5 text-xs text-white/55">{schedule.length}경기 · 한국 시간</span>
        </span>
        <ChevronDown size={18} aria-hidden className={`ml-auto shrink-0 text-white/50 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="px-2 pb-3 sm:px-4 sm:pb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <button type="button" aria-label="이전 달" disabled={month <= months[0]} onClick={() => go(month - 1)} className={arrow}><ChevronLeft size={18} /></button>
            <span aria-live="polite" className="w-28 text-center text-sm font-black text-white/90 tabular-nums">{title}</span>
            <button type="button" aria-label="다음 달" disabled={month >= months[1]} onClick={() => go(month + 1)} className={arrow}><ChevronRight size={18} /></button>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {[...WEEK].map((w, i) => <span key={w} className={`pb-1 text-center text-[11px] font-bold ${i === 0 ? 'text-red-300/80' : i === 6 ? 'text-blue-300/80' : 'text-white/45'}`}>{w}</span>)}
            {cells.map((d, i) => {
              if (d == null) return <span key={i} />;
              const list = byDay[d];
              const num = <span className={`block text-[11px] leading-5 tabular-nums ${d === today ? 'w-5 text-center rounded-full bg-[#E8C77E] text-[#14181d] font-black' : list ? 'font-bold text-white/85' : 'text-white/30'}`}>{new Date(d * DAY).getUTCDate()}</span>;
              const box = 'min-w-0 min-h-12 p-0.5 sm:p-1 lg:p-1.5 rounded-lg border';
              if (!list) return <div key={i} className={`${box} border-white/[0.05]`}>{num}</div>;
              return (
                <button key={i} type="button" aria-pressed={d === picked} onClick={() => setPicked(d)}
                  aria-label={`${label(d)} ${list.length}경기`}
                  className={`${box} flex flex-col text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#C8963E] ${d === picked ? 'border-[#E8C77E]/70 bg-[#E8C77E]/10' : 'border-white/10 bg-white/[0.04] hover:bg-white/10'}`}>
                  {num}
                  <span className="mt-1 w-full flex flex-col gap-1.5">
                    {list.map((m) => (
                      <span key={m.at + m.a} className="flex items-center justify-center lg:justify-start gap-0.5 lg:gap-1.5 max-lg:[&_img]:!w-[14px] max-lg:[&_img]:!h-[14px]">
                        <span className="hidden lg:inline w-9 text-[11px] tabular-nums text-white/50">{m.time}</span>
                        <TeamLogo src={logoOf(m.a)} size={18} /><TeamLogo src={logoOf(m.b)} size={18} />
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <div aria-live="polite" className="mt-3 max-w-xl mx-auto">
            <div className="text-xs font-black text-white/70 mb-1">{label(picked)}</div>
            {byDay[picked].map((m) => (
              <div key={m.at + m.a} className="grid grid-cols-[3rem_1fr_auto_1fr] items-center gap-2 py-2 border-t border-white/[0.06] text-sm">
                <span className="tabular-nums text-xs text-white/55">{m.time}</span>
                <span className="min-w-0 flex items-center justify-end gap-2 font-bold text-white/90"><span className="truncate" title={nameOf(m.a)}>{codeOf(m.a)}</span><TeamLogo src={logoOf(m.a)} size={24} /></span>
                <span className="text-xs text-white/35">vs</span>
                <span className="min-w-0 flex items-center gap-2 font-bold text-white/90"><TeamLogo src={logoOf(m.b)} size={24} /><span className="truncate" title={nameOf(m.b)}>{codeOf(m.b)}</span></span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
