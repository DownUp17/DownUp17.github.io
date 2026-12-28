import tpr from '../data/lolTpr.json';

// 리그 참가 예정 팀(공식 발표 전이라 GPR에 없음) — 약칭 → { short, name, league, logo, tpr? }. 목록은 scripts/buildTpr.mjs의 PLANNED
export const PLANNED_TEAMS = Object.fromEntries([...(tpr.teams || []), ...(tpr.pending || [])].filter((t) => t.planned).map((t) => [t.short, t]));
