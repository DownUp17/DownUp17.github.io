// 챔피언에게 가한 피해량/분 — Leaguepedia ScoreboardPlayers.DamageToChampions(경기 종료 화면과 같은 수치)
//   GRID는 총 피해량(미니언·몬스터 포함)만 있어 이 지표는 Leaguepedia에서 받음.
//   Primary(주요 리그·국제대회) 경기만, 선수(이름 소문자)·연도별 → client/src/data/lolChampDamage.json
import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../client/src/data/lolChampDamage.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function cargo(offset) {
  for (let i = 0; i < 6; i++) {
    const url = 'https://lol.fandom.com/api.php?' + new URLSearchParams({
      action: 'cargoquery', format: 'json', limit: '500', offset: String(offset),
      tables: 'ScoreboardPlayers=SP,ScoreboardGames=SG,Tournaments=T', join_on: 'SP.GameId=SG.GameId,SG.OverviewPage=T.OverviewPage',
      fields: 'SP.Link=L,YEAR(SP.DateTime_UTC)=Y,SUM(SP.DamageToChampions)=D,SUM(SG.Gamelength_Number)=M,COUNT(*)=N',
      where: 'T.TournamentLevel="Primary" AND SP.DamageToChampions>0 AND SG.Gamelength_Number>0 AND SP.DateTime_UTC>="2020-01-01"',
      group_by: 'SP.Link,YEAR(SP.DateTime_UTC)', order_by: 'SP.Link,Y',
    });
    let j;
    try { j = await (await fetch(url, { headers: { 'User-Agent': 'TotalDU-TPR/1.0 (totaldu.com)' } })).json(); } catch { await sleep(10000 * (i + 1)); continue; }
    if (j.error?.code === 'ratelimited') { await sleep(30000 * (i + 1)); continue; }
    if (j.error) throw new Error(`Cargo 오류: ${JSON.stringify(j.error)}`);
    await sleep(3000);
    return j.cargoquery.map((x) => x.title);
  }
  throw new Error('Cargo 재시도 초과');
}

const players = {};
for (let off = 0; ; off += 500) {
  const rows = await cargo(off);
  for (const r of rows) {
    const name = r.L.replace(/\s*\(.*\)\s*$/, '').trim().toLowerCase(); // "Name (실명)" 동명이인 표기 제거
    const prev = players[name]?.[r.Y];
    if (prev && prev.g >= +r.N) continue; // 동명이인 → 경기 많은 쪽
    (players[name] ??= {})[r.Y] = { g: +r.N, dpm: Math.round(r.D / r.M) };
  }
  process.stdout.write(`\r${off + rows.length}행`);
  if (rows.length < 500) break;
}
console.assert(players.faker?.['2025']?.dpm > 300, 'Faker 2025 DPM 이상');
writeFileSync(OUT, JSON.stringify({ source: 'Leaguepedia ScoreboardPlayers.DamageToChampions · Primary 대회', updatedAt: new Date().toISOString().slice(0, 10), players }) + '\n');
console.log(`\n저장: 선수 ${Object.keys(players).length}명`);
