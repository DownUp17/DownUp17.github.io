// server/index.js
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { getLiveMatches } = require('./lolLive');

const app = express();

// CORS 설정 (GitHub Pages + 로컬 개발 모두 허용)
app.use(cors({
  origin: [
    'https://totaldu.github.io',   // 배포된 프론트엔드 (신규)
    'https://downup17.github.io',  // 구 주소 (계정명 변경 전 호환)
    'https://totaldu.com',         // production
    'https://www.totaldu.com',
    'http://localhost:5173'         // 로컬 개발용
  ],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// --- 설정값 ---
// 비밀값은 환경변수로만 주입 (로컬: 루트 .env, 배포: Vercel 프로젝트 설정)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const JWT_SECRET = process.env.JWT_SECRET;
const authConfigured = () => Boolean(ADMIN_PASSWORD && JWT_SECRET);

// --- 임시 데이터베이스 ---
let wikiArticles = [
  { id: 1, title: '위키 시작하기', content: '이곳은 지식 정리 플랫폼입니다.', updatedAt: new Date() },
  { id: 2, title: '정부 디자인 가이드', content: '상단 바는 군청색(#005596)을 사용합니다.', updatedAt: new Date() }
];
let nextId = 3;

// --- 관리자 인증 미들웨어 ---
const verifyAdmin = (req, res, next) => {
  if (!authConfigured()) return res.status(503).json({ message: "관리자 인증이 설정되지 않았습니다." });
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: "권한이 없습니다." });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') return res.status(403).json({ message: "권한이 없습니다." });
  } catch (err) {
    return res.status(403).json({ message: "유효하지 않은 토큰입니다." });
  }
  next();
};

// --- API 라우트 ---

// 1. 관리자 로그인
app.post('/api/login', (req, res) => {
  if (!authConfigured()) return res.status(503).json({ message: "관리자 인증이 설정되지 않았습니다." });
  if (req.body?.password === ADMIN_PASSWORD) {
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '1d' });
    return res.json({ token });
  }
  res.status(401).json({ message: "비밀번호가 틀렸습니다." });
});

// 2. 전체 문서 목록 (공개)
app.get('/api/articles', (req, res) => res.json(wikiArticles));

// 3. 문서 검색 (공개)
app.get('/api/search', (req, res) => {
  const query = req.query.q?.toLowerCase() || "";
  const filtered = wikiArticles.filter(a => a.title.toLowerCase().includes(query));
  res.json(filtered);
});

// 4. 새 문서 작성 (관리자 전용)
app.post('/api/articles', verifyAdmin, (req, res) => {
  const newArticle = { id: nextId++, ...req.body, updatedAt: new Date() };
  wikiArticles.push(newArticle);
  res.status(201).json(newArticle);
});

// 5. LoL 실시간 경기 (공개) — 진행 중 경기·세트 스코어·현재 세트 골드/킬/오브젝트. 20초 캐시.
app.get('/api/lol/live', async (req, res) => {
  // 로컬 화면 확인용 예시 데이터(?demo=1) — 배포(NODE_ENV=production)에서는 무시
  if (req.query.demo && process.env.NODE_ENV !== 'production') {
    return res.json({ updatedAt: new Date().toISOString(), demo: true, matches: [{
      id: 'demo', league: { name: 'Worlds' }, blockName: '스위스 스테이지', bestOf: 3,
      teams: (() => { const [x = 'T1', y = 'GEN'] = String(req.query.demo).includes('-') ? String(req.query.demo).split('-') : []; return [{ id: 'a', code: x, name: x, wins: 1 }, { id: 'b', code: y, name: y, wins: 0 }]; })(), // ?demo=LOS-FUR 처럼 팀 지정 가능
      game: { number: 2, state: 'in_game', blueTeamId: 'b', redTeamId: 'a',
        blue: { gold: 41200, kills: 9, towers: 4, dragons: 2, barons: 0, inhibitors: 0 },
        red: { gold: 44800, kills: 13, towers: 6, dragons: 2, barons: 1, inhibitors: 1 } },
    }] });
  }
  if (!process.env.LOLESPORTS_API_KEY) return res.status(503).json({ message: 'LOLESPORTS_API_KEY 미설정' });
  try {
    res.set('Cache-Control', 'public, max-age=15');
    res.json(await getLiveMatches());
  } catch (err) {
    res.status(502).json({ message: '실시간 경기 정보를 가져오지 못했습니다.', detail: err.message });
  }
});

// 6. LoL 전적 검색 (KR 서버) — Riot ID(이름#태그) → 랭크 + 최근 20경기
const riot = async (url) => {
  const r = await fetch(url, { headers: { 'X-Riot-Token': process.env.RIOT_API_KEY } });
  if (!r.ok) { const e = new Error(`Riot ${r.status}`); e.status = r.status; throw e; }
  return r.json();
};
app.get('/api/lol/summoner', async (req, res) => {
  if (!process.env.RIOT_API_KEY) return res.status(503).json({ message: 'RIOT_API_KEY 미설정' });
  const [name, tag] = String(req.query.id || '').split('#').map(s => s.trim());
  if (!name || !tag) return res.status(400).json({ message: '이름#태그 형식으로 입력하세요.' });
  try {
    const acc = await riot(`https://asia.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`);
    const [ranks, ids] = await Promise.all([
      riot(`https://kr.api.riotgames.com/lol/league/v4/entries/by-puuid/${acc.puuid}`),
      riot(`https://asia.api.riotgames.com/lol/match/v5/matches/by-puuid/${acc.puuid}/ids?count=20`),
    ]);
    const matches = await Promise.all(ids.map(id => riot(`https://asia.api.riotgames.com/lol/match/v5/matches/${id}`).then(m => {
      const p = m.info.participants.find(x => x.puuid === acc.puuid);
      return { id, queueId: m.info.queueId, duration: m.info.gameDuration, endedAt: m.info.gameEndTimestamp,
        champion: p.championName, championId: p.championId, win: p.win, kills: p.kills, deaths: p.deaths, assists: p.assists,
        cs: p.totalMinionsKilled + p.neutralMinionsKilled, position: p.teamPosition };
    })));
    res.set('Cache-Control', 'public, max-age=60');
    res.json({ gameName: acc.gameName, tagLine: acc.tagLine, ranks, matches });
  } catch (err) {
    res.status(err.status === 404 ? 404 : 502).json({ message: err.status === 404 ? '소환사를 찾을 수 없습니다.' : '전적을 가져오지 못했습니다.', detail: err.message });
  }
});

// Vercel 배포용 export
module.exports = app;

// 로컬 실행용 (Vercel에서는 무시됨)
if (require.main === module) {
  app.listen(4000, () => console.log('서버 실행 중: http://localhost:4000'));
}
