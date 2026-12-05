// 1군 로스터(lolesports)에 2군 선수가 같이 올라와 있음 → 올해 KeSPA CUP 말고는 1군 출전이 없고
//   경력(Leaguepedia)상 지금 2군 소속이면 1군 선수로 치지 않음(예: Haetae — KeSPA CUP만 T1, 나머지 T1A; Carim — 출전 없음).
import playerStats from '../data/lolPlayerStats.json';
import playerCareers from '../data/lolPlayerCareers.json';

const ACADEMY = /(Academy|Rookies|Youth|Challengers?|Scholars|Junior|Trainee)$/i;
export const academyOnly = (id) => {
  const lg = Object.keys(playerStats.players?.[id]?.leagues || {});
  const last = (playerCareers.players?.[id] || []).at(-1);
  return lg.every((k) => k === 'KeSPA Cup') && !!last && ACADEMY.test(last.team.trim());
};
// 지금 소속 2군 이름(경력 마지막 팀)
export const academyTeam = (id) => (playerCareers.players?.[id] || []).at(-1)?.team;
export const kespaOnly = academyOnly;
