// client/src/pages/PredictionPage.jsx
import { TEAM_LINK } from '../utils/teamLink';
import afreecaFreecs2021Logo from '../assets/afreeca-freecs-2021.svg';
import liivSandboxOldLogo from '../assets/liiv-sandbox-old.svg';
import ktRolster2021Logo from '../assets/kt-rolster-2021.svg';
import mvpLogo from '../assets/mvp.svg';
import sktT1No1Logo from '../assets/skt-t1-1.webp';
import sktT1No2Logo from '../assets/skt-t1-2.webp';
import najinShieldLogo from '../assets/najin-shield.webp';
import najinSwordLogo from '../assets/najin-sword.webp';
import LiveMatches from '../components/LiveMatches';
import { MatchButton, MatchYearContext } from '../components/MatchDetail';
import { applyLiveScores } from '../utils/liveScores';
import teamsAll from '../data/lolTeamsAll.json';
import React, { useMemo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Trophy, ExternalLink, Crown, Hourglass, ChevronDown } from 'lucide-react';
import sim from '../data/lolSim.json';
import simTpr from '../data/lolSimTpr.json'; // 같은 시뮬을 TPR 레이팅으로 돌린 결과 (?rank=tpr)
import gpr from '../data/lolGpr.json';
import gprTeams from '../data/gprTeams.json';
import officialStandings from '../data/lolStandings.json';
import pastEditionsData from '../data/lolPastEditions.json';
import GprTable, { TeamLogo } from '../components/GprTable';
import TeamPanel from '../components/TeamPanel';
import { textOn, lighten } from '../utils/colorContrast';
import demaciaLogo from '../assets/dcgi.png'; // DCGI 공식 로고(lolesports getLeagues)
import asiangamesLogo from '../assets/asiangames.svg';
import asiangames2026Logo from '../assets/asiangames2026.svg';
import asiangames2022Logo from '../assets/asiangames2022.svg';
import koi2023Logo from '../assets/koi-2023.webp';
import losGrandes2023Split1Logo from '../assets/los-grandes-2023-split1.webp';
import excelLogo from '../assets/excel.svg';
import astralisLogo from '../assets/astralis.svg';
import goldenGuardiansLogo from '../assets/golden-guardians.svg';
import clgLogo from '../assets/clg.webp';
import evilGeniusesLogo from '../assets/evil-geniuses.svg';
import tsmLogo from '../assets/tsm.webp';
import impunityEsportsLogo from '../assets/impunity-esports.webp';
import dewishTeamLogo from '../assets/dewish-team.webp';
import psgTalon2024Logo from '../assets/psg-talon-2024.svg';
import sem9WpeLogo from '../assets/sem9-wpe.webp';
import sbtcEsportsLogo from '../assets/sbtc-esports.webp';
import fennelLogo from '../assets/fennel.svg';
import crestGamingActLogo from '../assets/crest-gaming-act.svg';
import axizLogo from '../assets/axiz.webp';
import burningCoreLogo from '../assets/burning-core.webp';
import pentanetGgLogo from '../assets/pentanet-gg.webp';
import vertexEscLogo from '../assets/vertex-esc.webp';
import machiEsportsLogo from '../assets/machi-esports.webp';
import berjayaDragonsLogo from '../assets/berjaya-dragons.webp';
import teamBattlecomicsLogo from '../assets/team-battlecomics.webp';
import peaceLogo from '../assets/peace.webp';
import theChiefsLogo from '../assets/the-chiefs.webp';
import dwgKiaLogo from '../assets/dwg-kia.svg';
import drx2022Logo from '../assets/drx-2022.svg';
import freditBrionLogo from '../assets/fredit-brion.svg';
import tclLogo from '../assets/tcl.webp';
import madLions2023Logo from '../assets/mad-lions-2023.webp';
import madLions2022Logo from '../assets/mad-lions-2022.webp';
import victoryFiveLogo from '../assets/victory-five.webp';
import omg2022Logo from '../assets/omg-2022.webp';
import misfitsGamingLogo from '../assets/misfits-gaming.webp';
import vitality2022Logo from '../assets/vitality-2022.webp';
import istanbulWildcatsLogo from '../assets/istanbul-wildcats.webp';
import suningLogo from '../assets/suning.webp';
import blg2021Logo from '../assets/blg-2021.webp';
import rogueWarriorsLogo from '../assets/rogue-warriors.webp';
import schalke04Logo from '../assets/schalke-04.svg';
import hundredThieves2021Logo from '../assets/100-thieves-2021.svg';
import furiousGamingLogo from '../assets/furious-gaming.webp';
import kaosLatinGamersLogo from '../assets/kaos-latin-gamers.webp';
import c9_2022Logo from '../assets/c9-2022.svg';
import unicornsOfLoveLogo from '../assets/unicorns-of-love.webp';
import gam2021Logo from '../assets/gam-2021.webp';
import fastpayWildcatsLogo from '../assets/fastpay-wildcats.webp';
import damwonGamingLogo from '../assets/damwon-gaming.webp';
import drx2020Logo from '../assets/drx-2020.webp';
import afreecaFreecs2020Logo from '../assets/afreeca-freecs-2020.svg';
import sandboxGamingLogo from '../assets/sandbox-gaming.svg';
import teamDynamicsLogo from '../assets/team-dynamics.webp';
import kingzoneDragonxLogo from '../assets/kingzone-dragonx.webp';
import sktT1Logo from '../assets/skt-t1.svg';
import ksvEsportsLogo from '../assets/ksv-esports.webp';
import roxTigersLogo from '../assets/rox-tigers.webp';
import kongdooMonsterLogo from '../assets/kongdoo-monster.webp';
import samsungGalaxyLogo from '../assets/samsung-galaxy.webp';
import longzhuGamingLogo from '../assets/longzhu-gaming.webp';
import roxTigers2016Logo from '../assets/rox-tigers-2016.webp';
import kongdooMonster2016Logo from '../assets/kongdoo-monster-2016.webp';
import kooTigersLogo from '../assets/koo-tigers.webp';
import najinMfireLogo from '../assets/najin-mfire.webp';
import longzhuImLogo from '../assets/longzhu-im.webp';
import rebelsAnarchyLogo from '../assets/rebels-anarchy.webp';
import geTigersLogo from '../assets/ge-tigers.webp';
import incredibleMiracleLogo from '../assets/incredible-miracle.webp';
import samsungWhiteLogo from '../assets/samsung-white.webp';
import samsungBlueLogo from '../assets/samsung-blue.webp';
import najinWhiteShieldLogo from '../assets/najin-white-shield.webp';
import najinBlackSwordLogo from '../assets/najin-black-sword.webp';
import ktRolsterArrowsLogo from '../assets/kt-rolster-arrows.webp';
import ktRolsterBulletsLogo from '../assets/kt-rolster-bullets.webp';
import sktT1SLogo from '../assets/skt-t1-s.webp';
import sktT1KLogo from '../assets/skt-t1-k.webp';
import incredibleMiracle1Logo from '../assets/incredible-miracle-1.webp';
import incredibleMiracle2Logo from '../assets/incredible-miracle-2.webp';
import samsungOzoneLogo from '../assets/samsung-ozone.webp';
import galatasarayLogo from '../assets/galatasaray.svg';
import auroraLogo from '../assets/aurora.webp';
import darkPassageLogo from '../assets/dark-passage.webp';
import nasrEsportsLogo from '../assets/nasr-esports.webp';
import fiveRoninLogo from '../assets/5-ronin.webp';
import fenerbahceEsporLogo from '../assets/fenerbahce-espor.webp';
import supermassiveBlazeLogo from '../assets/supermassive-blaze.webp';
import besiktasEsportsLogo from '../assets/besiktas-esports.webp';
import galakticosLogo from '../assets/galakticos.webp';
import metaFalconTeamLogo from '../assets/meta-falcon-team.webp';
import sem9Logo from '../assets/sem9.webp';
import hurricaneGamingLogo from '../assets/hurricane-gaming.webp';
import frankEsports2022SpringLogo from '../assets/frank-esports-2022-spring.webp';
import orderLogo from '../assets/order.webp';
import gravitasLogo from '../assets/gravitas.webp';
import sengokuGaming2022Logo from '../assets/sengoku-gaming-2022.webp';
import dfm2022Logo from '../assets/dfm-2022.svg';
import crestGamingAct2022Logo from '../assets/crest-gaming-act-2022.webp';
import rascalJesterLogo from '../assets/rascal-jester.webp';
import saigonBuffaloLogo from '../assets/saigon-buffalo.webp';
import teamWhales2022Logo from '../assets/team-whales-2022.webp';
import asEsportsLogo from '../assets/as-esports.webp';
import geniusEsportsLogo from '../assets/genius-esports.webp';
import theKingsLogo from '../assets/the-kings.webp';
import teamAzeLogo from '../assets/team-aze.webp';
import xtenEsportsLogo from '../assets/xten-esports.webp';
import globantEmeraldLogo from '../assets/globant-emerald.webp';
import rainbow7Logo from '../assets/rainbow7.webp';
import incubusLogo from '../assets/incubus.webp';
import geng2022Logo from '../assets/geng-2022.svg';
import vcs2022Logo from '../assets/vcs-2022.webp';
import burstTheSkyLogo from '../assets/burst-the-sky.webp';
import luxuryEsportsLogo from '../assets/luxury-esports.webp';
import sbtcEsports2022Logo from '../assets/sbtc-esports-2022.webp';
import kabumEsports2022Logo from '../assets/kabum-esports-2022.webp';
import minersLogo from '../assets/miners.webp';
import flamengoLosGrandesLogo from '../assets/flamengo-los-grandes.webp';
import rensgaLogo from '../assets/rensga.webp';
import kespa2026Logo from '../assets/kespa2026.webp';
import kespa2025Logo from '../assets/kespa2025.webp';
import ewcLogo from '../assets/ewc.svg';
import ltaNorthLogo from '../assets/lta-north.svg';
import ltaSulLogo from '../assets/lta-sul.svg';
import ltaLogo from '../assets/lta.svg';
import asiLogo from '../assets/asi.svg';
import demaciaCupLogo from '../assets/demacia-cup.webp';
import drxLogo from '../assets/drx.svg';
import gengSimpleLogo from '../assets/geng-simple.svg';
import dnFreecsLogo from '../assets/dn-freecs.svg';
import brionLogo from '../assets/brion.svg';
import brionOkLogo from '../assets/brion-ok.svg';
import fpxLogo from '../assets/fpx.svg';
import rngLogo from '../assets/rng.svg';
import rogueLogo from '../assets/rogue.svg';
import teamLiquidLogo from '../assets/team-liquid.svg';
import losRatonesLogo from '../assets/los-ratones.svg';
import karmineCorpBlueLogo from '../assets/karmine-corp-blue.webp';
import teamBdsLogo from '../assets/team-bds.svg';
import hundredThievesLogo from '../assets/100-thieves.svg';
import fluxo2025Logo from '../assets/fluxo-2025.svg';
import isurusLogo from '../assets/isurus.webp';
import psgTalonLogo from '../assets/psg-talon.svg';
import talonEsportsLogo from '../assets/talon-esports.svg';
import mvkeLogo from '../assets/mvke.webp';
import chiefsLogo from '../assets/chiefs.svg';
import qtdIgLogo from '../assets/qtd-ig.svg';
import infernoEsportsLogo from '../assets/inferno-esports.webp';
import savingOceLogo from '../assets/saving-oce.webp';
import agalEwcLogo from '../assets/agal-ewc.webp';
import mibrLosEwcLogo from '../assets/mibr-los-ewc.webp';
import frkLogo from '../assets/frk.webp';
import TprTable from '../components/TprTable';
import tprData from '../data/lolTpr.json';
import { eraLogoByName, eraTeamName, splitOf } from '../utils/teamEra';
// 2026 LCS 승강전 2부 팀(API에서 사라질 수 있어 로컬 저장)
import lcspMuLogo from '../assets/lcsp-mu.png';
import lcspZ5Logo from '../assets/lcsp-z5.png';
import lcspCpdLogo from '../assets/lcsp-cpd.jpg';
import lcspFueLogo from '../assets/lcsp-fue.png';
import zsmLogo from '../assets/zsm.webp';
import bnkFearxLogo from '../assets/bnk-fearx-2024.svg';
import fearxLogo from '../assets/fearx.svg';
import kwangdongFreecsLogo from '../assets/kwangdong-freecs.svg';
import madLionsKoiLogo from '../assets/mad-lions-koi.svg';
import vcsLogo from '../assets/vcs.svg';
import pcsLogo from '../assets/pcs.webp';
import c9_2024Logo from '../assets/c9-2024.svg';
import nrgLogo from '../assets/nrg-2024.svg';
import imtLogo from '../assets/imt-2024.svg';
import nrg2024SpringLogo from '../assets/nrg-2024-spring.svg';
import frankEsportsLogo from '../assets/frank-esports.webp';
import taipeiJTeamLogo from '../assets/taipei-j-team.webp';
import westPointEsportsLogo from '../assets/west-point-esports.webp';
import ljlLogo from '../assets/ljl.webp';
import chineseTaipeiFlag from '../assets/chinese-taipei-flag.svg';
import lcoLogo from '../assets/lco.webp';
import hellPigsLogo from '../assets/hell-pigs.webp';
import beyondGamingLogo from '../assets/beyond-gaming.webp';
import v3EsportsLogo from '../assets/v3-esports.webp';
import axizCrestLogo from '../assets/axiz-crest.webp';
import burningCoreToyomaLogo from '../assets/burning-core-toyoma.webp';
import sengokuGaming2024Logo from '../assets/sengoku-gaming-2024.svg';
import shg2024SpringLogo from '../assets/shg-2024-spring.svg';
import anticEsportsLogo from '../assets/antic-esports.webp';
import direWolvesLogo from '../assets/dire-wolves.png';
import teamBlissLogo from '../assets/team-bliss.webp';
import ionGlobalEsportsLogo from '../assets/ion-global-esports.webp';
import furyGlobalLogo from '../assets/fury-esports.webp';
import mammothLogo from '../assets/mammoth.webp';
import kangaEsportsLogo from '../assets/kanga-esports.webp';
import teamSecretLogo from '../assets/team-secret.svg';
import teamWhalesLogo from '../assets/team-whales.svg';
import cerberusEsportsLogo from '../assets/cerberus-esports.webp';
import mgnBlueEsportsLogo from '../assets/mgn-blue-esports.webp';
import teamFlashLogo from '../assets/team-flash.webp';
import rainbowWarriorsLogo from '../assets/rainbow-warriors.webp';
import kabumEsportsLogo from '../assets/kabum-esports.webp';
import libertyLogo from '../assets/liberty.svg';
import fluxo2024Logo from '../assets/fluxo-2024.svg';
import intzLogo from '../assets/intz.webp';
import llaLogo from '../assets/lla.webp';
import movistarR7Logo from '../assets/movistar-r7.svg';
import infinityLogo from '../assets/infinity.webp';
import isurus2Logo from '../assets/isurus-2.webp';
import estralEsportsLogo from '../assets/estral-esports.svg';
import sixKarmaLogo from '../assets/six-karma.webp';
import allKnightsLogo from '../assets/all-knights.webp';
import lgdYoungTeamLogo from '../assets/lgd-young-team.webp';
import blgJuniorLogo from '../assets/blg-junior.webp';
import bloodLogo from '../assets/blood.webp';
import superGamingLogo from '../assets/super-gaming.webp';
import liivSandboxLogo from '../assets/liiv-sandbox.svg';
import t1_2023Logo from '../assets/t1-2023.svg';
import brionOk2024SpringLogo from '../assets/brion-ok-2024-spring.svg';
import rareAtomLogo from '../assets/rare-atom.webp';

const statusMeta = {
  finished: { label: '종료', color: '#34D399', bg: 'rgba(52,211,153,0.15)' },
  ongoing: { label: '진행중', color: '#FBBF24', bg: 'rgba(251,191,36,0.15)' },
  upcoming: { label: '예정', color: '#60A5FA', bg: 'rgba(96,165,250,0.15)' },
};

// 본문 추후 제공 대회 (정보 미준비)
const CONTENT_TBD = new Set([]);
const isContentTbd = (key, sub) =>
  CONTENT_TBD.has(key) || (sub ? CONTENT_TBD.has(`${key}|${sub}`) : false);
// 완료된 과거 스플릿(정규/그룹 순위 + 대진 + 최종순위를 PastSplitView로 표시)
const PAST_SPLIT_SUBS = new Set([
  'lpl|Split 1', 'lpl|Split 2',
  'lec|Versus', 'lec|Spring',
  'lcs|Lock-In', 'lcs|Spring', 'lcs|승강전',
  'cblol|Copa', 'cblol|Split 1',
  'lcp|Split 1', 'lcp|Split 2',
]);

// 팀 short → 실제 전적(GPR 기준). gw/gl = 세트(게임) 승-패
const recordByShort = Object.fromEntries(
  gprTeams.teams.map((t) => [t.short, { w: t.w ?? 0, l: t.l ?? 0, gw: t.gw, gl: t.gl }])
);
// LCK 그룹 심볼 (레전드/라이즈) — 플레이-인/플레이오프 순위표 등수 앞에 표기
const GroupSymbol = ({ group, size = 16 }) => (
  group === 'Legend' ? (
    <svg width={size} height={size} viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M0 0v30h30L20 20H10V10zm20 0 10 10V0Z" fill="#f38a5c" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M0 0v10L10 0Zm20 0L10 10h10v10l10-10V0Zm0 20H10l10 10h10V20Zm-10 0V10L0 20v10h10z" fill="#76b6fc" />
    </svg>
  )
);

// 팀 short → 로고 / 풀네임
// GPR에 없는 팀(과거 참가팀 등)의 로고 보강 — 표시용. 클릭(팀 페이지)은 knownTeam(GPR 기준)으로 별도 판단.
const EXTRA_LOGOS = { MU: lcspMuLogo, Z5: lcspZ5Logo, CPD: lcspCpdLogo, FUE: lcspFueLogo, FPX: fpxLogo, RNG: rngLogo, RGE: rogueLogo, LR: losRatonesLogo, KCB: karmineCorpBlueLogo, '100T': hundredThievesLogo, ISG: isurusLogo, PSG: psgTalonLogo, CHF: chiefsLogo, QTD: qtdIgLogo, IE: infernoEsportsLogo, SVO: savingOceLogo, FRK: frkLogo, ZSM: zsmLogo, RA: rareAtomLogo, NRG: nrgLogo, IMT: imtLogo, FAK: frankEsportsLogo, JT: taipeiJTeamLogo, WP: westPointEsportsLogo, HPS: hellPigsLogo, BYG: beyondGamingLogo, V3: v3EsportsLogo, AXC: axizCrestLogo, BCT: burningCoreToyomaLogo, DW: direWolvesLogo, TB: teamBlissLogo, ION: ionGlobalEsportsLogo, FRY: furyGlobalLogo, MEC: mammothLogo, KNG: kangaEsportsLogo, TS: teamSecretLogo, TW: teamWhalesLogo, CES: cerberusEsportsLogo, MBE: mgnBlueEsportsLogo, TF: teamFlashLogo, RW: rainbowWarriorsLogo, KBM: kabumEsportsLogo, LBR: libertyLogo, INTZ: intzLogo, R7: movistarR7Logo, INF: infinityLogo, EST: estralEsportsLogo, '6K': sixKarmaLogo, AK: allKnightsLogo, LGDYT: lgdYoungTeamLogo, BLGJ: blgJuniorLogo, BLD: bloodLogo, SG: superGamingLogo, AST: astralisLogo, GG: goldenGuardiansLogo, CLG: clgLogo, EG: evilGeniusesLogo, TSM: tsmLogo, IMP: impunityEsportsLogo, DWT: dewishTeamLogo, SBTE: sbtcEsportsLogo, FL: fennelLogo, CGA: crestGamingActLogo, PGG: pentanetGgLogo, VTX: vertexEscLogo, MCX: machiEsportsLogo, BJD: berjayaDragonsLogo, BTC: teamBattlecomicsLogo, PCE: peaceLogo, MSF: misfitsGamingLogo, IW: istanbulWildcatsLogo, GS: galatasarayLogo, AUR: auroraLogo, DP: darkPassageLogo, NASR: nasrEsportsLogo, '5R': fiveRoninLogo, FB: fenerbahceEsporLogo, SUP: supermassiveBlazeLogo, BJK: besiktasEsportsLogo, GAL: galakticosLogo, MFT: metaFalconTeamLogo, S9: sem9Logo, HG: hurricaneGamingLogo, ORD: orderLogo, GRV: gravitasLogo, RJ: rascalJesterLogo, ASES: asEsportsLogo, GETS: geniusEsportsLogo, TK: theKingsLogo, AZE: teamAzeLogo, XTN: xtenEsportsLogo, GET: globantEmeraldLogo, INC: incubusLogo, SKY: burstTheSkyLogo, LX: luxuryEsportsLogo, NMG: minersLogo, FLA: flamengoLosGrandesLogo, RNS: rensgaLogo, S04: schalke04Logo, FG: furiousGamingLogo, KLG: kaosLatinGamersLogo, UOL: unicornsOfLoveLogo, KSV: ksvEsportsLogo, ROX: roxTigersLogo, KDM1: kongdooMonsterLogo, SSGG: samsungGalaxyLogo, LZ: longzhuGamingLogo, NJF: najinMfireLogo, IMI: longzhuImLogo, RANC: rebelsAnarchyLogo, SSW: samsungWhiteLogo, SSB: samsungBlueLogo, NWS: najinWhiteShieldLogo, NBSW: najinBlackSwordLogo, KTRA: ktRolsterArrowsLogo, KTRB: ktRolsterBulletsLogo, SKTS: sktT1SLogo, SKTK: sktT1KLogo, IM1: incredibleMiracle1Logo, IM2: incredibleMiracle2Logo, MVP: mvpLogo, MVPO: mvpLogo, MVPB: mvpLogo };
const baseLogoByShort = Object.fromEntries(gprTeams.teams.map((t) => [t.short, t.logo]));
// lolesports getTeams(전체) 대체 로고·팀명 — 직접 넣은 로고(EXTRA_LOGOS)·GPR 로고가 항상 우선.
const API_TEAMS = teamsAll.byCode || {};
const API_LOGO_BY_NAME = teamsAll.byName || {};
// 로고 없음 표시용 투명 1px(빈 문자열이면 약칭 기준 대체 로고로 넘어가므로)
const NO_LOGO = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const logoByShort = { ...Object.fromEntries(Object.entries(API_TEAMS).map(([c, [, img]]) => [c, img])), ...EXTRA_LOGOS, ...baseLogoByShort };
const EXTRA_NAMES = { MU: 'Maryville University', Z5: 'Zeu5 Esports', CPD: 'Cupid Esports', FUE: 'FUEGO', FPX: 'FunPlus Phoenix', RNG: 'Royal Never Give Up', RGE: 'Rogue', LR: 'Los Ratones', KCB: 'Karmine Corp Blue', '100T': '100 Thieves', ISG: 'Isurus', PSG: 'PSG Talon', CHF: 'The Chiefs Esports Club', QTD: 'QT DIG∞', IE: 'Inferno Esports', SVO: 'Saving OCE', RA: 'Rare Atom', NRG: 'NRG Kia', IMT: 'Immortals Progressive', FAK: 'Frank Esports', JT: 'Taipei J Team', WP: 'West Point Esports', HPS: 'Hell Pigs', BYG: 'Beyond Gaming', V3: 'V3 Esports', AXC: 'AXIZ CREST', BCT: 'Burning Core Toyoma', DW: 'Dire Wolves', TB: 'Team Bliss', ION: 'ION Global Esports', FRY: 'FURY Global', MEC: 'MAMMOTH', KNG: 'Kanga Esports', TS: 'Team Secret', TW: 'Team Whales', CES: 'CERBERUS Esports', MBE: 'MGN Blue Esports', TF: 'Team Flash', RW: 'Rainbow Warriors', KBM: 'KaBuM! Esports', LBR: 'Liberty', INTZ: 'INTZ', R7: 'Movistar R7', INF: 'INFINITY', EST: 'Estral Esports', '6K': 'Six Karma', AK: 'All Knights', LGDYT: 'LGD Young Team', BLGJ: 'BLG Junior', BLD: 'Blood', SG: 'Super Gaming', AST: 'Astralis', GG: 'Golden Guardians', CLG: 'CLG', EG: 'Evil Geniuses', TSM: 'TSM', IMP: 'Impunity Esports', DWT: 'Dewish Team', SBTE: 'SBTC Esports', FL: 'FENNEL', CGA: 'Crest Gaming Act', PGG: 'Pentanet.GG', VTX: 'Vertex ESC', MCX: 'Machi Esports', BJD: 'Berjaya Dragons', BTC: 'Team BattleComics', PCE: 'PEACE', MSF: 'Misfits Gaming', IW: 'DenizBank İstanbul Wildcats', GS: 'Galatasaray Esports', AUR: 'Info Yatırım Aurora', DP: 'Dark Passage', NASR: 'NASR Esports', '5R': '5 Ronin', FB: 'Fenerbahçe Espor', SUP: 'SuperMassive Blaze', BJK: 'Beşiktaş Esports', GAL: 'Galakticos', MFT: 'Meta Falcon Team', S9: 'SEM9', HG: 'Hurricane Gaming', ORD: 'ORDER', GRV: 'Gravitas', RJ: 'Rascal Jester', ASES: 'AS Esports', GETS: 'Genius Esports', TK: 'The Kings', AZE: 'Team Aze', XTN: 'XTEN Esports', GET: 'Globant Emerald', INC: 'Incubus', SKY: 'Burst The Sky Esports', LX: 'Luxury Esports', NMG: 'Miners', FLA: 'Flamengo Los Grandes', RNS: 'RENSGA', S04: 'FC Schalke 04 Esports', FG: 'Furious Gaming', KLG: 'Kaos Latin Gamers', UOL: 'Unicorns of Love', SP11: 'SeolHaeOne Prince', GFF: 'Griffin', JAG: 'Jin Air GreenWings', BBQ: 'bbq OLIVERS', KSV: 'KSV Esports', ROX: 'ROX Tigers', KDM1: 'KONGDOO MONSTER', EEW: 'Ever8 Winners', SSGG: 'Samsung Galaxy', LZ: 'Longzhu Gaming', ESCX: 'ESC Ever', CJ: 'CJ Entus', SSO: 'SBENU SonicBoom', NJF: 'NaJin e-mFire', IMI: 'Longzhu IM', RANC: 'Rebels Anarchy', SSW: 'Samsung Galaxy White', SSB: 'Samsung Galaxy Blue', NWS: 'NaJin White Shield', NBSW: 'NaJin Black Sword', CJEB: 'CJ Entus Blaze', CJEF: 'CJ Entus Frost', JAGF: 'Jin Air Greenwings Falcons', BFM: 'Bigfile Miracle', JAGS: 'Jin Air Greenwings Stealths', KTRA: 'kt Rolster Arrows', KTRB: 'kt Rolster Bullets', SKTS: 'SK telecom T1 S', SKTK: 'SK telecom T1 K', IM1: 'Incredible Miracle #1', IM2: 'Incredible Miracle #2', XEN: 'Xenics Storm', PROP: 'Prime Optimus', FIO: 'Midas FIO', AWAR: 'Alienware Arena', TNB: 'Team NB', DARK: 'Team Dark', MVPO: 'MVP Ozone', CTU: 'Chunnam Techno University', MIGB: 'MiG Blitz', XENB: 'Xenics Blast', MVPB: 'MVP Blue', AHQK: 'ahq Korea', AZF: 'Azubu Frost', AZB: 'Azubu Blaze', 'CLG EU': 'CLG Europe', STRR: 'StarTale', NATU: 'Natus Vincere', ROMG: 'RoMg', MIBL: 'MiG Blaze', MIGF: 'MiG Frost', OPKR: 'Team OP', HUNT: 'Team Hunters', SUST: 'SuperStar', NEB: 'Noobs Except Balnemse', LIHI: 'Little Hippo', NEL: 'NeL', DDOL: 'DDoL', TEXD: 'Team XD', TPAA: "Taipei Assassins", M5: "Moscow Five", SAJ: "Saigon Jokers", ROC: "Royal Club", GAB: "Gamania Bears", GMBT: "Gambit Gaming", LD: "Lemondogs", VUL: "Team Vulcun", GGEU: "GamingGear.eu", MSK: "Mineski", GMB: "Gambit Esports", ONE: "Team oNe eSports", YG: "Young Generation", HKA: "Hong Kong Attitude", RPG: "Rampage", AHQ: "ahq e-Sports Club", FWS: "Flash Wolves", ASC: "Ascension Gaming", GRX: "G-Rex", PVB: "Phong Vũ Buffalo", MAD: "MAD Team", CG: "Clutch Gaming", SPY: "Splyce", LK: "Lowkey Esports", MEGA: "MEGA", RYL: "Royal Youth" };
const nameByShort = { ...Object.fromEntries(Object.entries(API_TEAMS).map(([c, [n]]) => [c, n])), ...EXTRA_NAMES, ...Object.fromEntries(gprTeams.teams.map((t) => [t.short, t.name])) };
// 팀 페이지가 있는(=GPR에 존재하는) 팀만 클릭 가능. 과거 대회의 강등/해체 팀(LR·KCB 등)은 클릭 차단.
// 과거 팀 코드 → 현재 팀 연결(클릭 시 현재 팀 페이지로). 예: VCS의 Team Secret(TS)·Team Whales(TW) → TSW, MGN Blue Esports(MBE) → MVK, Rogue(RGE) → NAVI.
// TEAM_LINK(과거 팀 코드 → 현재 팀)는 utils/teamLink.js에서 관리(우승 경력 합산과 공유).
const linkTeam = (short) => TEAM_LINK[short] || short;
const knownTeam = (short) => short != null && baseLogoByShort[linkTeam(short)] != null;
// AG 참가국 → ISO 3166-1 alpha-2 (flagcdn 국기 이미지용)
const AG_FLAG = { KOR: 'kr', TPE: 'tw', VIE: 'vn', JPN: 'jp', HKG: 'hk', SAU: 'sa', IND: 'in', UAE: 'ae', MYS: 'my', CHN: 'cn', KAZ: 'kz', PSE: 'ps', MDV: 'mv', MAC: 'mo', THA: 'th' };
// 국가 코드 → 한국어 국가명(과거 AG 에디션 표기용)
const AG_NATION_NAME = { KOR: '대한민국', TPE: '중화 타이베이', VIE: '베트남', JPN: '일본', HKG: '홍콩', SAU: '사우디아라비아', IND: '인도', UAE: '아랍에미리트', MYS: '말레이시아', CHN: '중국', KAZ: '카자흐스탄', PSE: '팔레스타인', MDV: '몰디브', MAC: '마카오', THA: '태국' };
// 국가 대표(국기 로고) 팀 — KeSPA CUP 등에서 국가로 출전. flagcdn 국기 이미지를 로고로 사용.
//   TPE(중화 타이베이)는 flagcdn 대신 지정된 로고를 항상 사용.
const nationFlag = (code) => (code === 'TPE' ? chineseTaipeiFlag : (AG_FLAG[code] ? `https://flagcdn.com/48x36/${AG_FLAG[code]}.png` : null));

// 특정 대회(에디션)에서만 다른 팀명·태그·로고를 쓰던 팀 오버라이드.
//   2026 LCK CUP까지 KRX는 팀명·태그 모두 DRX였고, GEN은 예전 로고를 사용.
// EWC에서 AL(Anyone's Legend)은 AG.AL(AGAL) 소속으로 참가.
const EWC_TEAM_OVERRIDE = {
  AL: { tag: 'AGAL', name: 'AG.AL', logo: agalEwcLogo },
  LOS: { tag: 'ML', name: 'MIBR.LOS', logo: mibrLosEwcLogo },
};
const LCKCUP_TEAM_OVERRIDE = {
  KRX: { tag: 'DRX', name: 'DRX', logo: drxLogo },
  GEN: { logo: gengSimpleLogo },
  BRO: { name: 'BRION', logo: brionLogo },
};
// 2025 팀 표기(2026과 다른 부분): KRX→DRX, GEN 옛 로고, DNS→DN FREECS(DNF).
const TEAM_OVERRIDE_2025 = {
  KRX: { tag: 'DRX', name: 'DRX', logo: drxLogo },
  GEN: { logo: gengSimpleLogo },
  DNS: { tag: 'DNF', name: 'DN FREECS', logo: dnFreecsLogo },
  WBG: { name: 'Weibo Gaming TapTap' },
  BRO: { name: 'OKSavingsBank BRION', logo: brionOkLogo },
  TLAW: { tag: 'TL', name: 'Team Liquid', logo: teamLiquidLogo }, // 2025 시즌까지 Team Liquid(TL)
  IG: { name: 'Invictus Gaming' }, // Meituan 스폰서 표기는 2026 LPL Split 3부터 — 그 이전 연도는 Invictus Gaming
  SHFT: { tag: 'BDS', name: 'Team BDS', logo: teamBdsLogo }, // 2025 시즌까지 Team BDS(BDS)
};
// 2026 LPL Split 3부터 IG는 'Invictus Gaming Meituan'(nameByShort 기본값). Split 3 이전(Split 1·2)만 옛 표기로 되돌린다.
const LPL_PRE_MEITUAN_OVERRIDE = { IG: { name: 'Invictus Gaming' } };
// 팀 short → GPR 점수 (대진 확정·미진행 경기의 승부예측에 사용)
const gprScoreByShort = Object.fromEntries(gprTeams.teams.map((t) => [t.short, t.score]));

// Elo식 단판 승률 + Bo5 시리즈 승률 (scripts/simulateLol.mjs 와 동일 공식) — 대진표 미진행 경기 예측용
const ELO_SCALE = 400;
const bracketGameProb = (ra, rb) => 1 / (1 + Math.pow(10, (rb - ra) / ELO_SCALE));
const bracketBo5Prob = (pa) => { const q = 1 - pa; return pa * pa * pa * (1 + 3 * q + 6 * q * q); };
// BoN 시리즈 승률 (need = 선승 수: Bo1=1, Bo3=2, Bo5=3)
const bracketSeriesProb = (pa, need) => {
  const C = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
  let prob = 0;
  for (let l = 0; l < need; l++) prob += C(need - 1 + l, l) * Math.pow(pa, need) * Math.pow(1 - pa, l);
  return prob;
};
// 매치의 양 팀이 모두 확정(short 보유)이고 아직 결과가 안 나왔으면(점수·승패 표기 없음) 승부예측 %를 반환
const matchPrediction = (a, b) => {
  if (!a?.short || !b?.short) return null;
  const played = a.score != null || b.score != null || a.win || a.elim || a.msi || b.win || b.elim || b.msi;
  if (played) return null;
  const ra = a.rating ?? gprScoreByShort[a.short], rb = b.rating ?? gprScoreByShort[b.short]; // rating 있으면(2027 TPR 예측) 그 값 우선
  if (ra == null || rb == null) return null;
  const pA = Math.round(bracketBo5Prob(bracketGameProb(ra, rb)) * 100);
  return { pA, pB: 100 - pA };
};

// Road to MSI(선발전) 사다리식 대진표 — 실제 점수·진출/MSI 결과 표기
const MsiSlot = ({ s, predPct, onTeamClick, teamOverride }) => {
  // MSI(토너먼트) 진출 = 금색, 하위 라운드 승자 = 파랑, 탈락 = 빨강 배경
  const accent = s?.msi ? '#E8C77E' : s?.win ? '#60A5FA' : null;
  const bg = s?.msi ? 'rgba(232,199,126,0.16)' : s?.win ? 'rgba(96,165,250,0.24)' : s?.elim ? 'rgba(248,113,113,0.18)' : 'transparent';
  const label = s?.seed || s?.label || '';
  const ov = (s?.short && teamOverride?.[s.short]) || {};
  const tag = ov.tag || s?.short;
  const clickable = !!(s?.short && onTeamClick && knownTeam(s.short));
  return (
    <div
      className={`flex items-center gap-2 px-2.5 py-2 min-h-[36px]${clickable ? ' cursor-pointer hover:brightness-125 transition-all' : ''}`}
      style={{ backgroundColor: bg }}
      onClick={clickable ? () => onTeamClick(s.short) : undefined}
    >
      {s?.short ? (
        <>
          {label && <span className="text-[10px] text-white/40 shrink-0 max-w-[80px] truncate">{label}</span>}
          <TeamLogo src={ov.logo || logoByShort[s.short]} size={16} />
          <span className="text-xs font-bold truncate" style={{ color: accent || 'rgba(255,255,255,0.88)' }}>{tag}</span>
        </>
      ) : (
        <span className="text-xs text-white/35 truncate">{label || '미정'}</span>
      )}
      {s?.score != null ? (
        <span className="ml-auto text-sm font-black tabular-nums shrink-0" style={{ color: accent || 'rgba(255,255,255,0.45)' }}>
          {s.score}
        </span>
      ) : predPct != null && (
        <span className="ml-auto text-[11px] font-bold tabular-nums shrink-0 text-white/45">
          {predPct}%
        </span>
      )}
    </div>
  );
};
const SLOT_H = 54;
const LABEL_H = 20;
const GAP_ROW = 2;
const COL_W = 200;
const COL_GAP = 16;
const ACTUAL_SLOT_H = 39; // 실제 슬롯(팀 한 줄) 렌더 높이 — connY 슬롯 중심 계산 기준

// 그리드 y좌표 — 모든 row에 균일 간격(예전엔 row>=2에 여백을 더해 straddle되는 매치가
//   두 상위 매치 사이 중앙에서 어긋났음). 균일 간격이라야 상위 라운드가 정확히 중앙에 위치.
const gridSlotTop = (r) => LABEL_H + r * SLOT_H;

// 공통 대진표 배경색 범례. 대회별로 goldLabel만 다름 (우승/MSI 진출/진출 등).
const BracketLegend = ({ goldLabel = '우승/진출' }) => (
  <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-white/50">
    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> {goldLabel}</span>
    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
  </div>
);

// DEMACIA 브래킷 — 컬럼당 여러 브래킷 그룹을 세로로 배치. MsiSlot 재사용으로 다른 대진표와 일관.
//   msiSet(진출/우승) = 금색, 매치 승자 = 파랑, elimSet = 빨강.
//   connectors: [srcMatchId, destMatchId, destSlot('a'|'b')] — 매치 카드 간 SVG 연결선.
// msiMatchIds: 지정 시 진출(금색)은 해당 매치(진출 확정 경기)의 승자에게만 — 0-0 등 관련 없는 경기엔 표시하지 않음.
// elimMatchIds: 지정 시 탈락(빨강)은 해당 매치(탈락 결정 경기)의 패자에게만.
const DemaciaBracket = ({ columns, teams, msiSet, msiMatchIds, elimSet, elimMatchIds, connectors, onTeamClick, teamOverride }) => {
  const teamMap = Object.fromEntries((teams || []).map((t) => [t.slot, t]));
  const resolveShort = (v) => (v && teamMap[v]?.short) || (v && !teamMap[v] ? v : null);
  const wrapRef = useRef(null);
  const [connPaths, setConnPaths] = useState([]);
  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });
  const matchDisplayName = (m) => m.id === 'GF' ? 'Grand Final' : m.id;
  // flag: 명시적 슬롯 색('msi'|'win'|'elim'|'' = 색 없음). undefined면 전역 set·승자 여부로 폴백.
  const toSlot = (v, isWinner, score, flag, matchId) => {
    const short = resolveShort(v);
    const slot = short ? { short } : { label: 'TBD' };
    if (short) {
      if (flag !== undefined) { if (flag) slot[flag] = true; }
      else if (msiSet?.has(short) && (!msiMatchIds || (isWinner && msiMatchIds.includes(matchId)))) slot.msi = true;
      else if (isWinner) slot.win = true;
      else if (elimSet?.has(short) && (!elimMatchIds || elimMatchIds.includes(matchId))) slot.elim = true;
    }
    if (score != null) slot.score = score;
    return slot;
  };
  const renderMatch = (m, showDate) => {
    const aShort = resolveShort(m.a), bShort = resolveShort(m.b);
    const aWin = m.winner && (m.winner === m.a || m.winner === aShort);
    const bWin = m.winner && (m.winner === m.b || m.winner === bShort);
    const dispName = m.name != null ? m.name : matchDisplayName(m); // '' 이면 헤더 숨김(스위스)
    let pred = null;
    const ra = gprScoreByShort[aShort], rb = gprScoreByShort[bShort];
    if (!m.winner && !m.scoreA && !m.scoreB && ra != null && rb != null) { // 0:0(미진행)도 예측 표시
      const need = { Bo1: 1, Bo3: 2, Bo5: 3 }[m.format] || 3;
      const pA = Math.round(bracketSeriesProb(bracketGameProb(ra, rb), need) * 100);
      pred = { pA, pB: 100 - pA };
    }
    return (
      <div key={m.id} className="flex flex-col">
        {(dispName || (showDate && (m.day || m.time))) && (
        <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider px-0.5 mb-1 flex items-baseline gap-1.5">
          <span>{dispName}</span>
          {showDate && (m.day || m.time) && <span className="text-white/30 normal-case font-normal ml-auto">{[m.day?.replace(/^(\d+)-(\d+)$/, '$1/$2'), m.time].filter(Boolean).join(' ')}</span>}
        </span>
        )}
        <div data-card-id={m.id} className="relative rounded-lg bg-[#232733] border border-white/[0.14] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_8px_20px_-12px_rgba(0,0,0,0.8)]">
          <MsiSlot s={toSlot(m.a, aWin, pred ? null : m.scoreA, m.aFlag, m.id)} predPct={pred?.pA} onTeamClick={onTeamClick} teamOverride={teamOverride} />
          <div className="h-px bg-white/10"><MatchButton a={{ short: aShort, score: m.scoreA }} b={{ short: bShort, score: m.scoreB }} /></div>
          <MsiSlot s={toSlot(m.b, bWin, pred ? null : m.scoreB, m.bFlag, m.id)} predPct={pred?.pB} onTeamClick={onTeamClick} teamOverride={teamOverride} />
        </div>
      </div>
    );
  };
  useLayoutEffect(() => {
    if (!connectors?.length || !wrapRef.current) { setConnPaths([]); return; }
    const wrap = wrapRef.current;
    const wRect = wrap.getBoundingClientRect();
    setSvgSize({ w: wrap.scrollWidth, h: wrap.scrollHeight });
    const cardPos = (id) => {
      const el = wrap.querySelector(`[data-card-id="${id}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const slots = el.children;
      const slotA = slots[0]?.getBoundingClientRect();
      const slotB = slots[2]?.getBoundingClientRect();
      return {
        right: r.right - wRect.left,
        left: r.left - wRect.left,
        cy: (r.top + r.bottom) / 2 - wRect.top,
        aCy: slotA ? (slotA.top + slotA.bottom) / 2 - wRect.top : null,
        bCy: slotB ? (slotB.top + slotB.bottom) / 2 - wRect.top : null,
      };
    };
    const paths = [];
    for (const [srcId, destId, destSlot] of connectors) {
      const src = cardPos(srcId), dest = cardPos(destId);
      if (!src || !dest) continue;
      const y2 = destSlot === 'a' ? dest.aCy : destSlot === 'b' ? dest.bCy : dest.cy;
      const midX = (src.right + dest.left) / 2;
      paths.push(`M ${src.right} ${src.cy} H ${midX} V ${y2} H ${dest.left}`);
    }
    setConnPaths(paths);
  }, [connectors, columns, teams, msiSet, elimSet]);
  // 라운드로빈 순위표 — 3팀이 각 2경기씩. 1위(2승)만 진출, 2·3위 탈락.
  const renderRRStandings = (matches) => {
    const parts = new Set();
    for (const m of matches) {
      const a = resolveShort(m.a); if (a) parts.add(a);
      const b = resolveShort(m.b); if (b) parts.add(b);
    }
    const list = Array.from(parts);
    const wins = Object.fromEntries(list.map((p) => [p, 0]));
    const losses = Object.fromEntries(list.map((p) => [p, 0]));
    const diff = Object.fromEntries(list.map((p) => [p, 0])); // 세트 득실차
    for (const m of matches) {
      const sa = resolveShort(m.a), sb = resolveShort(m.b);
      if (m.scoreA != null && m.scoreB != null) {
        if (sa && diff[sa] != null) diff[sa] += m.scoreA - m.scoreB;
        if (sb && diff[sb] != null) diff[sb] += m.scoreB - m.scoreA;
      }
      if (!m.winner) continue;
      const a = resolveShort(m.a), b = resolveShort(m.b);
      const winShort = m.winner === m.a || m.winner === a ? a : b;
      const loseShort = winShort === a ? b : a;
      if (winShort && wins[winShort] != null) wins[winShort]++;
      if (loseShort && losses[loseShort] != null) losses[loseShort]++;
    }
    const sorted = list.slice().sort((x, y) => wins[y] - wins[x] || losses[x] - losses[y] || diff[y] - diff[x]);
    const rows = sorted.length > 0 ? sorted.map((short) => ({ short, w: wins[short], l: losses[short], d: diff[short] })) : [null, null, null];
    return (
      <div className="mt-1 relative rounded-lg bg-[#232733] border border-white/[0.14] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_8px_20px_-12px_rgba(0,0,0,0.8)]">
        <div className="px-2.5 py-1.5 bg-white/10 text-[10px] font-black text-white/70 uppercase tracking-wider">순위표</div>
        {rows.map((r, i) => {
          const rank = i + 1;
          const played = r ? r.w + r.l : 0;
          const completed = r && played === 2;
          const bg = r && msiSet?.has(r.short) ? 'rgba(232,199,126,0.16)'
                    : rank === 1 && completed ? 'rgba(96,165,250,0.14)'
                    : rank > 1 && completed ? 'rgba(248,113,113,0.18)'
                    : 'transparent';
          const accent = r && msiSet?.has(r.short) ? '#E8C77E'
                        : rank === 1 && completed ? '#60A5FA'
                        : rank > 1 && completed ? '#F87171'
                        : null;
          return (
            <div key={i}
                 className={`flex items-center gap-1.5 px-2.5 py-1.5 min-h-[30px]${r ? ' cursor-pointer hover:brightness-125 transition-all' : ''}`}
                 style={{ backgroundColor: bg }}
                 onClick={r ? () => onTeamClick?.(r.short) : undefined}>
              <span className="text-[10px] text-white/50 w-3 font-bold shrink-0">{rank}</span>
              {r ? (
                <>
                  <TeamLogo src={logoByShort[r.short]} size={14} />
                  <span className="text-xs font-bold truncate flex-1" style={{ color: accent || 'rgba(255,255,255,0.88)' }}>{r.short}</span>
                  <span className="font-mono tabular-nums text-xs shrink-0" style={{ color: accent || 'rgba(255,255,255,0.55)' }}>{r.w}-{r.l}</span>
                  <span className="font-mono tabular-nums text-[11px] shrink-0 w-7 text-right" style={{ color: r.d > 0 ? '#34D399' : r.d < 0 ? '#F87171' : '#9CA3AF' }}>{r.d > 0 ? `+${r.d}` : r.d}</span>
                </>
              ) : (
                <>
                  <span className="text-xs text-white/35 flex-1">TBD</span>
                  <span className="font-mono tabular-nums text-xs text-white/40 shrink-0">0-0</span>
                </>
              )}
            </div>
          );
        })}
      </div>
    );
  };
  // 싱글 엘리미네이션 그리드: 카드 2행 span, 라운드가 진행될수록 시작 위치가 중앙으로 오도록 계산
  //   Round k, match i → gridStart = 2^k + i * 2^(k+1). 총 rows = 2 * (첫 라운드 매치 수).
  const SLOT_H_D = 46, ROW_GAP_D = 8;
  return (
    <div className="pb-1 msi-scroll" style={{ overflowX: 'auto' }}>
    <div ref={wrapRef} className="relative flex gap-4 items-stretch w-fit pb-3">
      {columns.map((col, ci) => (
        <div key={ci} className={`flex flex-col shrink-0 ${col.gridRows ? 'gap-2' : 'gap-4 justify-center'}`} style={{ width: 200 }}>
          {col.groups.map((g, gi) => (
            <div key={gi} className="flex flex-col gap-2">
              <div className="text-[11px] text-white/50 font-black tracking-wider px-1 flex items-baseline gap-1.5">
                {[!g.showMatchDate ? g.day : null, g.format, g.label].filter(Boolean).map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span className="text-white/40">·</span>}
                    <span className={part === g.label ? 'text-white/70' : undefined}>{part}</span>
                  </React.Fragment>
                ))}
              </div>
              {col.gridRows ? (
                <div className="grid" style={{ gridTemplateRows: `repeat(${col.gridRows}, ${SLOT_H_D}px)`, rowGap: `${ROW_GAP_D}px` }}>
                  {g.matches.map((m) => (
                    <div key={m.id} style={{ gridRow: `${m.gridStart} / span 2` }}>
                      {renderMatch(m, g.showMatchDate)}
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  {g.matches.map((m) => renderMatch(m, g.showMatchDate))}
                  {g.showRRStandings && renderRRStandings(g.matches)}
                </>
              )}
            </div>
          ))}
        </div>
      ))}
      {connPaths.length > 0 && (
        <svg
          className="pointer-events-none absolute top-0 left-0"
          width={svgSize.w} height={svgSize.h}
          style={{ overflow: 'visible' }}
        >
          {connPaths.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={1.5} />
          ))}
        </svg>
      )}
    </div>
    </div>
  );
};

// 스위스 스테이지를 DCGI 그룹 스테이지 모양(기록별 컬럼·카드)으로 렌더.
//   bracketFromColumns 라운드(=컬럼)를 recordKey로 그룹핑해 DemaciaBracket에 넘긴다.
const SwissBracket = ({ swiss, onTeamClick, bo, teamOverride }) => {
  const winnerOf = (m) => (m.a?.win || m.a?.msi) ? m.a?.short : ((m.b?.win || m.b?.msi) ? m.b?.short : null);
  const msiSet = new Set(), elimSet = new Set();
  for (const r of swiss?.rounds || []) for (const m of r.matches || []) for (const s of [m.a, m.b]) {
    if (s?.short) { if (s.msi) msiSet.add(s.short); if (s.elim) elimSet.add(s.short); }
  }
  // 16팀 스위스(2023~ Worlds): 2승 매치 승자=진출(금색), 2패 매치 패자=탈락(빨강), 그 외 매치 승자=라운드 승리(파랑).
  const distinct = new Set();
  for (const r of swiss?.rounds || []) for (const m of r.matches || []) for (const s of [m.a, m.b]) if (s?.short) distinct.add(s.short);
  const is16 = distinct.size === 16;
  const CLINCH = 3; // 3승 진출 / 3패 탈락 → 직전(2승·2패) 매치가 진출/탈락 결정전
  // recordKey가 없으면(라운드별로만 구분된 스위스: LCS Lock-In 등) 진행 결과로 각 매치의 기록(m-n)을 계산.
  const teamWL = {}, recOf = {};
  for (const round of swiss?.rounds || []) {
    for (const m of round.matches || []) {
      const a = m.a?.short, b = m.b?.short;
      const r = (a && teamWL[a]) || (b && teamWL[b]) || { w: 0, l: 0 };
      recOf[m.id] = `${r.w}-${r.l}`;
    }
    for (const m of round.matches || []) {
      const a = m.a?.short, b = m.b?.short, w = winnerOf(m), l = (w === a ? b : a);
      if (w) { teamWL[w] = teamWL[w] || { w: 0, l: 0 }; teamWL[w].w++; }
      if (l && (l === a || l === b)) { teamWL[l] = teamWL[l] || { w: 0, l: 0 }; teamWL[l].l++; }
    }
  }
  // Bo 표기. bo 설정이 있으면 기록으로 판별, 없으면 매치의 게임 수(scoreA+scoreB)로 도출(1→Bo1,2~3→Bo3,4~5→Bo5).
  const boFor = (recordKey, sample) => {
    if (bo) { const [w, l] = (recordKey || '').split('-').map(Number); return (w === bo.clinchAt || l === bo.clinchAt) ? bo.clinch : bo.base; }
    const g = (sample?.a?.score || 0) + (sample?.b?.score || 0);
    return g <= 0 ? null : g <= 1 ? 1 : g <= 3 ? 3 : 5;
  };
  const columns = (swiss?.rounds || []).map((round) => {
    const byRec = {};
    for (const m of round.matches || []) { const k = m.recordKey || recOf[m.id] || m.title || ''; (byRec[k] = byRec[k] || []).push(m); }
    return {
      groups: Object.entries(byRec).map(([rec, ms]) => {
        const boN = boFor(rec, ms[0]);
        return {
          label: boN ? `${rec} · Bo${boN}` : rec, // "m-n" (+ Bo)
          showMatchDate: true, // 경기 일정(m.time) 표시
          matches: ms.map((m) => {
            const a = m.a?.short, b = m.b?.short, w = winnerOf(m);
            let aFlag, bFlag;
            if (is16) {
              const [W, L] = (m.recordKey || recOf[m.id] || '0-0').split('-').map(Number);
              const loser = w ? (w === a ? b : a) : null;
              aFlag = ''; bFlag = '';
              if (w) {
                if (W === CLINCH - 1) { if (w === a) aFlag = 'msi'; else bFlag = 'msi'; }            // 2승 매치 승자 = 진출
                else if (W < CLINCH - 1 && L < CLINCH - 1) { if (w === a) aFlag = 'win'; else bFlag = 'win'; } // 그 외 매치 승자 = 라운드 승리
              }
              if (loser && L === CLINCH - 1) { if (loser === a) aFlag = 'elim'; else bFlag = 'elim'; }  // 2패 매치 패자 = 탈락
            }
            return { id: m.id, name: '', time: m.time, a, b, winner: w, scoreA: m.a?.score, scoreB: m.b?.score, aFlag, bFlag };
          }),
        };
      }),
    };
  });
  return <DemaciaBracket columns={columns} teams={[]} msiSet={msiSet} elimSet={elimSet} onTeamClick={onTeamClick} teamOverride={teamOverride} />;
};

// 그룹 스테이지 완전 탈락 집합 계산.
//   M19-M20 패자 + M16-M18 라운드로빈 2·3위 (승수 < 2인 팀).
const computeGroupEliminated = (matches, teamMap) => {
  const out = new Set();
  const shortOf = (v) => (v && teamMap[v]?.short) || (v && !teamMap[v] ? v : null);
  const loserOf = (m) => {
    if (!m?.winner) return null;
    const a = shortOf(m.a), b = shortOf(m.b);
    return m.winner === m.a || m.winner === a ? b : a;
  };
  // M19-M20 패자
  for (const id of ['M19', 'M20']) {
    const m = matches.find((x) => x.id === id);
    const l = loserOf(m); if (l) out.add(l);
  }
  // M16-M18 라운드로빈: 각 팀 승수 카운트
  const rr = matches.filter((m) => ['M16', 'M17', 'M18'].includes(m.id) && m.winner);
  if (rr.length === 3) {
    const wins = {};
    for (const m of rr) {
      const w = m.winner === m.a || m.winner === shortOf(m.a) ? shortOf(m.a) : shortOf(m.b);
      if (w) wins[w] = (wins[w] || 0) + 1;
    }
    Object.entries(wins).forEach(([short, w]) => { if (w < 2) out.add(short); });
    // 0승 팀도 wins 객체에 없으니 매치 참가자 중 wins에 없는 팀 추가
    const players = new Set();
    for (const m of rr) { const a = shortOf(m.a), b = shortOf(m.b); if (a) players.add(a); if (b) players.add(b); }
    for (const p of players) if (!wins[p]) out.add(p);
  }
  return out;
};

// 녹아웃 완전 탈락 집합 = GF 이외 매치의 패자.
// prev('M21:W' 등) 기준 슬롯 보정 — 이전 경기 승자/패자가 반대 칸에 들어가 있으면 a·b(점수·플래그 포함)를 맞바꾼다.
const alignByPrev = (matches) => {
  const byId = Object.fromEntries(matches.map((m) => [m.id, m]));
  const resolve = (ref) => {
    const [id, wl] = String(ref || '').split(':');
    const s = byId[id];
    if (!s?.winner || !s.a || !s.b) return null;
    const w = s.winner === s.a || s.winner === s.b ? s.winner : null;
    if (!w) return null;
    return wl === 'L' ? (w === s.a ? s.b : s.a) : w;
  };
  return matches.map((m) => {
    if (!m.prev || !m.a || !m.b) return m;
    const ea = resolve(m.prev.a), eb = resolve(m.prev.b);
    if ((ea && m.b === ea && m.a !== ea) || (eb && m.a === eb && m.b !== eb)) {
      return { ...m, a: m.b, b: m.a, scoreA: m.scoreB, scoreB: m.scoreA, aFlag: m.bFlag, bFlag: m.aFlag };
    }
    return m;
  });
};
const computeKnockoutEliminated = (matches, teamMap) => {
  const out = new Set();
  const shortOf = (v) => (v && teamMap[v]?.short) || (v && !teamMap[v] ? v : null);
  for (const m of matches) {
    if (m.id === 'GF' || !m.winner) continue;
    const a = shortOf(m.a), b = shortOf(m.b);
    const loser = m.winner === m.a || m.winner === a ? b : a;
    if (loser) out.add(loser);
  }
  return out;
};

// 마지막 라운드에서 우승(msi) 팀이 나온 경기의 패자는 갈 곳이 없으므로 탈락 표기(데이터에 elim 누락 시 보정).
const markFinalLosers = (rounds) => {
  if (!rounds?.length) return rounds;
  const last = rounds[rounds.length - 1];
  let changed = false;
  const matches = (last.matches || []).map((m) => {
    const a = m.a, b = m.b;
    if (!a?.short || !b?.short || !(a.msi || b.msi) || (a.msi && b.msi)) return m;
    const k = a.msi ? 'b' : 'a';
    if (m[k].elim || m[k].win) return m;
    changed = true;
    return { ...m, [k]: { ...m[k], elim: true } };
  });
  return changed ? [...rounds.slice(0, -1), { ...last, matches }] : rounds;
};
// 연결선 기준 슬롯 보정 — 이전 경기 승자(또는 '패자' 시드면 패자)가 연결선 반대쪽 칸에 들어가 있으면
//   두 칸의 팀 정보(팀·점수·승패)를 맞바꾼다. 시드 라벨은 칸에 그대로 둔다(API 팀 순서가 대진 규칙과 다를 때).
const alignSlotsToConnectors = (rounds, conns) => {
  if (!rounds?.length || !conns?.length) return rounds;
  const out = rounds.map((r) => ({ ...r, matches: (r.matches || []).map((m) => ({ ...m })) }));
  const winOf = (m) => (m?.a?.short && m?.b?.short ? ((m.a.win || m.a.msi) ? m.a.short : (m.b.win || m.b.msi) ? m.b.short : null) : null);
  const TEAM_KEYS = ['short', 'score', 'win', 'msi', 'elim', 'label'];
  const done = new Set();
  for (const [fR, fM, , tR, tM, tS] of conns) {
    if (tS !== 'a' && tS !== 'b') continue;
    const src = out[fR]?.matches?.[fM], dst = out[tR]?.matches?.[tM];
    if (!src || !dst || done.has(`${tR}-${tM}`)) continue;
    const w = winOf(src); if (!w) continue;
    const exp = /패자/.test(dst[tS]?.seed || '') ? (w === src.a.short ? src.b.short : src.a.short) : w;
    const other = tS === 'a' ? 'b' : 'a';
    if (dst[tS]?.short === exp || dst[other]?.short !== exp) continue;
    const pick = (s) => Object.fromEntries(TEAM_KEYS.filter((k) => s?.[k] !== undefined).map((k) => [k, s[k]]));
    const strip = (s) => Object.fromEntries(Object.entries(s || {}).filter(([k]) => !TEAM_KEYS.includes(k)));
    const ta = pick(dst.a), tb = pick(dst.b);
    dst.a = { ...strip(dst.a), ...tb }; dst.b = { ...strip(dst.b), ...ta };
    done.add(`${tR}-${tM}`);
  }
  return out;
};
// totalRows/startRow 없는 대진(예: FST 녹아웃)도 공통 그리드 템플릿으로 — 1라운드는 2칸 간격,
//   다음 라운드는 경기 수가 절반이면 두 이전 경기 사이 가운데, 같으면 같은 줄, 그 외엔 세로 가운데 정렬.
const autoGridRows = (rounds) => {
  let prev = null;
  const out = rounds.map((r) => {
    const n = r.matches.length;
    const rows = r.matches.map((m, i) => {
      if (!prev) return i * 2;
      if (prev.length === 2 * n) return (prev[2 * i] + prev[2 * i + 1]) / 2;
      if (prev.length === n) return prev[i];
      const mid = (prev[0] + prev[prev.length - 1]) / 2;
      return mid - (n - 1) + i * 2;
    });
    const lo = Math.min(...rows, 0);
    prev = rows.map((x) => x - lo);
    return { ...r, matches: r.matches.map((m, i) => ({ ...m, startRow: prev[i] })) };
  });
  return { rounds: out, totalRows: Math.max(...out.flatMap((r) => r.matches.map((m) => m.startRow))) + 1 };
};
console.assert(autoGridRows([{ matches: [{}, {}] }, { matches: [{}] }]).rounds[1].matches[0].startRow === 1, 'autoGridRows');

const MsiBracket = ({ rounds: roundsIn0, totalRows: totalRows0, connectors: connData, cardPrefix = '', wrapScroll = true, onTeamClick, groupGap = false, teamOverride }) => {
  const auto = useMemo(() => (!totalRows0 && !groupGap && roundsIn0?.length ? autoGridRows(roundsIn0) : null), [roundsIn0, totalRows0, groupGap]);
  const roundsIn = auto ? auto.rounds : roundsIn0;
  const totalRows = auto ? auto.totalRows : totalRows0;
  const rounds = useMemo(() => markFinalLosers(alignSlotsToConnectors(roundsIn, connData)), [roundsIn, connData]);
  const useGrid = !!totalRows;
  const colH = useGrid ? gridSlotTop(totalRows - 1) + 2 * ACTUAL_SLOT_H + 2 : undefined;
  const totalW = rounds.length * COL_W + (rounds.length - 1) * COL_GAP;
  const wrapRef = useRef(null);
  const [connPaths, setConnPaths] = useState([]);
  const [svgSize, setSvgSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    if (!connData?.length || !wrapRef.current) {
      setConnPaths([]);
      return;
    }
    const wrap = wrapRef.current;
    const wRect = wrap.getBoundingClientRect();
    // 슬롯 높이가 카드마다 달라(팀 39px·라벨 32px) 수식으로는 중심이 어긋나므로
    // 그리드 모드에서도 실제 DOM 위치를 측정해 연결선을 그린다.
    setSvgSize({ w: useGrid ? totalW : wrap.scrollWidth, h: useGrid ? colH : wrap.scrollHeight });

    const slotCenterY = (el, slot) => {
      const first = el.firstElementChild;
      const hasTitleEl = first?.hasAttribute('data-title');
      const slotAEl = hasTitleEl ? first.nextElementSibling : first;
      const slotBEl = slotAEl?.nextElementSibling?.nextElementSibling;
      if (!slotAEl || !slotBEl) {
        const r = el.getBoundingClientRect();
        return (r.top + r.bottom) / 2 - wRect.top;
      }
      const rA = slotAEl.getBoundingClientRect();
      const rB = slotBEl.getBoundingClientRect();
      const aCy = (rA.top + rA.bottom) / 2 - wRect.top;
      const bCy = (rB.top + rB.bottom) / 2 - wRect.top;
      if (slot === 'a') return aCy;
      if (slot === 'b') return bCy;
      return (aCy + bCy) / 2;
    };

    const allCards = Array.from(wrap.querySelectorAll('[data-card]'));
    // 카드 사각형(관통 판정용) — 그리드 모드에서는 카드 위 라벨(제목/시간)도 함께 체크한다
    const cardRects = [];
    for (const el of allCards) {
      const id = el.getAttribute('data-card');
      const r = el.getBoundingClientRect();
      cardRects.push({ id, x1: r.left - wRect.left, x2: r.right - wRect.left, y1: r.top - wRect.top, y2: r.bottom - wRect.top });
      const label = el.previousElementSibling;
      if (label && label.tagName === 'SPAN') {
        const lr = label.getBoundingClientRect();
        cardRects.push({ id, x1: lr.left - wRect.left, x2: lr.right - wRect.left, y1: lr.top - wRect.top, y2: lr.bottom - wRect.top });
      }
    }
    // 직선 세그먼트가 카드 내부를 관통하는지 (양 끝 카드는 제외)
    const hits = (pts, exclude) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [p1, p2] = [pts[i], pts[i + 1]];
        for (const r of cardRects) {
          if (exclude.includes(r.id)) continue;
          const pad = 3, rx1 = r.x1 + pad, rx2 = r.x2 - pad, ry1 = r.y1 + pad, ry2 = r.y2 - pad;
          if (Math.abs(p1[1] - p2[1]) < 0.5) { const y = p1[1], xa = Math.min(p1[0], p2[0]), xb = Math.max(p1[0], p2[0]); if (y > ry1 && y < ry2 && xa < rx2 && xb > rx1) return true; }
          else { const x = p1[0], ya = Math.min(p1[1], p2[1]), yb = Math.max(p1[1], p2[1]); if (x > rx1 && x < rx2 && ya < ry2 && yb > ry1) return true; }
        }
      }
      return false;
    };
    const paths = connData.map(([fR, fM, fS, tR, tM, tS]) => {
      if (fR === tR) return null; // 같은 컬럼(라운드) 간 연결선은 그리지 않음
      const fromEl = wrap.querySelector(`[data-card="${fR}-${fM}"]`);
      const toEl = wrap.querySelector(`[data-card="${tR}-${tM}"]`);
      if (!fromEl || !toEl) return null;
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();
      const fx = fRect.right - wRect.left;
      const tx = tRect.left - wRect.left;
      const fy = slotCenterY(fromEl, fS);
      const ty = slotCenterY(toEl); // 진출선은 다음 대진 카드의 세로 가운데로 모음 — 슬롯별로 꽂으면 선이 교차함
      const flat = Math.abs(fy - ty) <= 2;
      if (flat) return `M ${fx} ${fy} L ${tx} ${ty}`;

      // 기본 경로(중간에서 한 번 꺾기). 카드를 관통하지 않으면 그대로 사용.
      const mx = (fx + tx) / 2;
      const exclude = [`${fR}-${fM}`, `${tR}-${tM}`];
      const simple = [[fx, fy], [mx, fy], [mx, ty], [tx, ty]];
      if (!hits(simple, exclude)) return `M ${fx} ${fy} L ${mx} ${fy} L ${mx} ${ty} L ${tx} ${ty}`;

      // 관통 시: 사이 카드들을 피해 위/아래 빈 공간으로 우회(세로 꺾임은 칸 사이 gap에서만).
      const loR = Math.min(fR, tR), hiR = Math.max(fR, tR);
      const between = cardRects.filter((r) => { const m = r.id.match(/^(\d+)-/); return m && +m[1] > loR && +m[1] < hiR; });
      if (between.length) {
        const minTop = Math.min(...between.map((r) => r.y1)), maxBottom = Math.max(...between.map((r) => r.y2));
        const above = minTop - 10, below = maxBottom + 10;
        const detourY = Math.abs(fy - above) + Math.abs(ty - above) <= Math.abs(fy - below) + Math.abs(ty - below) ? above : below;
        const gx1 = fx + COL_GAP / 2, gx2 = tx - COL_GAP / 2;
        return `M ${fx} ${fy} L ${gx1} ${fy} L ${gx1} ${detourY} L ${gx2} ${detourY} L ${gx2} ${ty} L ${tx} ${ty}`;
      }
      return `M ${fx} ${fy} L ${mx} ${fy} L ${mx} ${ty} L ${tx} ${ty}`;
    }).filter(Boolean);

    setConnPaths(paths);
  }, [useGrid, rounds, connData]);

  return (
    <div className={`pb-1${useGrid && wrapScroll ? ' msi-scroll' : ''}`} style={useGrid && wrapScroll ? { overflowX: 'auto', overflowY: 'hidden' } : {}}>
      <div ref={wrapRef} style={{
        position: 'relative',
        display: 'flex',
        gap: COL_GAP,
        ...(useGrid ? { width: totalW, height: colH } : {}),
      }}>
        {/* 연결선 (그리드·비그리드 모두 DOM 실측 기반) */}
        {connPaths.length > 0 && (
          <svg style={{
            position: 'absolute', top: 0, left: 0,
            width: svgSize.w, height: svgSize.h,
            pointerEvents: 'none', overflow: 'visible',
          }}>
            {connPaths.map((d, i) => (
              <path key={i} d={d}
                stroke="rgba(255,255,255,0.14)" strokeWidth={1.5}
                fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
        )}

        {rounds.map((r, ri) => (
          <div key={ri}
            style={useGrid
              ? { position: 'relative', width: COL_W, flexShrink: 0, height: colH }
              : { display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: groupGap ? 0 : 20, flex: 1, minWidth: 0 }}>
            {!useGrid && r.title && (
              <p className="text-[11px] font-black text-white/40 uppercase tracking-wider" style={groupGap ? { marginBottom: 4 } : undefined}>{r.title}</p>
            )}
            {r.matches.map((m, mi) => {
              const pred = matchPrediction(m.a, m.b);
              if (!useGrid) {
                // groupGap(스위스): 같은 기록(recordKey)은 헤더로 한 번만 표기, 그 안 경기는 작은 간격으로 구분
                const isGroupStart = groupGap && (mi === 0 || (m.recordKey || '') !== (r.matches[mi - 1].recordKey || ''));
                const card = (
                  <div data-card={`${ri}-${mi}`} {...(cardPrefix && { 'data-xcard': `${cardPrefix}${ri}-${mi}` })}
                    style={groupGap ? { marginTop: isGroupStart ? 0 : 8 } : undefined}
                    className="relative rounded-lg bg-[#232733] border border-white/[0.14] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_8px_20px_-12px_rgba(0,0,0,0.8)]">
                    {!groupGap && (m.title || m.time) && (
                      <div data-title="" className="px-2.5 py-1.5 bg-white/[0.03] border-b border-white/[0.06] text-[10px] font-bold tracking-[0.06em] text-white/55 flex items-center gap-2">
                        <span>{m.title}</span>
                        {m.time && <span className="ml-auto text-white/40 font-semibold">{m.time}</span>}
                      </div>
                    )}
                    <MsiSlot s={m.a} predPct={pred?.pA} onTeamClick={onTeamClick} teamOverride={teamOverride} />
                    <div className="h-px bg-white/10"><MatchButton a={m.a} b={m.b} /></div>
                    <MsiSlot s={m.b} predPct={pred?.pB} onTeamClick={onTeamClick} teamOverride={teamOverride} />
                  </div>
                );
                if (groupGap) {
                  return (
                    <React.Fragment key={mi}>
                      {isGroupStart && m.title && (
                        <p className="text-[11px] font-black text-white/70 uppercase tracking-wider" style={{ marginTop: mi > 0 ? 22 : 0, marginBottom: 5 }}>{m.title}</p>
                      )}
                      {card}
                    </React.Fragment>
                  );
                }
                return <React.Fragment key={mi}>{card}</React.Fragment>;
              }
              const sr = m.startRow ?? 0;
              const cardTop = gridSlotTop(sr);
              const labelTop = cardTop - LABEL_H;
              return (
                <React.Fragment key={mi}>
                  {(m.title || m.time) && (
                    <span style={{
                      position: 'absolute', top: labelTop, left: 0, right: 0, height: LABEL_H,
                      display: 'flex', alignItems: 'center', gap: 6,
                      fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.4)',
                      textTransform: 'uppercase', letterSpacing: '0.05em',
                    }}>
                      {m.title}
                      {m.time && <span style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.32)', fontWeight: 600, textTransform: 'none', letterSpacing: 0 }}>{m.time}</span>}
                    </span>
                  )}
                  <div
                    data-card={`${ri}-${mi}`}
                    {...(cardPrefix && { 'data-xcard': `${cardPrefix}${ri}-${mi}` })}
                    className="relative rounded-lg bg-[#232733] border border-white/[0.14] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_8px_20px_-12px_rgba(0,0,0,0.8)]"
                    style={{ position: 'absolute', top: cardTop, left: 0, right: 0 }}>
                    <MsiSlot s={m.a} predPct={pred?.pA} onTeamClick={onTeamClick} teamOverride={teamOverride} />
                    <div className="h-px bg-white/10"><MatchButton a={m.a} b={m.b} /></div>
                    <MsiSlot s={m.b} predPct={pred?.pB} onTeamClick={onTeamClick} teamOverride={teamOverride} />
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

// 섹션 간 연결선을 그리는 브래킷 그룹 컨테이너
const BracketGroup = ({ sections, crossConnectors, onTeamClick, teamOverride }) => {
  const wrapRef = useRef(null);
  const [crossPaths, setCrossPaths] = useState([]);

  const slotY = (el, slot, wRect) => {
    if (!el) return null;
    const first = el.firstElementChild;
    const hasTitleEl = first?.hasAttribute('data-title');
    const slotAEl = hasTitleEl ? first.nextElementSibling : first;
    const slotBEl = slotAEl?.nextElementSibling?.nextElementSibling;
    if (!slotAEl || !slotBEl) {
      const r = el.getBoundingClientRect();
      return (r.top + r.bottom) / 2 - wRect.top;
    }
    const rA = slotAEl.getBoundingClientRect();
    const rB = slotBEl.getBoundingClientRect();
    const aCy = (rA.top + rA.bottom) / 2 - wRect.top;
    const bCy = (rB.top + rB.bottom) / 2 - wRect.top;
    if (slot === 'a') return aCy;
    if (slot === 'b') return bCy;
    return (aCy + bCy) / 2;
  };

  useLayoutEffect(() => {
    if (!crossConnectors?.length || !wrapRef.current) { setCrossPaths([]); return; }
    const wrap = wrapRef.current;
    const wRect = wrap.getBoundingClientRect();
    const paths = crossConnectors.map(([fSec, fR, fM, fSlot, tSec, tR, tM, tSlot]) => {
      const fromEl = wrap.querySelector(`[data-xcard="s${fSec}-${fR}-${fM}"]`);
      const toEl = wrap.querySelector(`[data-xcard="s${tSec}-${tR}-${tM}"]`);
      if (!fromEl || !toEl) return null;
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();
      const fx = fRect.right - wRect.left;
      const tx = tRect.left - wRect.left;
      const fy = slotY(fromEl, fSlot, wRect);
      const ty = slotY(toEl, tSlot, wRect);
      if (fy == null || ty == null) return null;
      const flat = Math.abs(fy - ty) <= 2;
      if (flat) return `M ${fx} ${fy} L ${tx} ${ty}`;

      // 두 라운드 사이에 다른 라운드(매치)를 건너뛰는 연결선은 그 매치 카드를 관통하지 않도록
      // 칸 사이 빈 공간(gap)에서만 꺾이고, 가로 이동은 건너뛰는 매치들을 모두 피하는 y에서 한다
      const loRound = Math.min(fR, tR);
      const hiRound = Math.max(fR, tR);
      if (hiRound - loRound > 1) {
        const skipped = Array.from(wrap.querySelectorAll('[data-xcard]')).filter((el) => {
          const m = el.getAttribute('data-xcard').match(/^s\d+-(\d+)-/);
          return m && +m[1] > loRound && +m[1] < hiRound;
        });
        if (skipped.length) {
          // 매치 카드 바로 위에 떠 있는 라운드/매치 제목 라벨도 함께 피해야 글자를 가리지 않는다
          const rects = skipped.flatMap((el) => {
            const r = [el.getBoundingClientRect()];
            const label = el.previousElementSibling;
            if (label && label.tagName === 'SPAN') r.push(label.getBoundingClientRect());
            return r;
          });
          const minTop = Math.min(...rects.map((r) => r.top)) - wRect.top;
          const maxBottom = Math.max(...rects.map((r) => r.bottom)) - wRect.top;
          const above = minTop - 10;
          const below = maxBottom + 10;
          const detourY = Math.abs(fy - above) + Math.abs(ty - above) <= Math.abs(fy - below) + Math.abs(ty - below)
            ? above
            : below;
          const gx1 = fx + COL_GAP / 2;
          const gx2 = tx - COL_GAP / 2;
          return `M ${fx} ${fy} L ${gx1} ${fy} L ${gx1} ${detourY} L ${gx2} ${detourY} L ${gx2} ${ty} L ${tx} ${ty}`;
        }
      }

      const mx = (fx + tx) / 2;
      return `M ${fx} ${fy} L ${mx} ${fy} L ${mx} ${ty} L ${tx} ${ty}`;
    }).filter(Boolean);
    setCrossPaths(paths);
  }, [sections, crossConnectors]);

  return (
    <div className="pb-1 msi-scroll" style={{ overflowX: 'auto' }}>
      <div ref={wrapRef} className="flex flex-col gap-8" style={{ position: 'relative', width: 'max-content' }}>
        {crossPaths.length > 0 && (
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}>
            {crossPaths.map((d, i) => (
              <path key={i} d={d} stroke="rgba(255,255,255,0.14)" strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </svg>
        )}
        {sections.map((sec, si) => (
          <div key={si}>
            {sec.name && <p className="text-left text-[11px] font-bold tracking-[0.06em] text-white/45 mb-3 pb-2 border-b border-white/[0.06]">{sec.name}</p>}
            <MsiBracket rounds={sec.rounds} totalRows={sec.totalRows} connectors={sec.connectors} cardPrefix={`s${si}-`} wrapScroll={false} onTeamClick={onTeamClick} teamOverride={teamOverride} />
          </div>
        ))}
      </div>
    </div>
  );
};

// 현재 순위 표 (그룹 단위로 재사용) — 승률 대신 예측 확률(PI+/PO/Worlds/우승)을 표기
// cols 가 주어지면 그 컬럼만 표시(단계별 뷰), 없으면 데이터 유무로 자동 판단
const StandingsTable = ({ rows, color, hasDiff, cols, onTeamClick, teamOverride, elimSet }) => {
  const minimal = !!cols?.minimal; // 최종 순위 등: 순위 + 팀 로고/이름만 (승-패·득실차·확률 숨김)
  const showDiff = !minimal && (cols?.diff ?? true); // 라운드로빈 순위표는 항상 득실차 표시
  const hasPiPlus = minimal ? false : (cols ? !!cols.piPlus : rows.some((r) => r.prob?.piPlus != null));
  const hasAdvance = minimal ? false : (cols ? !!cols.advance : rows.some((r) => r.prob));
  const hasChamp = minimal ? false : (cols ? !!cols.champ : rows.some((r) => r.prob));
  const hasRemark = !minimal && rows.some((r) => r.remark); // 비고(예: 몰수패) — 값이 있는 표에만 표시
  const hasWorlds = minimal ? false : (cols ? !!cols.worlds : rows.some((r) => r.prob?.worlds != null));
  // 확률 셀 (소수 2자리) — 값 + 막대 바
  const prob = (v, c, strong) => (
    <td className="py-2 px-2">
      <div className="flex items-center gap-2 justify-end">
        <div className="hidden sm:block w-14 h-1.5 rounded-full bg-white/5 overflow-hidden shrink-0">
          {v != null && (
            <div className="h-full rounded-full" style={{ width: `${Math.min(v, 100)}%`, backgroundColor: c }} />
          )}
        </div>
        <span className="font-mono tabular-nums w-16 text-right whitespace-nowrap"
          style={{ color: v != null ? c : '#6B7280', fontWeight: strong ? 800 : 500 }}>
          {v != null ? `${v.toFixed(2)}%` : '-'}
        </span>
      </div>
    </td>
  );
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse tabular-nums">
        <thead>
          <tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
            <th className="text-center font-bold py-2 px-2 w-10">#</th>
            <th className="text-left font-bold py-2 pr-2">팀</th>
            {!minimal && <th className="text-center font-bold py-2 px-2">승-패</th>}
            {hasRemark && <th className="text-center font-bold py-2 px-2">비고</th>}
            {showDiff && <th className="text-center font-bold py-2 px-2">득실차</th>}
            {hasPiPlus && <th className="text-right font-bold py-2 px-2">{cols?.labels?.piPlus || 'PI+ 진출'}</th>}
            {hasAdvance && <th className="text-right font-bold py-2 px-2">{cols?.labels?.advance || 'PO 진출'}</th>}
            {hasWorlds && <th className="text-right font-bold py-2 px-2">Worlds 진출</th>}
            {hasChamp && <th className="text-right font-bold py-2 px-2">우승</th>}
            {cols?.extra?.map(([k, l]) => <th key={k} className="text-right font-bold py-2 px-2 whitespace-nowrap">{l}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((t, ri) => {
            const pending = !t.short && t.pendingLabel; // 미확정 슬롯(예: 플레이-인 승자)
            const clickable = !pending && !!onTeamClick && knownTeam(t.short); // GPR에 없는 팀은 클릭 차단
            const elim = !!(t.short && elimSet?.has(t.short)); // 탈락 팀 회색 처리
            return (
              <tr
                key={t.short && t.short !== "TBD" ? t.short : `pending-${ri}`}
                className={`border-b border-white/[0.04] transition-colors ${pending ? 'opacity-60' : clickable ? 'cursor-pointer hover:bg-white/5' : ''}`}
                onClick={() => clickable && onTeamClick(t.short)}
              >
                <td className="py-2 px-2 text-white/40 font-mono">
                  {t.seedGroup ? (
                    <span className="flex items-center justify-center gap-1">
                      <GroupSymbol group={t.seedGroup} />
                      {t.rank}
                    </span>
                  ) : (
                    <span className="block text-center">{t.rank}</span>
                  )}
                </td>
                <td className="py-2 pr-2">
                  {pending ? (
                    <span className="text-white/50 italic">{t.pendingLabel} (미정)</span>
                  ) : (
                    <div className="flex items-center gap-2 min-w-0">
                      <div style={elim ? { filter: 'grayscale(1)', opacity: 0.4 } : undefined} className="shrink-0">
                        <TeamLogo src={teamOverride?.[t.short]?.logo || logoByShort[t.short]} />
                      </div>
                      <span className={`font-bold truncate ${elim ? 'text-white/35' : 'text-white/90'}`}>{teamOverride?.[t.short]?.name || nameByShort[t.short] || t.short}</span>
                    </div>
                  )}
                </td>
                {!minimal && <td className={`py-2 px-2 text-center font-mono ${elim ? 'text-white/30' : 'text-white/70'}`}>{t.games ? `${t.w}-${t.l}` : '-'}</td>}
                {hasRemark && <td className={`py-2 px-2 text-center text-xs font-bold whitespace-nowrap ${/몰수|실격/.test(t.remark || '') ? 'text-red-400/80' : 'text-white'}`}>{t.remark || ''}</td>}
                {showDiff && (
                  <td className="py-2 px-2 text-center font-mono"
                    style={{ color: elim ? 'rgba(255,255,255,0.3)' : (t.gd > 0 ? '#34D399' : t.gd < 0 ? '#F87171' : '#9CA3AF') }}>
                    {t.gd != null ? `${t.gd > 0 ? '+' : ''}${t.gd}` : '-'}
                  </td>
                )}
                {hasPiPlus && prob(t.prob?.piPlus, '#9CA3AF')}
                {hasAdvance && prob(t.prob?.advance, lighten(color))}
                {hasWorlds && prob(t.prob?.worlds, '#60A5FA')}
                {hasChamp && prob(t.prob?.champ, '#E8C77E', true)}
                {cols?.extra?.map(([k]) => <React.Fragment key={k}>{prob(t.prob?.[k], k === 'champ' ? '#E8C77E' : '#FFFFFF', k === 'champ')}</React.Fragment>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// 갱신 시각을 KST(시:분까지)로 표시. 날짜만 들어와도 그대로 출력
const fmtUpdated = (v) => {
  const d = new Date(v);
  if (isNaN(d.getTime())) return v;
  return d.toLocaleString('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  }) + ' KST';
};

// 단계별 뷰 설정 (LCK→LCK 에서 정규시즌/플레이-인/플레이오프 선택 시)
const STAGE_CFG = {
  '정규시즌': { cols: { diff: true, piPlus: true, advance: true, worlds: true, champ: true }, matches: false, heading: '정규시즌 순위', desc: '현재 순위 + 예상 진출·우승 확률.' },
  '플레이-인': { cols: { piPlus: true, advance: true }, matches: false, heading: '플레이-인 예측', desc: '레전드 5위 + 라이즈 1~3위 · 승자 2팀 플레이오프 진출 · 전 경기 Bo5' },
  '플레이오프': { cols: { advance: true, worlds: true, champ: true }, matches: false, heading: '플레이오프 예측', desc: '레전드 1~4위 + 플레이-인 통과 2팀 · 전 경기 Bo5' },
  '최종 순위': { cols: { diff: true }, matches: false, heading: '최종 순위', desc: '플레이오프 종료 후 확정' },
  '럼블 스테이지': { cols: { diff: true, piPlus: true, advance: true, worlds: true, champ: true, labels: { piPlus: '기사의 길+ 진출', advance: '플레이오프 진출' } }, matches: false, heading: '럼블 스테이지 순위', desc: '조별 Bo3 더블 라운드로빈 + 기사의 길+(기사의 길 또는 플레이오프 직행)/플레이오프/Worlds/우승 확률.' },
};

// LCP Split 3 단계별 설정 — 스위스 → 플레이-인 → 플레이오프
const LCP_STAGE_CFG = {
  '스위스 스테이지': {
    bracketKey: 'swiss', bracketTitle: '스위스 대진 (라운드별)',
  },
  '플레이-인 스테이지': { bracketKey: 'playin', bracketTitle: '플레이-인 대진' },
  '플레이오프': { bracketKey: 'playoffs', bracketTitle: '플레이오프 대진' },
};

// LPL Split 3 단계별 대진 (API 자동 갱신) — 기사의 길(Knights Rivals) / 플레이오프
const LPL_STAGE_CFG = {
  '기사의 길': { bracketKey: 'knights', bracketTitle: '기사의 길 대진' },
  '플레이오프': { bracketKey: 'playoffs', bracketTitle: '플레이오프 대진' },
};

// 진행 중 지역 리그 스플릿(LEC 서머·LCS 서머·CBLOL 스플릿2) — 정규시즌 종료 + 플레이오프 라이브 갱신
const LIVE_SPLIT_SUBS = new Set(['lec|Summer', 'lcs|Summer', 'cblol|Split 2']);
// 단계별 설정 — 정규시즌(순위·우승 확률) / 플레이오프(6팀 더블 엘리 대진, 라이브 갱신)
const LEC_STAGE_CFG = {
  '정규시즌': {
    pred: true,
    cols: { advance: true, champ: true, labels: { advance: '플레이오프 진출' } },
    heading: '정규시즌 순위',
    desc: '싱글 라운드로빈 Bo3 · 상위 6팀 플레이오프 진출 · 우승 확률(시뮬레이션)',
  },
  '플레이오프': { bracketKey: 'playoffs', bracketTitle: '플레이오프 대진' },
};

// LCK 플레이-인 대진표: 정규시즌 순위 기반 예상 팀을 1·2라운드 시드 슬롯에 채우고,
//   1·2라운드 결과(승패)가 나오면 파이널 라운드(1라운드 패자 vs 2라운드 승자)를 자동으로 채운다.
//   (플레이오프는 그대로 반환)
const buildLckBracket = (raw, stage, current) => {
  if (!raw) return raw;
  const legend = current.filter((t) => /레전드|Legend/.test(t.group || ''));
  const rise = current.filter((t) => /라이즈|Rise/.test(t.group || ''));
  const seedTeam = {
    '레전드 1위': legend[0], '레전드 2위': legend[1], '레전드 3위': legend[2], '레전드 4위': legend[3], '레전드 5위': legend[4],
    '라이즈 1위': rise[0], '라이즈 2위': rise[1], '라이즈 3위': rise[2],
  };
  const fill = (s) => {
    if (!s) return s;
    const c = { ...s };
    if (!c.short && seedTeam[c.seed]) c.short = seedTeam[c.seed].short;
    return c;
  };
  const rounds = raw.rounds.map((r) => ({ ...r, matches: r.matches.map((m) => ({ ...m, a: fill(m.a), b: fill(m.b) })) }));
  const outcome = (m) => {
    if (!m) return {};
    const aWin = m.a?.win || m.a?.msi, bWin = m.b?.win || m.b?.msi;
    if (aWin || bWin) return { winner: aWin ? m.a : m.b, loser: aWin ? m.b : m.a };
    if (m.a?.score != null && m.b?.score != null && m.a.score !== m.b.score) {
      const aBig = m.a.score > m.b.score;
      return { winner: aBig ? m.a : m.b, loser: aBig ? m.b : m.a };
    }
    return {};
  };
  // 플레이-인 파이널 자동 채움 — 1·2라운드 결과가 있을 때만
  if (stage === '플레이-인') {
    const fin = rounds[2]?.matches?.[0];
    if (fin) {
      const loser = outcome(rounds[0]?.matches?.[0]).loser;
      const winner = outcome(rounds[1]?.matches?.[0]).winner;
      if (fin.a && !fin.a.short && loser?.short) fin.a = { ...fin.a, short: loser.short };
      if (fin.b && !fin.b.short && winner?.short) fin.b = { ...fin.b, short: winner.short };
    }
  }
  // 플레이오프 후처리: UB R2 두 패자 → 시드 기반 LB R2 slot a(하위 시드) / LB R3 slot a(상위 시드) 자동 채움.
  //   한 매치만 완료됐어도 그 패자의 시드가 상대 매치 참가자들과 명확히 순위 결정되면 확정.
  //   자동 배치된 팀의 elim 플래그는 제거(다음 라운드 진출).
  if (stage === '플레이오프') {
    // 시드 번호 매핑: legend 1-4 → 1-4, 플레이-인 5=P1, 6=P2. 여기선 상대 비교용 순서만 필요하니
    // 팀별 시드 번호를 slot의 seed 라벨에서 역산. UB R1/UB R2 slot a는 항상 레전드 시드.
    // 각 매치별 slot을 훑어서 팀별 시드 번호 유추. 플레이-인 통과 팀은 5·6로 폴백.
    const seedNumByShort = {};
    for (const r of rounds) for (const m of r.matches) for (const s of [m.a, m.b]) {
      if (!s?.short) continue;
      const mLeg = /^레전드\s(\d+)위$/.exec(s.seed || '');
      if (mLeg) seedNumByShort[s.short] = parseInt(mLeg[1], 10);
    }
    // 플레이-인 진출 2팀에 5·6 부여 (UB R1의 b슬롯 = 플레이-인 진출)
    const pins = [];
    for (const m of rounds[0]?.matches || []) {
      const t = m.b?.short; if (t && !(t in seedNumByShort)) pins.push(t);
    }
    pins.forEach((t, i) => { seedNumByShort[t] = 5 + i; });
    const ub2m1 = rounds[1]?.matches?.[0], ub2m2 = rounds[1]?.matches?.[1];
    const l1 = outcome(ub2m1).loser?.short, l2 = outcome(ub2m2).loser?.short;
    const lbR2 = rounds[1]?.matches?.[2]; // LB R2
    const lbR3 = rounds[2]?.matches?.[1]; // LB R3 (r2m0=UB R3, r2m1=LB R3, r3m0=Lower Finals)
    let lowerShort = null, higherShort = null;
    if (l1 && l2) {
      const s1 = seedNumByShort[l1] ?? 99, s2 = seedNumByShort[l2] ?? 99;
      lowerShort = s1 > s2 ? l1 : l2;
      higherShort = s1 > s2 ? l2 : l1;
    } else if (l1 || l2) {
      // 한쪽만 완료 — 상대 매치 참가자들의 시드와 비교해 하위/상위 확정 가능하면 배치
      const done = l1 || l2;
      const other = l1 ? ub2m2 : ub2m1;
      const others = [other?.a?.short, other?.b?.short].filter(Boolean).map((s) => seedNumByShort[s] ?? 99);
      const doneSeed = seedNumByShort[done] ?? 99;
      if (others.length > 0 && doneSeed > Math.max(...others)) lowerShort = done;
      else if (others.length > 0 && doneSeed < Math.min(...others)) higherShort = done;
    }
    // UB R2 매치의 elim만 제거 (bracketFromColumns 오탐).
    //   실제 LB 스테이지 패배 elim은 유지해야 함 (예: KT가 LB R2에서 지면 진짜 탈락).
    const clearUB2Elim = (short) => {
      if (!short) return;
      for (const m of [ub2m1, ub2m2]) {
        if (!m) continue;
        for (const s of [m.a, m.b]) if (s?.short === short) delete s.elim;
      }
    };
    if (lbR2?.a && !lbR2.a.short && lowerShort) { lbR2.a = { ...lbR2.a, short: lowerShort }; }
    if (lbR3?.a && !lbR3.a.short && higherShort) { lbR3.a = { ...lbR3.a, short: higherShort }; }
    // UB R2 패자는 LB로 진출하므로 UB R2 매치의 elim만 제거. LB 매치의 elim은 유지.
    if (l1) clearUB2Elim(l1);
    if (l2) clearUB2Elim(l2);
  }
  return { ...raw, rounds };
};

// 시뮬레이션 결과(예측) 렌더
const SimulationView = ({ comp, sub, stage, finished: finishedProp, onTeamClick }) => {
  const subFinished = finishedProp ?? (comp.status === 'finished');
  const lcpSplit3 = comp.key === 'lcp' && sub === 'Split 3';
  const lcpCfg = lcpSplit3 ? LCP_STAGE_CFG[stage] : null;
  const isLecSummer = LIVE_SPLIT_SUBS.has(`${comp.key}|${sub}`);
  const lecCfg = isLecSummer ? LEC_STAGE_CFG[stage] : null;
  const cfg = lcpSplit3 ? lcpCfg : isLecSummer ? lecCfg : (stage ? STAGE_CFG[stage] : null);
  // 현재 순위 — 해당 세부대회 공식 순위표가 있으면 우선, 없으면 GPR 전적으로 산출
  const leagueStd = officialStandings.standings[comp.key];
  // 서브탭이 있는 대회는 leagueStd[sub], 서브탭 없는 대회(예: DEMACIA)는 leagueStd 자체를 official로 사용
  // MSI는 서브탭 대신 스테이지 탭(플레이-인/브래킷)을 쓰므로 stage로 해당 스테이지 객체를 선택.
  const official = leagueStd
    ? (sub ? leagueStd[sub] : (comp.key === 'msi' && stage ? leagueStd[stage] : leagueStd))
    : null;
  const setDiff = (gw, gl) => (gw != null && gl != null ? gw - gl : null);
  const current = official?.rows?.length
    ? official.rows.map((r) => {
        const g = r.w + r.l;
        return { short: r.team, w: r.w, l: r.l, group: r.group, rank: r.rank, games: g, winRate: g ? r.w / g : 0, gd: setDiff(r.gw, r.gl) };
      })
    : (comp.teams || [])
        .map((t) => {
          const { w, l, gw, gl } = recordByShort[t.short] || { w: 0, l: 0 };
          const g = w + l;
          return { ...t, w, l, games: g, winRate: g ? w / g : 0, gd: setDiff(gw, gl) };
        })
        // LCP Split 3(미개막)는 전적 대신 시뮬 예측(플레이오프 확률) 순으로 정렬
        .sort((a, b) => {
          if (lcpSplit3) {
            const pa = comp.split3?.find((s) => s.team === a.short) || {};
            const pb = comp.split3?.find((s) => s.team === b.short) || {};
            return (pb.advance ?? -1) - (pa.advance ?? -1) || (pb.champ ?? 0) - (pa.champ ?? 0) || b.rating - a.rating;
          }
          return b.winRate - a.winRate || b.w - a.w || (b.gd ?? -99) - (a.gd ?? -99) || b.rating - a.rating;
        });
  const hasDiff = current.some((t) => t.gd != null);
  // Road to MSI(MSI 선발전): 정규 2R 기준 진출 6팀 명단만 표기, 시즌 예측 확률 컬럼은 생략
  const roadToMsi = comp.key === 'lck' && sub === 'Road to MSI';
  const lplSplit3 = comp.key === 'lpl' && sub === 'Split 3';
  const lplCfg = lplSplit3 && stage ? LPL_STAGE_CFG[stage] : null;
  const lplQualifier = comp.key === 'lpl' && sub === '대표 선발전';
  // 자체 대진표(토너먼트 포맷)가 있는 세부대회는 시즌 예측 확률 컬럼을 표기하지 않음 (LPL/LCP Split 3는 전용 확률을 표기하므로 예외)
  const noPredict = roadToMsi || (comp.key === 'lck' && sub === 'LCK CUP') || (comp.key === 'lck' && sub === 'LCK' && subFinished) || (!!official?.bracket && !lplSplit3);
  // 팀 약칭 → 시뮬 예측 확률 (현재 순위표에 합쳐 표기) — LPL·LCP Split 3는 전용 시뮬 결과(comp.split3) 사용
  const probByShort = (lplSplit3 || lcpSplit3)
    ? Object.fromEntries((comp.split3 || []).map((s) => [s.team, s]))
    : Object.fromEntries((comp.standings || []).map((s) => [s.team, s]));
  // 브래킷 스테이지 여부 + 대진표에서 탈락(elim) 확정된 팀 집합 (참가팀 목록 회색 처리용)
  const isBracketStage = sub === '브래킷 스테이지';
  const eliminatedSet = useMemo(() => {
    const set = new Set();
    const secs = official?.bracket?.sections;
    const collect = (rounds) => {
      for (const r of rounds || [])
        for (const m of r.matches || [])
          for (const slot of [m.a, m.b])
            if (slot?.elim && slot?.short) set.add(slot.short);
    };
    if (secs) secs.forEach((sec) => collect(sec.rounds));
    else collect(official?.bracket?.rounds);
    return set;
  }, [official]);
  // 그룹이 있으면 그룹별로 분리하고 각 그룹 내 1위부터 재번호
  const grouped = !!official && current.some((t) => t.group);
  const withProb = (t, rank) => ({ ...t, rank, prob: probByShort[t.short] });
  // 그룹명 → 표시 라벨·배지. 알려진 LCK 그룹은 고정색, 그 외(LPL 그룹 스테이지 등)는 기본 팔레트 순환.
  const GROUP_META = {
    Legend: { label: '레전드 그룹', badge: { color: '#E8C77E', bg: 'rgba(200,150,62,0.2)' } },
    '레전드 그룹': { label: '레전드 그룹', badge: { color: '#E8C77E', bg: 'rgba(200,150,62,0.2)' } },
    Rise: { label: '라이즈 그룹', badge: { color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)' } },
    '라이즈 그룹': { label: '라이즈 그룹', badge: { color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)' } },
  };
  // 그룹 표시 순서 — 레전드 그룹을 먼저 (라이즈보다 위)
  const GROUP_ORDER = ['Legend', '레전드 그룹', 'Rise', '라이즈 그룹'];
  const FALLBACK_BADGES = [
    { color: '#E8C77E', bg: 'rgba(200,150,62,0.2)' },
    { color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)' },
    { color: '#7EC8E8', bg: 'rgba(62,150,200,0.2)' },
  ];
  // LCK 플레이-인/플레이오프: MSI/LCP처럼 API 대진표(연결선)로 표기하고,
  //   참가 팀은 정규시즌 순위표로 대진표 위에 표기한다.
  let groups;
  // LCK CUP(별도 토너먼트: 그룹+플레이-인+플레이오프) — 정규 LCK 전용 로직과 분리
  const isLckCup = comp.key === 'lck' && sub === 'LCK CUP';
  const lckCupBracket = isLckCup && (stage === '플레이-인' || stage === '플레이오프');
  // 대진 기반 최종순위(LCK CUP·LEC/LCS/CBLOL 서머·LPL/LCP Split 3 등) — official.finalStandings 사용.
  const finalDataStage = stage === '최종 순위' && official?.finalStandings?.length > 0;
  const lckCupFinalStage = finalDataStage; // 하위 호환
  // 라이브 스플릿(LEC/LCS/CBLOL) 플레이오프 — 정규시즌 순위표를 참가 팀으로(미진출 팀 제외) 표기
  const liveBracketStage = isLecSummer && stage === '플레이오프';
  const liveBracketTeams = liveBracketStage ? (() => {
    const s = new Set();
    for (const r of official?.playoffs?.rounds || []) for (const m of r.matches || []) for (const slot of [m.a, m.b]) if (slot?.short) s.add(slot.short);
    return s;
  })() : null;
  // LCK 최종 순위: 전체 팀을 우승 → Worlds → PO 진출 순으로 정렬한 단일 표
  const lckFinalStage = comp.key === 'lck' && !isLckCup && grouped && stage === '최종 순위';
  const lckBracketStage = comp.key === 'lck' && !isLckCup && grouped && (stage === '플레이-인' || stage === '플레이오프');
  const lckBracket = lckBracketStage ? buildLckBracket(official?.[stage === '플레이-인' ? 'playin' : 'playoffs'], stage, current) : null;
  if (lckFinalStage) {
    // 실제 대진 결과가 확정되면 그 순위를 표기 (미확정이면 groups=[] → 안내만 표시).
    //   PO 6팀(더블 엘리미네이션): 1위=결승 승자, 2위=결승 패자, 3위=Lower Finals 패자,
    //     4위=LB R3 패자, 5위=LB R2 패자, 6위=LB R1 패자
    //   7·8위 = 플레이-인 탈락 2팀(2R 패자·파이널 패자)
    //   9·10위 = 정규시즌 라이즈 4·5위 (플레이-인 미진출)
    const winnerLoser = (m) => {
      if (!m) return {};
      const aWin = m.a?.win || m.a?.msi, bWin = m.b?.win || m.b?.msi;
      if (aWin) return { w: m.a.short, l: m.b?.short };
      if (bWin) return { w: m.b.short, l: m.a?.short };
      if (m.a?.score != null && m.b?.score != null && m.a.score !== m.b.score) {
        const aBig = m.a.score > m.b.score;
        return { w: aBig ? m.a.short : m.b.short, l: aBig ? m.b.short : m.a.short };
      }
      return {};
    };
    const playin = official?.playin, playoffs = official?.playoffs;
    const gf = winnerLoser(playoffs?.rounds?.[4]?.matches?.[0]);        // Grand Finals
    const lf = winnerLoser(playoffs?.rounds?.[3]?.matches?.[0]);        // Lower Finals
    const lbR3 = winnerLoser(playoffs?.rounds?.[2]?.matches?.[1]);      // col2 m1 = LB R3
    const lbR2 = winnerLoser(playoffs?.rounds?.[1]?.matches?.[2]);      // col1 m2 = LB R2
    const lbR1 = winnerLoser(playoffs?.rounds?.[0]?.matches?.[2]);      // col0 m2 = LB R1
    const piFinal = winnerLoser(playin?.rounds?.[2]?.matches?.[0]);
    const piR2 = winnerLoser(playin?.rounds?.[1]?.matches?.[0]);
    const rise = current.filter((t) => /라이즈|Rise/.test(t.group || '')).sort((a, b) => a.rank - b.rank);
    // 각 순위별 확정 팀 (미확정이면 undefined) — 확정된 것만 순위 순으로 표기
    const rankSlots = [
      { rank: 1, short: gf.w },
      { rank: 2, short: gf.l },
      { rank: 3, short: lf.l },
      { rank: 4, short: lbR3.l },
      { rank: 5, short: lbR2.l },
      { rank: 6, short: lbR1.l },
      { rank: 7, short: piFinal.l },
      { rank: 8, short: piR2.l },
      { rank: 9, short: rise[3]?.short },
      { rank: 10, short: rise[4]?.short },
    ];
    const teamOf = (short) => current.find((t) => t.short === short);
    const rows = rankSlots
      .filter((s) => s.short && teamOf(s.short))
      .map((s) => ({ ...teamOf(s.short), rank: s.rank }));  // 그룹 심볼 사용 안 함
    groups = rows.length ? [{ name: null, rows }] : [];
  } else if (lckBracketStage) {
    // 그룹 구분 없이 해당 단계 참가 팀만 한 표에 표기.
    //   등수 칸에는 그룹 심볼 + 그룹 내 시드(레전드 5위 / 라이즈 1~3위 등)를 표기.
    const legend = current.filter((t) => /레전드|Legend/.test(t.group || ''));
    const rise = current.filter((t) => /라이즈|Rise/.test(t.group || ''));
    const seeds = stage === '플레이-인'
      ? [{ t: legend[4], g: 'Legend', r: 5 }, { t: rise[0], g: 'Rise', r: 1 }, { t: rise[1], g: 'Rise', r: 2 }, { t: rise[2], g: 'Rise', r: 3 }]
      : [{ t: legend[0], g: 'Legend', r: 1 }, { t: legend[1], g: 'Legend', r: 2 }, { t: legend[2], g: 'Legend', r: 3 }, { t: legend[3], g: 'Legend', r: 4 }];
    // 플레이오프: 플레이-인 1라운드 승자(=5시드)와 파이널 라운드 승자(=6시드) 추가.
    //   플레이-인 대진에서 승자가 확정되면 그 팀의 정규시즌 순위 데이터를 가져와 표시.
    if (stage === '플레이오프') {
      const winnerOf = (m) => {
        if (!m) return null;
        if (m.a?.win || m.a?.msi) return m.a.short;
        if (m.b?.win || m.b?.msi) return m.b.short;
        if (m.a?.score != null && m.b?.score != null && m.a.score !== m.b.score) return m.a.score > m.b.score ? m.a.short : m.b.short;
        return null;
      };
      const playin = official?.playin;
      const r1Winner = winnerOf(playin?.rounds?.[0]?.matches?.[0]);       // 플레이-인 1라운드 승자 = PO 5시드
      const finalWinner = winnerOf(playin?.rounds?.[2]?.matches?.[0]);    // 파이널 라운드 승자 = PO 6시드
      const teamOf = (short) => short ? current.find((t) => t.short === short) : null;
      // 확정 시 그 팀의 정규시즌 그룹 심볼과 그룹 내 순위(예: 레전드 5위, 라이즈 1위)로 표기
      const gOf = (t) => /레전드|Legend/.test(t?.group || '') ? 'Legend' : /라이즈|Rise/.test(t?.group || '') ? 'Rise' : null;
      const r1Team = teamOf(r1Winner), finalTeam = teamOf(finalWinner);
      seeds.push({ t: r1Team, g: gOf(r1Team), r: r1Team?.rank ?? 5, pendingLabel: '플레이-인 1라운드 승자' });
      seeds.push({ t: finalTeam, g: gOf(finalTeam), r: finalTeam?.rank ?? 6, pendingLabel: '파이널 라운드 승자' });
    }
    groups = [{ name: null, rows: seeds.map((s) => s.t
      ? { ...withProb(s.t, s.r), seedGroup: s.g }
      : { rank: s.r, pendingLabel: s.pendingLabel, seedGroup: s.g }) }];
  } else {
    // 라이브 스플릿 플레이오프 참가 팀 = 플레이오프 대진에 등장하는 팀만(미진출 제외)
    const partCurrent = liveBracketStage ? current.filter((t) => liveBracketTeams.has(t.short)) : current;
    groups = grouped
      ? [...new Set(partCurrent.map((t) => t.group))]
          .sort((a, b) => {
            const ia = GROUP_ORDER.indexOf(a), ib = GROUP_ORDER.indexOf(b);
            return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
          })
          .map((name, gi) => ({
          name: GROUP_META[name]?.label ?? name,
          badge: GROUP_META[name]?.badge ?? FALLBACK_BADGES[gi % FALLBACK_BADGES.length],
          rows: partCurrent.filter((t) => t.group === name).map((t, i) => (noPredict ? { ...t, rank: i + 1 } : withProb(t, i + 1))),
        }))
      : [{ name: null, rows: partCurrent.map((t, i) => (noPredict ? { ...t, rank: t.rank ?? i + 1 } : withProb(t, t.rank ?? i + 1))) }];
  }

  // LPL Split 3 단계별 표시: 럼블=조 순위만, 기사의 길/녹아웃=해당 대진표만
  // MSI는 별개 토너먼트라 지역 리그 전적(현재순위) 표는 숨긴다 (참가팀·대진표만 표기)
  // LCP Split 3 종료 → 스위스 순위표의 진출/우승 확률 컬럼 제거
  const lcpFinished = lcpSplit3 && subFinished;
  const lplFinished = lplSplit3 && subFinished; // LPL Split 3 종료 → 럼블 스테이지 순위표의 진출/우승 확률 컬럼 제거
  const hideStandings = (lplSplit3 && stage && stage !== '럼블 스테이지') || (lcpSplit3 && !lcpCfg?.pred) || comp.key === 'msi' || comp.key === 'ewc' || lplQualifier
    || (isLckCup && stage !== '그룹 스테이지') // CUP: 그룹 스테이지에서만 조 순위표, 나머지는 대진/최종순위
    || (isLecSummer && !lecCfg?.pred && stage !== '플레이오프') // LEC/LCS/CBLOL: 정규시즌·플레이오프(참가팀)에서 순위표 표기
    || (comp.key === 'lck' && sub === 'KeSPA CUP') // KeSPA는 전용 예선 순위표·대진표만 표기
    || finalDataStage; // 최종 순위 단계는 대진 기반 최종순위만 표기
  // LCK(종료) — 진출 확률 제거 + 스테이지별 탈락 팀 회색 처리
  const lckStages = comp.key === 'lck' && !isLckCup;
  const lckFinished = lckStages && subFinished;
  const collectElim = (rounds) => { const s = new Set(); for (const r of rounds || []) for (const m of r.matches || []) for (const slot of [m.a, m.b]) if (slot?.elim && slot?.short) s.add(slot.short); return s; };
  const stageElimSet = (() => {
    if (lckStages) {
      if (stage === '플레이-인') return collectElim(official?.playin?.rounds);
      if (stage === '플레이오프') return collectElim(official?.playoffs?.rounds);
      if (stage === '정규시즌') {
        const inBr = new Set();
        for (const rounds of [official?.playin?.rounds, official?.playoffs?.rounds]) for (const r of rounds || []) for (const m of r.matches || []) for (const slot of [m.a, m.b]) if (slot?.short) inBr.add(slot.short);
        return new Set(current.filter((t) => !inBr.has(t.short)).map((t) => t.short));
      }
    }
    if (liveBracketStage) return collectElim(official?.playoffs?.rounds); // 플레이오프 참가팀 중 탈락 팀만 회색
    return null;
  })();
  // 참가 팀 카드(MSI 전용). LCK 플레이-인/플레이오프는 정규시즌 순위표를 참가 팀으로 표기.
  const qualifiers = official?.qualifiers?.length ? official.qualifiers : null;
  // LPL Split 3는 이제 API 자동 대진(knights/playoffs)을 쓰므로 섹션형 bracket을 사용하지 않는다.
  const bracketSections = lplSplit3 ? undefined : official?.bracket?.sections;

  return (
    <div className="flex flex-col gap-8">
      {/* 메타 */}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        {comp.key === 'lck' && sub === 'KeSPA CUP' && official?.format && (
          <span className="text-white/50">형식: <strong className="text-white/80">{official.format}</strong></span>
        )}
        {(lplSplit3 || isLckCup || comp.stage || comp.format) && !lcpSplit3 && sub !== 'KeSPA CUP' && (
          <span className="text-white/50">형식: <strong className="text-white/80">{lplSplit3
            ? '그룹별 더블 라운드로빈 (Bo3) → 기사의 길 (Bo5) → 플레이오프 (Bo5)'
            : isLckCup
            ? (official?.format || '10팀 · 2개조 그룹 스테이지 → 플레이-인 → 플레이오프')
            : [comp.stage, comp.format].filter(Boolean).join(' · ')}</strong></span>
        )}
        {!isLckCup && sub !== 'KeSPA CUP' && comp.iterations > 0 && <span className="text-white/50">반복: <strong className="text-white/80">{comp.iterations.toLocaleString()}회</strong></span>}
        {comp.generatedAt && <span className="text-white/50">생성: <strong className="text-white/80">{fmtUpdated(comp.generatedAt)}</strong></span>}
      </div>

      {/* 현재 순위 / 단계별 예측 */}
      {current.length > 0 && !hideStandings && (
        <section className="flex flex-col gap-5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{lckBracketStage || liveBracketStage ? '참가 팀' : (cfg?.heading || (roadToMsi ? '진출 팀' : '현재 순위'))}</h3>
            <span className="text-xs text-white/40">{lckBracketStage || liveBracketStage ? '정규시즌 순위표 (플레이오프 진출 시드)' : (cfg?.desc || official?.stage)}</span>
          </div>
          {lckFinalStage && groups.length === 0 && (
            <p className="text-sm text-white/50 py-6 px-4 rounded-xl bg-white/5 border border-white/10">
              최종 순위는 플레이오프 결승 종료 후 확정됩니다.
            </p>
          )}
          <div className={(isPeerGroupNames(groups.map((g) => g.name)) || isLckCup) && groups.length > 1 ? parallelGrid(groups.length) : 'contents'}>
          {groups.map((grp) => (
            <div key={grp.name || 'all'}>
              {grp.name && (
                <span className="inline-block text-xs font-black px-2 py-0.5 rounded mb-2"
                  style={{ color: grp.badge.color, backgroundColor: grp.badge.bg }}>
                  {grp.name}
                </span>
              )}
              <StandingsTable rows={grp.rows} color={comp.color} hasDiff={hasDiff} cols={lckFinalStage || finalDataStage ? { minimal: true } : lckFinished ? { diff: true } : lckBracketStage ? (stage === '플레이-인' ? { diff: true, advance: true, worlds: true, champ: true } : { diff: true, worlds: true, champ: true }) : (liveBracketStage && !subFinished) ? { diff: true, champ: true } : (lcpFinished || lplFinished || subFinished) ? { diff: true } : cfg?.cols} onTeamClick={onTeamClick} teamOverride={isLckCup ? LCKCUP_TEAM_OVERRIDE : undefined} elimSet={stageElimSet} />
            </div>
          ))}
          </div>
        </section>
      )}

      {/* 참가 팀 — 항상 대진표 위에 배치. DEMACIA는 별도 렌더링(스테이지별 필터).
          Worlds도 스테이지별 필터 적용. */}
      {qualifiers?.length > 0 && comp.key !== 'demacia' && (() => {
        const isWorlds = comp.key === 'worlds' && qualifiers.some((q) => q.stage);
        let groups;
        if (!isWorlds) {
          groups = [{ title: null, items: qualifiers }];
        } else if (stage === '플레이-인') {
          groups = [{ title: null, items: qualifiers.filter((q) => q.stage === 'playin') }];
        } else if (stage === '스위스 스테이지') {
          // POOL 배정 (2026 Worlds 규정): POOL 1 = LCK/LPL/LCS/LEC #1, POOL 2 = LCP/CBLOL #1 + LCK/LPL #2,
          //   POOL 3 = LCS/LEC #2 + LCK/LPL #3, POOL 4 = LCP #2 + LCK/LPL #4 + PI 생존.
          const POOLS = {
            'LCK #1': 1, 'LPL #1': 1, 'LCS #1': 1, 'LEC #1': 1,
            'LCP #1': 2, 'CBLOL #1': 2, 'LCK #2': 2, 'LPL #2': 2,
            'LCS #2': 3, 'LEC #2': 3, 'LCK #3': 3, 'LPL #3': 3,
            'LCP #2': 4, 'LCK #4': 4, 'LPL #4': 4, // '플레이-인 통과' = 4
          };
          const playin = official?.playin;
          const gf = playin?.rounds?.[playin.rounds.length - 1]?.matches?.[0];
          const winShort = gf?.a?.win || gf?.a?.msi ? gf?.a?.short : (gf?.b?.win || gf?.b?.msi ? gf?.b?.short : null);
          const items = [
            ...qualifiers.filter((q) => q.stage === 'swiss'),
            winShort ? { seed: '플레이-인 통과', short: winShort } : { seed: '플레이-인 통과', label: 'TBD' },
          ];
          // POOL 순으로 정렬 (POOL 1 위, POOL 4 아래). 같은 POOL 안에서는 기존 순서 유지.
          items.sort((a, b) => {
            const pa = POOLS[a.seed] ?? (a.seed === '플레이-인 통과' ? 4 : 99);
            const pb = POOLS[b.seed] ?? (b.seed === '플레이-인 통과' ? 4 : 99);
            return pa - pb;
          });
          groups = [{ title: null, items }];
        } else if (stage === '녹아웃 스테이지') {
          // 각 팀의 승패 카운트 → 3승 진출자를 3-0/3-1/3-2로 분류 (각각 최대 2/3/3팀).
          const swissB = official?.swiss;
          const wins = {}, losses = {};
          swissB?.rounds?.forEach((r) => r.matches.forEach((m) => {
            if (!m.a?.short || !m.b?.short) return;
            if (m.a.score != null && m.b.score != null && m.a.score !== m.b.score) {
              const aWin = m.a.score > m.b.score;
              const w = aWin ? m.a.short : m.b.short;
              const l = aWin ? m.b.short : m.a.short;
              wins[w] = (wins[w] || 0) + 1;
              losses[l] = (losses[l] || 0) + 1;
            }
          }));
          const advancers = Object.keys(wins).filter((t) => wins[t] >= 3);
          const byRec = { '3-0': [], '3-1': [], '3-2': [] };
          for (const t of advancers) { const l = losses[t] || 0; const k = `3-${l}`; if (byRec[k]) byRec[k].push(t); }
          const slots = [
            ...['3-0','3-0'].map((rec, i) => ({ rec, short: byRec['3-0'][i] || null })),
            ...['3-1','3-1','3-1'].map((rec, i) => ({ rec, short: byRec['3-1'][i] || null })),
            ...['3-2','3-2','3-2'].map((rec, i) => ({ rec, short: byRec['3-2'][i] || null })),
          ];
          const items = slots.map((s) => s.short ? { seed: s.rec, short: s.short } : { seed: s.rec, label: 'TBD' });
          groups = [{ title: null, items }];
        } else {
          groups = [{ title: null, items: qualifiers }];
        }
        const renderCard = (q, i) => {
          const p0 = q.short ? probByShort[q.short] : null;
          // Worlds: 단계별 '진출' = 플레이-인→스위스 / 스위스→녹아웃 / 녹아웃→4강
          const p = p0 && isWorlds
            ? { ...p0, advance: stage === '플레이-인' ? p0.playin : stage === '스위스 스테이지' ? p0.knockout : null } // 녹아웃 탭은 우승 확률만
            : p0;
          const probRow = (label, v, color, strong) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-[10px] text-white/40 w-8 shrink-0">{label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${Math.min(v, 100)}%`, backgroundColor: color }} />
              </div>
              <span className="font-mono tabular-nums text-[11px] w-12 text-right shrink-0" style={{ color, fontWeight: strong ? 800 : 600 }}>{v}%</span>
            </div>
          );
          const eliminated = q.short && eliminatedSet.has(q.short);
          // 종료된 대회는 확률(진출·우승) 표기를 숨긴다.
          const finished = comp.status === 'finished';
          const showAdvance = !finished && !isBracketStage && p?.advance != null;
          return (
            <div key={i} className={`flex flex-col gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-sm${q.short ? ' cursor-pointer hover:bg-white/10 transition-colors' : ''}`} onClick={q.short ? () => onTeamClick?.(q.short) : undefined}>
              {q.short ? (
                <>
                  <div className="flex items-center gap-2 min-w-0">
                    <div style={eliminated ? { filter: 'grayscale(1)', opacity: 0.4 } : undefined} className="shrink-0">
                      <TeamLogo src={logoByShort[q.short]} size={20} />
                    </div>
                    <span className={`font-bold truncate ${eliminated ? 'text-white/35' : 'text-white/90'}`}>{nameByShort[q.short] || q.short}</span>
                    {q.seed && <span className="text-[10px] text-white/40 shrink-0 ml-auto">{q.seed}</span>}
                  </div>
                  {(showAdvance || (!finished && p?.champ != null)) && (
                    <div className="flex flex-col gap-1">
                      {showAdvance && probRow('진출', p.advance, comp.color)}
                      {!finished && p?.champ != null && probRow('우승', p.champ, '#E8C77E', true)}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`truncate ${isWorlds ? 'text-white/35 font-bold' : 'text-white/55'}`}>{isWorlds ? 'TBD' : q.label}</span>
                  {isWorlds && q.seed && <span className="text-[10px] text-white/40 shrink-0 ml-auto">{q.seed}</span>}
                </div>
              )}
            </div>
          );
        };
        return (
          <section className="flex flex-col gap-3">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">참가 팀</h3>
            {groups.map((g, gi) => (
              <div key={gi} className="flex flex-col gap-2">
                {g.title && <h4 className="text-xs font-bold text-white/60">{g.title}</h4>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {g.items.map((q, i) => renderCard(q, i))}
                </div>
              </div>
            ))}
          </section>
        );
      })()}

      {/* LCP Split 3 단계별 대진표 (스위스/플레이-인/플레이오프) */}
      {lcpSplit3 && lcpCfg?.bracketKey && official?.[lcpCfg.bracketKey]?.rounds?.length > 0 && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{lcpCfg.bracketTitle}</h3>
            <span className="text-xs text-white/40">경기 결과가 나오면 자동 갱신됩니다.</span>
          </div>
          {lcpCfg.bracketKey === 'swiss' ? (
            <SwissBracket swiss={official.swiss} bo={{ base: 3, clinch: 5, clinchAt: 2 }} onTeamClick={onTeamClick} />
          ) : (
            <MsiBracket
              rounds={official[lcpCfg.bracketKey].rounds}
              totalRows={official[lcpCfg.bracketKey].totalRows}
              connectors={official[lcpCfg.bracketKey].connectors}
              onTeamClick={onTeamClick}
            />
          )}
          <BracketLegend />
        </section>
      )}

      {/* Worlds 단계별 대진표 (플레이-인 / 스위스 / 녹아웃) — lolesports API 자동 갱신 */}
      {(() => {
        if (comp.key !== 'worlds') return null;
        const bracketKey = stage === '플레이-인' ? 'playin' : stage === '스위스 스테이지' ? 'swiss' : stage === '녹아웃 스테이지' ? 'knockout' : null;
        if (!bracketKey) return null;
        const br = official?.[bracketKey];
        if (!br?.rounds?.length) {
          return (
            <section className="rounded-xl bg-white/5 border border-white/10 p-4 text-center text-sm text-white/50">
              대진 정보가 아직 확정되지 않았습니다. 대회 진행 시 자동 갱신됩니다.
            </section>
          );
        }
        const titles = { playin: '플레이-인 대진', swiss: '스위스 스테이지 (16팀 · 3승 진출 · 3패 탈락)', knockout: '녹아웃 스테이지 (8팀 싱글 엘리미네이션 Bo5)' };
        return (
          <section>
            <div className="flex items-baseline gap-2 flex-wrap mb-4">
              <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{titles[bracketKey]}</h3>
              <span className="text-xs text-white/40">경기 결과가 나오면 자동 갱신됩니다.</span>
            </div>
            {bracketKey === 'swiss' ? (
              <SwissBracket swiss={br} bo={{ base: 1, clinch: 3, clinchAt: 2 }} onTeamClick={onTeamClick} />
            ) : (
              <MsiBracket rounds={br.rounds} totalRows={br.totalRows} connectors={br.connectors} onTeamClick={onTeamClick} />
            )}
            <BracketLegend goldLabel={bracketKey === 'knockout' ? '우승' : '진출'} />
          </section>
        );
      })()}

      {/* LEC 서머 플레이오프 대진표 (6팀 더블 엘리) — API 자동 갱신 */}
      {isLecSummer && lecCfg?.bracketKey && official?.[lecCfg.bracketKey]?.rounds?.length > 0 && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{lecCfg.bracketTitle}</h3>
            <span className="text-xs text-white/40">경기 결과가 나오면 자동 갱신됩니다.</span>
          </div>
          <MsiBracket rounds={official[lecCfg.bracketKey].rounds} totalRows={official[lecCfg.bracketKey].totalRows} connectors={official[lecCfg.bracketKey].connectors} onTeamClick={onTeamClick} />
          <BracketLegend />
        </section>
      )}

      {/* LPL Split 3 단계별 대진표 (기사의 길 / 플레이오프) — API 자동 갱신 */}
      {lplSplit3 && lplCfg?.bracketKey && official?.[lplCfg.bracketKey]?.rounds?.length > 0 && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{lplCfg.bracketTitle}</h3>
            <span className="text-xs text-white/40">경기 결과가 나오면 자동 갱신됩니다.</span>
          </div>
          <MsiBracket rounds={official[lplCfg.bracketKey].rounds} totalRows={official[lplCfg.bracketKey].totalRows} connectors={official[lplCfg.bracketKey].connectors} onTeamClick={onTeamClick} />
          <BracketLegend />
        </section>
      )}

      {/* DEMACIA 참가 팀 — 대진표 위에 배치. 녹아웃 스테이지에서는 진출 8팀만 표시. */}
      {(() => {
        if (comp.key !== 'demacia' || !qualifiers?.length) return null;
        const gm = official?.group?.matches || [];
        const teamMap = Object.fromEntries((official?.teams || []).map((t) => [t.slot, t]));
        const shortOf = (v) => (v && teamMap[v]?.short) || (v && !teamMap[v] ? v : null);
        const winnerShortOf = (m) => {
          if (!m?.winner) return null;
          const a = shortOf(m.a), b = shortOf(m.b);
          return m.winner === m.a || m.winner === a ? a : b;
        };
        // 녹아웃 진출 8팀: M7-M9 승자(2-0, 3팀) + M13-M15 승자(2-1, 3팀) + M19-M20 승자(2-2, 2팀).
        //   각 슬롯은 매치 확정 시 자동 채움, 미정은 TBD.
        const advSlots = [
          ...['M7','M8','M9'].map((id) => ({ rec: '2-0', short: winnerShortOf(gm.find((x) => x.id === id)) })),
          ...['M13','M14','M15'].map((id) => ({ rec: '2-1', short: winnerShortOf(gm.find((x) => x.id === id)) })),
          ...['M19','M20'].map((id) => ({ rec: '2-2', short: winnerShortOf(gm.find((x) => x.id === id)) })),
        ];
        let list;
        if (stage === '녹아웃 스테이지') {
          list = advSlots.map((s) => s.short ? { seed: s.rec, short: s.short } : { seed: s.rec, label: 'TBD' });
        } else {
          list = qualifiers;
        }
        if (!list.length) return null;
        // 탈락 팀 회색 — 그룹 스테이지 목록: 그룹 탈락 팀만 / 녹아웃 목록: 녹아웃 탈락 팀만.
        const elimShorts = stage === '녹아웃 스테이지'
          ? computeKnockoutEliminated(official?.knockout?.matches || [], teamMap)
          : computeGroupEliminated(gm, teamMap);
        // 진출(녹아웃 진출) = DCGI 상징색, 우승 = 기존 골드. 녹아웃 스테이지에선 진출 생략, 종료 시 전부 숨김.
        const finished = comp.status === 'finished';
        //   상징색(#1826a1)은 어두운 배경에서 숫자가 안 보여 수치 텍스트만 같은 계열의 밝은 톤을 쓴다.
        const probRow = (label, v, color, strong, textColor = color) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-[10px] text-white/40 w-8 shrink-0">{label}</span>
            <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${Math.min(v, 100)}%`, backgroundColor: color }} />
            </div>
            <span className="font-mono tabular-nums text-[11px] w-12 text-right shrink-0" style={{ color: textColor, fontWeight: strong ? 800 : 600 }}>{v}%</span>
          </div>
        );
        return (
          <section className="flex flex-col gap-3">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">참가 팀</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {list.map((q, i) => {
                const p = q.short ? probByShort[q.short] : null;
                const showAdvance = !finished && stage !== '녹아웃 스테이지' && p?.advance != null;
                const showChamp = !finished && p?.champ != null;
                return (
                <div key={i} className={`flex flex-col gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-sm${q.short ? ' cursor-pointer hover:bg-white/10 transition-colors' : ''}`} onClick={q.short ? () => onTeamClick?.(q.short) : undefined}>
                  {q.short ? (
                    <>
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="shrink-0" style={elimShorts.has(q.short) ? { filter: 'grayscale(1)', opacity: 0.4 } : undefined}>
                          <TeamLogo src={logoByShort[q.short]} size={20} />
                        </div>
                        <span className={`font-bold truncate ${elimShorts.has(q.short) ? 'text-white/35' : 'text-white/90'}`}>{nameByShort[q.short] || q.short}</span>
                        {q.seed && <span className="text-[10px] text-white/40 shrink-0 ml-auto">{q.seed}</span>}
                      </div>
                      {(showAdvance || showChamp) && (
                        <div className="flex flex-col gap-1">
                          {showAdvance && probRow('진출', p.advance, '#8b98f5', false)}
                          {showChamp && probRow('우승', p.champ, '#E8C77E', true)}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <span className="text-white/35 font-bold truncate">{q.label || 'TBD'}</span>
                      {q.seed && <span className="text-[10px] text-white/40 shrink-0 ml-auto">{q.seed}</span>}
                    </>
                  )}
                </div>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* DEMACIA 그룹/녹아웃 스테이지 — 다른 대진표와 일관된 카드/색상 규칙 사용 */}
      {(() => {
        if (comp.key !== 'demacia') return null;
        const groupMatches = official?.group?.matches || [];
        const knockoutMatches = alignByPrev(official?.knockout?.matches || []);
        const teamMap = Object.fromEntries((official?.teams || []).map((t) => [t.slot, t]));
        const shortOf = (v) => (v && teamMap[v]?.short) || (v && !teamMap[v] ? v : null);
        const winnerShortOf = (m) => {
          if (!m?.winner) return null;
          const a = shortOf(m.a), b = shortOf(m.b);
          return m.winner === m.a || m.winner === a ? a : b;
        };
        const gfMatch = knockoutMatches.find((m) => m.id === 'GF');
        const championShort = winnerShortOf(gfMatch);
        const makeLegend = (goldLabel) => (
          <div className="mt-3 flex items-center gap-4 text-xs text-white/60 flex-wrap">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> {goldLabel}</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
          </div>
        );
        if (stage === '그룹 스테이지' && groupMatches.length > 0) {
          const elimSet = computeGroupEliminated(groupMatches, teamMap);
          // 녹아웃 진출자(msi) = M7-M9, M13-M15, M19-M20 승자 + M16-M18 라운드로빈 1위(2승)
          const msiSet = new Set();
          ['M7','M8','M9','M13','M14','M15','M19','M20'].forEach((id) => {
            const w = winnerShortOf(groupMatches.find((x) => x.id === id));
            if (w) msiSet.add(w);
          });
          const rrWins = {};
          for (const id of ['M16','M17','M18']) {
            const w = winnerShortOf(groupMatches.find((x) => x.id === id));
            if (w) rrWins[w] = (rrWins[w] || 0) + 1;
          }
          Object.entries(rrWins).forEach(([s, w]) => { if (w >= 2) msiSet.add(s); });
          return (
            <section>
              <div className="flex items-baseline gap-2 flex-wrap mb-4">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">온라인 그룹 스테이지</h3>
                <span className="text-xs text-white/40">스위스 시스템(0-2: 싱글 라운드 로빈) · 8팀 진출</span>
              </div>
              <DemaciaBracket
                columns={[
                  { groups: [{ day: '10/3', showMatchDate: true, format: 'Bo1', label: '0-0', matches: groupMatches.filter((m) => m.bracket === '0-0') }] },
                  { groups: [
                    { day: '10/4', showMatchDate: true, format: 'Bo3', label: '1-0', matches: groupMatches.filter((m) => m.bracket === '1-0') },
                    { day: '10/5', showMatchDate: true, format: 'Bo3', label: '0-1', matches: groupMatches.filter((m) => m.bracket === '0-1') },
                  ] },
                  { groups: [
                    { day: '10/6', showMatchDate: true, format: 'Bo3', label: '1-1', matches: groupMatches.filter((m) => m.bracket === '1-1') },
                    { day: '10/7', showMatchDate: true, format: 'Bo3', label: '0-2 RR', matches: groupMatches.filter((m) => m.bracket === '0-2 RR'), showRRStandings: true },
                  ] },
                  { groups: [{ day: '10/8', showMatchDate: true, format: 'Bo3', label: '1-2 & 0-2 1st', matches: groupMatches.filter((m) => m.bracket === '1-2 & 0-2 1st') }] },
                ]}
                teams={official.teams}
                msiSet={msiSet}
                msiMatchIds={['M7','M8','M9','M13','M14','M15','M16','M17','M18','M19','M20']}
                elimSet={elimSet}
                elimMatchIds={['M16','M17','M18','M19','M20']}
                onTeamClick={onTeamClick}
              />
              {makeLegend('진출')}
            </section>
          );
        }
        if (stage === '녹아웃 스테이지' && knockoutMatches.length > 0) {
          const elimSet = computeKnockoutEliminated(knockoutMatches, teamMap);
          // 결승 패자도 탈락 배경(참가팀 목록과 달리 대진표에서는 준우승 팀도 탈락 표기)
          if (gfMatch?.winner) { const ga = shortOf(gfMatch.a), gb = shortOf(gfMatch.b); const gl = championShort === ga ? gb : ga; if (gl) elimSet.add(gl); }
          const msiSet = new Set(); if (championShort) msiSet.add(championShort);
          // 싱글 엘리미네이션 라운드 정의 (라운드 순 → 매치 리스트). 각 라운드 매치는
          //   gridStart = 2^roundIdx + i * 2^(roundIdx+1) 규칙으로 상위 라운드가 중앙에 정렬.
          const rounds = [
            { label: '8강',   matches: knockoutMatches.filter((m) => m.round === '8강') },
            { label: '4강',   matches: knockoutMatches.filter((m) => m.round === '4강') },
            { label: '결승',  matches: knockoutMatches.filter((m) => m.round === '결승') },
          ];
          const firstCount = rounds[0].matches.length;
          const gridRows = firstCount * 2;
          const columns = rounds.map((r, ri) => ({
            gridRows,
            groups: [{
              format: 'Bo5',
              label: r.label,
              matches: r.matches.map((m, i) => ({ ...m, gridStart: Math.pow(2, ri) + i * Math.pow(2, ri + 1) })),
              showMatchDate: true,
            }],
          }));
          return (
            <section>
              <div className="flex items-baseline gap-2 flex-wrap mb-4">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">오프라인 녹아웃 스테이지</h3>
                <span className="text-xs text-white/40">싱글 엘리미네이션 · Bo5</span>
              </div>
              <DemaciaBracket
                columns={columns}
                teams={official.teams}
                msiSet={msiSet}
                elimSet={elimSet}
                connectors={[
                  ['M21', 'M25', 'a'], ['M22', 'M25', 'b'],
                  ['M23', 'M26', 'a'], ['M24', 'M26', 'b'],
                  ['M25', 'GF', 'a'], ['M26', 'GF', 'b'],
                ]}
                onTeamClick={onTeamClick}
              />
              {makeLegend('우승')}
            </section>
          );
        }
        return null;
      })()}

      {/* Asian Games — 국가 대항전. A조/B조 순위표+대진, 녹아웃 브래킷. */}
      {(() => {
        if (comp.key !== 'asiangames') return null;
        const teams = official?.teams || [];
        const nameOf = (code) => (teams.find((t) => t.code === code)?.name || code);
        // 국가명 옆 국기 — 대진표·순위표 공용.
        const flagOf = (code, w = 18, h = 13) => {
          const src = code && nationFlag(code);
          return src ? <img src={src} alt="" width={w} height={h} className="shrink-0 rounded-[2px] object-cover" style={{ width: w, height: h }} onError={(e) => { e.currentTarget.style.display = 'none'; }} /> : null;
        };
        const eloOf = (code) => teams.find((t) => t.code === code)?.elo;
        const legend = (
          <div className="mt-3 flex items-center gap-4 text-xs text-white/60 flex-wrap">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> 우승</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
          </div>
        );
        // 국가 레이팅(소속팀 GPR 평균) — 로스터가 있는 국가만. 없으면 예측 생략.
        const ratingOf = (code) => teams.find((t) => t.code === code)?.rating;
        // 시리즈(BoN) 승률: 게임 승률 p로 먼저 ceil(N/2)승 확률.
        const seriesWin = (p, need) => {
          const other = need; let prob = 0;
          const C = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
          for (let l = 0; l < other; l++) prob += C(need - 1 + l, l) * Math.pow(p, need) * Math.pow(1 - p, l);
          return prob;
        };
        // ko=true(녹아웃): 패자 = 탈락(빨강), 결승 승자 = 우승(금색)
        const matchCard = (m, ko = false) => {
          const done = m.scoreA != null && m.scoreB != null && m.scoreA !== m.scoreB;
          const aWin = done && m.scoreA > m.scoreB;
          const bWin = done && m.scoreB > m.scoreA;
          // 예측: 양 팀 모두 레이팅 보유(=KOR/TPE/VIE) & 미종료일 때만.
          const ra = ratingOf(m.a), rb = ratingOf(m.b);
          const predict = !done && m.a && m.b && ra != null && rb != null;
          let pA = null, pB = null;
          if (predict) {
            const need = m.format === 'Bo5' ? 3 : 2;
            const g = 1 / (1 + Math.pow(10, (rb - ra) / 400));
            pA = Math.round(seriesWin(g, need) * 100); pB = 100 - pA;
          }
          const champ = ko && m.id === 'FINAL';
          const slot = (code, score, win, pct) => (
            <div className={`flex items-center gap-2 px-2.5 py-2 ${win ? (champ ? 'bg-[rgba(232,199,126,0.16)]' : 'bg-[rgba(96,165,250,0.14)]') : (ko && done ? 'bg-[rgba(248,113,113,0.18)]' : '')}`}>
              {flagOf(code)}
              <span className={`text-xs truncate flex-1 ${win ? 'font-bold text-white' : 'text-white/70'}`}>{code ? nameOf(code) : 'TBD'}</span>
              {score != null ? <span className={`font-mono tabular-nums text-sm shrink-0 ${win ? 'text-[#60A5FA] font-black' : 'text-white/45'}`}>{score}</span>
                : pct != null ? <span className="font-mono tabular-nums text-xs shrink-0 text-white/55 font-black">{pct}%</span> : null}
            </div>
          );
          return (
            <div key={m.id} className="flex flex-col">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider px-0.5 mb-1 flex items-baseline gap-1.5">
                <span>{m.id}</span><span className="ml-auto text-white/30 normal-case font-normal">{[[m.day?.replace(/^(\d+)-(\d+)$/, (_, mo, d) => `${+mo}/${+d}`), m.time].filter(Boolean).join(' '), m.format].filter(Boolean).join(' · ')}</span>
              </span>
              <div className="relative rounded-lg bg-[#232733] border border-white/[0.14] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_8px_20px_-12px_rgba(0,0,0,0.8)]">
                {slot(m.a, m.scoreA, aWin, pA)}
                <div className="h-px bg-white/10" />
                {slot(m.b, m.scoreB, bWin, pB)}
              </div>
            </div>
          );
        };
        // 참가 팀 — 8개국. 조 배정이 있으면 A조/B조로 나눠, 없으면 한 목록으로 Elo와 함께 표기.
        const hasGroups = teams.some((t) => t.group === 'A' || t.group === 'B');
        const teamCard = (t) => (
          <div key={t.code} className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-sm">
            {(t.code === 'TPE' || AG_FLAG[t.code]) && (
              <img src={t.code === 'TPE' ? chineseTaipeiFlag : `https://flagcdn.com/32x24/${AG_FLAG[t.code]}.png`} alt="" width={24} height={18}
                className="shrink-0 rounded-[3px] object-cover" style={{ width: 24, height: 18 }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            )}
            <span className="font-bold truncate text-white/90">{t.name}</span>
            {t.elo != null && <span className="text-[11px] text-white/40 shrink-0 ml-auto font-mono">Elo {t.elo}</span>}
          </div>
        );
        const participants = teams.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-baseline gap-2 flex-wrap">
              <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">참가 팀</h3>
              <span className="text-xs text-white/40">{teams.length}개국{hasGroups ? '' : official?.placeholder ? ' · 조 편성 미정' : ' · 조 배정·Elo 추후 반영'}</span>
            </div>
            {hasGroups ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['A', 'B'].map((gk) => (
                  <div key={gk} className="flex flex-col gap-2">
                    <h4 className="text-xs font-bold text-white/60">{gk}조</h4>
                    <div className="flex flex-col gap-2">{teams.filter((t) => t.group === gk).map(teamCard)}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">{teams.map(teamCard)}</div>
            )}
          </section>
        );
        const wrap = (body) => <>{participants}{body}</>;
        if (stage === '그룹 스테이지') {
          const groupBlock = (gk) => {
            const grp = official?.groups?.[gk];
            const rows = grp?.standings?.length ? grp.standings : teams.filter((t) => t.group === gk).map((t) => ({ code: t.code, w: 0, l: 0, sw: 0, sl: 0 }));
            return (
              <div key={gk} className="flex flex-col gap-4">
                <div>
                  <div className="flex items-baseline gap-2 flex-wrap mb-3">
                    <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{gk}조 순위</h3>
                    <span className="text-xs text-white/40">싱글 라운드로빈 · Bo1 · 상위 2팀 4강 진출</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse tabular-nums">
                      <thead><tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
                        <th className="text-center font-bold py-2 px-2 w-10">#</th>
                        <th className="text-left font-bold py-2 pr-2">국가</th>
                        <th className="text-center font-bold py-2 px-2">승-패</th>
                      </tr></thead>
                      <tbody>
                        {rows.length ? rows.map((r, i) => (
                          <tr key={r.code} className="border-b border-white/[0.04]">
                            <td className="py-2 px-2 text-center text-white/50 font-mono">{i + 1}</td>
                            <td className="py-2 pr-2 font-bold text-white/90"><span className="flex items-center gap-2">{flagOf(r.code, 20, 15)}{nameOf(r.code)}</span></td>
                            <td className="py-2 px-2 text-center font-mono">{r.w}-{r.l}</td>
                          </tr>
                        )) : (
                          <tr><td colSpan={3} className="py-4 text-center text-white/30 text-xs">조 편성 미정</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            );
          };
          if (!official?.groups) return wrap(<section className="rounded-xl bg-white/5 border border-white/10 p-4 text-center text-sm text-white/50">조별 정보가 아직 확정되지 않았습니다.</section>);
          return wrap(
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {groupBlock('A')}
              {groupBlock('B')}
            </section>
          );
        }
        if (stage === '녹아웃 스테이지') {
          const ko = alignByPrev(official?.knockout?.matches || []);
          if (!ko.length) return wrap(<section className="rounded-xl bg-white/5 border border-white/10 p-4 text-center text-sm text-white/50">녹아웃 대진이 아직 확정되지 않았습니다.</section>);
          const byId = Object.fromEntries(ko.map((m) => [m.id, m]));
          const col = (title, ids) => (
            <div className="flex flex-col gap-4 shrink-0 justify-center" style={{ width: 220 }}>
              <div className="text-[11px] text-white/50 font-black tracking-wider px-1">{title}</div>
              {ids.map((id) => byId[id] && matchCard(byId[id], true))}
            </div>
          );
          return wrap(
            <section>
              <div className="flex items-baseline gap-2 flex-wrap mb-4">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">녹아웃 스테이지</h3>
                <span className="text-xs text-white/40">4강 Bo3 · 결승 Bo5 (동메달 결정전 없음)</span>
              </div>
              <div className="flex gap-6 overflow-x-auto pb-3 items-stretch w-fit max-w-full">
                {col('4강', ['SF1', 'SF2'])}
                {col('결승', ['FINAL'])}
              </div>
              {legend}
            </section>
          );
        }
        return null;
      })()}

      {/* EWC — 4개조 그룹 스테이지(더블 엘리) + 8강 플레이오프(+3위전) */}
      {(() => {
        if (comp.key !== 'ewc') return null;
        const ewc = official;
        if (!ewc?.groups) return null;
        if (stage === '그룹 스테이지') {
          return (
            <section className="flex flex-col gap-5">
              <div className="flex items-baseline gap-2 flex-wrap">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">그룹 스테이지</h3>
                <span className="text-xs text-white/40">4개조 · 4팀 더블 엘리미네이션 · 조별 2팀 플레이오프 진출</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">{/* A·B조 한 줄, C·D조 그 아래(두 조일 때와 같은 형식) */}
                {['A', 'B', 'C', 'D'].map((g) => ewc.groups[g] && (
                  <div key={g}>
                    <span className="inline-block text-xs font-black px-2 py-0.5 rounded mb-2" style={{ color: '#E8C77E', backgroundColor: 'rgba(200,150,62,0.2)' }}>{g}조</span>
                    <MsiBracket rounds={ewc.groups[g].rounds} totalRows={ewc.groups[g].totalRows} connectors={ewc.groups[g].connectors} onTeamClick={onTeamClick} teamOverride={EWC_TEAM_OVERRIDE} />
                  </div>
                ))}
              </div>
              <BracketLegend goldLabel="플레이오프 진출" />
            </section>
          );
        }
        return (
          <section className="flex flex-col gap-8">
            <div>
              <div className="flex items-baseline gap-2 flex-wrap mb-4">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">플레이오프</h3>
                <span className="text-xs text-white/40">8팀 싱글 엘리미네이션{ewc.champion ? ` · 우승 ${ewc.champion}` : ''}</span>
              </div>
              {(() => {
                // 결승과 3위 결정전을 같은 마지막 x컬럼에 배치(결승 상단·3위전 하단)
                const b = ewc.playoff.bracket;
                const thirdMatch = ewc.playoff.third?.rounds?.[0]?.matches?.[0];
                const rounds = thirdMatch
                  ? b.rounds.map((r, i) => (i === b.rounds.length - 1
                    ? { ...r, matches: [...r.matches, { ...thirdMatch, startRow: 6 }] }
                    : r))
                  : b.rounds;
                return <MsiBracket rounds={rounds} totalRows={b.totalRows} connectors={b.connectors} onTeamClick={onTeamClick} teamOverride={EWC_TEAM_OVERRIDE} />;
              })()}
            </div>
            <BracketLegend goldLabel="우승" />
          </section>
        );
      })()}

      {/* LPL 대표 선발전 — 대진 탭 */}
      {lplQualifier && stage === '대진' && official?.qualifier?.rounds?.length > 0 && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">대표 선발전 대진</h3>
            <span className="text-xs text-white/40">경기 결과가 나오면 자동 갱신됩니다.</span>
          </div>
          <MsiBracket rounds={official.qualifier.rounds} totalRows={official.qualifier.totalRows} connectors={official.qualifier.connectors} onTeamClick={onTeamClick} />
          <BracketLegend />
        </section>
      )}

      {/* LPL 대표 선발전 — 챔피언십 포인트 탭 */}
      {lplQualifier && stage === '챔피언십 포인트' && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">챔피언십 포인트</h3>
            <span className="text-xs text-white/40">2026 시즌 Split 1·2·3 성적 누적</span>
          </div>
          {official?.points?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse tabular-nums">
                <thead>
                  <tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
                    <th className="text-center font-bold py-2 px-2 w-10">#</th>
                    <th className="text-left font-bold py-2 pr-2">팀</th>
                    {official.points[0]?.split1 != null && <th className="text-center font-bold py-2 px-2">Split 1</th>}
                    {official.points[0]?.split2 != null && <th className="text-center font-bold py-2 px-2">Split 2</th>}
                    {official.points[0]?.split3 != null && <th className="text-center font-bold py-2 px-2">Split 3</th>}
                    <th className="text-right font-bold py-2 px-2">합계</th>
                  </tr>
                </thead>
                <tbody>
                  {official.points.map((p, i) => (
                    <tr key={p.team} className="border-b border-white/[0.04] cursor-pointer hover:bg-white/5 transition-colors" onClick={() => onTeamClick?.(p.team)}>
                      <td className="py-2 px-2 text-center text-white/40 font-mono">{i + 1}</td>
                      <td className="py-2 pr-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <TeamLogo src={logoByShort[p.team]} />
                          <span className="font-bold text-white/90 truncate">{nameByShort[p.team] || p.team}</span>
                        </div>
                      </td>
                      {p.split1 != null && <td className="py-2 px-2 text-center text-white/60 font-mono">{p.split1}</td>}
                      {p.split2 != null && <td className="py-2 px-2 text-center text-white/60 font-mono">{p.split2}</td>}
                      {p.split3 != null && <td className="py-2 px-2 text-center text-white/60 font-mono">{p.split3}</td>}
                      <td className="py-2 px-2 text-right font-mono font-black text-white">{p.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-white/50 py-6 px-4 rounded-xl bg-white/5 border border-white/10">
              챔피언십 포인트 데이터는 곧 게재됩니다.
            </p>
          )}
        </section>
      )}

      {/* 대진표 (LCK 플레이-인/플레이오프) — API 대진 + 연결선 (MSI/LCP와 동일 형식) */}
      {lckBracket?.rounds?.length > 0 && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">대진표</h3>
            <span className="text-xs text-white/40">{cfg?.desc || '경기 결과가 나오면 자동 갱신됩니다.'}</span>
          </div>
          <MsiBracket rounds={lckBracket.rounds} totalRows={lckBracket.totalRows} connectors={lckBracket.connectors} onTeamClick={onTeamClick} />
          <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-white/50">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> 우승/진출</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
          </div>
        </section>
      )}

      {/* LCK CUP 플레이-인/플레이오프 대진표 — API 실제 결과 (연결선) */}
      {lckCupBracket && official?.[stage === '플레이-인' ? 'playin' : 'playoffs']?.rounds?.length > 0 && (() => {
        const br = official[stage === '플레이-인' ? 'playin' : 'playoffs'];
        return (
          <section>
            <div className="flex items-baseline gap-2 flex-wrap mb-4">
              <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{stage} 대진</h3>
              <span className="text-xs text-white/40">2026 LCK CUP · 실제 경기 결과</span>
            </div>
            <MsiBracket rounds={br.rounds} totalRows={br.totalRows} connectors={br.connectors} onTeamClick={onTeamClick} teamOverride={LCKCUP_TEAM_OVERRIDE} />
            <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-white/50">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> 우승/진출</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
            </div>
          </section>
        );
      })()}

      {/* 최종 순위 (대진 기반) — LCK CUP·라이브 스플릿 등 */}
      {finalDataStage && (
        <section className="flex flex-col gap-4">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">최종 순위</h3>
            <span className="text-xs text-white/40">
              {subFinished ? `우승 ${official.finalStandings[0]?.team}` : '대진 결과로 순위가 확정된 팀만 표시'}
            </span>
          </div>
          <StandingsTable
            rows={official.finalStandings.map((f) => ({ short: f.team, rank: f.rank }))}
            color={comp.color}
            cols={{ minimal: true }}
            onTeamClick={onTeamClick}
            teamOverride={isLckCup ? LCKCUP_TEAM_OVERRIDE : undefined}
          />
          {!subFinished && <p className="text-[11px] text-white/40">진행 중 — 상위 순위는 대진이 진행됨에 따라 자동 확정됩니다.</p>}
        </section>
      )}

      {/* Road to MSI(선발전) 대진표 — 실제 결과 */}
      {roadToMsi && official?.bracket && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">대진표</h3>
            {official.bracket.desc && <span className="text-xs text-white/40">{official.bracket.desc}</span>}
          </div>
          <MsiBracket rounds={official.bracket.rounds} totalRows={official.bracket.totalRows} connectors={official.bracket.connectors} />
          <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-white/50">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> MSI 진출</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
          </div>
        </section>
      )}

      {/* LCK KeSPA CUP — 예선 2개조 순위표 + 결선 스테이지 1(사다리)·2 대진표 (수기 데이터) */}
      {comp.key === 'lck' && sub === 'KeSPA CUP' && (() => {
        const legend = (gold) => (
          <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-white/50">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> {gold}</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
          </div>
        );
        if (stage === '예선') {
          const groupTable = (gk, rows) => (
            <div key={gk} className="flex flex-col gap-2">
              <div className="flex items-baseline gap-2 flex-wrap">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{gk}조</h3>
                <span className="text-xs text-white/40">싱글 라운드로빈 · 상위 4팀 결선 진출</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse tabular-nums">
                  <thead><tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
                    <th className="text-center font-bold py-2 px-2 w-10">#</th>
                    <th className="text-left font-bold py-2 pr-2">팀</th>
                    <th className="text-center font-bold py-2 px-2">승-패</th>
                    <th className="text-center font-bold py-2 px-2">세트 평균 시간</th>
                  </tr></thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={r.code} className="border-b border-white/[0.04]"
                          style={{ cursor: knownTeam(r.code) ? 'pointer' : undefined }}
                          onClick={knownTeam(r.code) ? () => onTeamClick(r.code) : undefined}>
                        <td className="py-2 px-2 text-center text-white/50 font-mono">{i + 1}</td>
                        <td className="py-2 pr-2"><span className="inline-flex items-center gap-2 font-bold text-white/90"><TeamLogo src={logoByShort[r.code]} size={16} />{r.code}</span></td>
                        <td className="py-2 px-2 text-center font-mono">{r.w}-{r.l}</td>
                        <td className="py-2 px-2 text-center font-mono text-white/40 text-xs">{r.time || ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
          return (
            <section className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {groupTable('A', official?.qual?.A || [])}
                {groupTable('B', official?.qual?.B || [])}
              </div>
              <p className="text-[11px] text-white/40">각 조 5위는 탈락, 상위 4팀씩(총 8팀)이 결선 스테이지 1에 진출합니다. 세트 평균 시간은 동률 시 순위 비교 기준입니다.</p>
            </section>
          );
        }
        if (stage === '결선 스테이지 1' && official?.fs1) {
          return (
            <section>
              <div className="flex items-baseline gap-2 flex-wrap mb-4">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">결선 스테이지 1</h3>
                <span className="text-xs text-white/40">사다리 방식 · 각 라운드 최상위 매치 승자 결선 스테이지 2 진출</span>
              </div>
              <MsiBracket rounds={official.fs1.rounds} totalRows={official.fs1.totalRows} connectors={official.fs1.connectors} onTeamClick={onTeamClick} />
              {legend('결선 스테이지 2 진출')}
            </section>
          );
        }
        if (stage === '결선 스테이지 2' && official?.fs2) {
          return (
            <section>
              <div className="flex items-baseline gap-2 flex-wrap mb-4">
                <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">결선 스테이지 2</h3>
                <span className="text-xs text-white/40">결선 스테이지 1 진출 4팀{official.champion ? ` · 우승 ${official.champion}` : ''}</span>
              </div>
              <MsiBracket rounds={official.fs2.rounds} connectors={official.fs2.connectors} onTeamClick={onTeamClick} />
              {legend('우승')}
            </section>
          );
        }
        return null;
      })()}

      {/* MSI/LPL 스테이지 대진표 — 섹션 구조 (단계 선택 시 해당 섹션만) */}
      {bracketSections?.length > 0 && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">대진표</h3>
            {official.bracket.desc && <span className="text-xs text-white/40">{official.bracket.desc}</span>}
          </div>
          <BracketGroup sections={bracketSections} crossConnectors={official.bracket.crossConnectors} onTeamClick={onTeamClick} />
          {official.bracket.legend?.length > 0 ? (
            <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-white/50">
              {official.bracket.legend.map((lg, i) => (
                <span key={i} className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: lg.color }} /> {lg.label}</span>
              ))}
            </div>
          ) : (
            <BracketLegend />
          )}
        </section>
      )}

      {/* 대진별 예측 — 진행중인 리그에서만 (단계별 대진표가 있으면 생략) */}
    {comp.status === 'ongoing' && (!cfg || cfg.matches) && stage !== '최종 순위' && !finalDataStage && !lckBracketStage && !roadToMsi && comp.matches?.length > 0 && !(comp.key === 'lpl' && sub === 'Split 3') && !lplQualifier && !(comp.key === 'lck' && sub === 'KeSPA CUP') && (
      <section>
        <h3 className="text-sm font-black text-[#E8C77E] mb-4 uppercase tracking-wider">대진별 예측</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {comp.matches.map((m, i) => (
            <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 text-sm">
              <span className={`flex-1 flex items-center justify-end gap-1.5 font-bold truncate ${m.winner === m.a ? 'text-[#E8C77E]' : 'text-white/60'}`}>
                {m.winner === m.a && <Trophy size={12} className="shrink-0" />}
                <span className="truncate">{nameByShort[m.a] || m.a}</span>
                <TeamLogo src={logoByShort[m.a]} size={18} />
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 text-[11px] font-black text-white/70 shrink-0">{m.pA}%</span>
              <span className={`flex-1 flex items-center justify-start gap-1.5 font-bold truncate ${m.winner === m.b ? 'text-[#E8C77E]' : 'text-white/60'}`}>
                <TeamLogo src={logoByShort[m.b]} size={18} />
                <span className="truncate">{nameByShort[m.b] || m.b}</span>
                {m.winner === m.b && <Trophy size={12} className="shrink-0" />}
              </span>
            </div>
          ))}
        </div>
      </section>
      )}
    </div>
  );
};

// 종료된 대회의 실제 결과 렌더
const ResultView = ({ comp }) => {
  const fr = comp.finalResult;
  return (
    <div className="flex flex-col gap-8">
      {fr?.champion && (
        <div className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-[#C8963E]/20 to-transparent border border-[#C8963E]/30">
          <Crown size={32} className="text-[#E8C77E] shrink-0" />
          <div>
            <p className="text-xs text-white/50 font-bold uppercase tracking-wider">우승</p>
            <p className="text-2xl font-black text-[#E8C77E]">{fr.champion}</p>
            {fr.runnerUp && <p className="text-sm text-white/50 mt-0.5">준우승 {fr.runnerUp}</p>}
          </div>
        </div>
      )}

      {fr?.standings?.length > 0 && (
        <section>
          <h3 className="text-sm font-black text-[#E8C77E] mb-4 uppercase tracking-wider">최종 순위</h3>
          <div className="flex flex-col gap-2">
            {fr.standings.map((row, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 text-center font-black text-white/40 font-mono shrink-0">{row.rank ?? i + 1}</span>
                <span className="font-bold text-white/90">{row.team}</span>
                {row.note && <span className="ml-auto text-xs text-white/40">{row.note}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

const NotReady = ({ comp }) => (
  <div className="py-16 text-center border-2 border-dashed border-white/10 rounded-3xl">
    <Hourglass size={28} className="mx-auto text-white/30 mb-3" />
    <p className="text-white/50 font-bold mb-1">
      {comp.status === 'finished' ? '결과 정리 중' : '시뮬레이션 준비 중'}
    </p>
    <p className="text-white/30 text-sm">
      {comp.status === 'finished'
        ? '종료된 대회의 실제 결과를 곧 게재합니다.'
        : 'GPR 팀별 점수를 반영한 몬테카를로 예측을 곧 게재합니다.'}
    </p>
  </div>
);

// 완료된 과거 스플릿 표시 — LCK CUP처럼 스테이지 탭(정규/그룹 순위 · 각 대진 · 최종 순위)으로 분리.
const PAST_GROUP_BADGES = [
  { color: '#E8C77E', bg: 'rgba(200,150,62,0.2)' },
  { color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)' },
  { color: '#7EC8E8', bg: 'rgba(62,150,200,0.2)' },
];
// 조별 우열이 없는(=A조/B조/C조·1조/2조식) 이름이면 순위표를 병렬 배치. (레전드/라이즈 등 우열 조는 세로 유지)
const isPeerGroupNames = (names) => { const g = (names || []).filter(Boolean); return g.length > 1 && g.every((n) => /^[A-Za-z0-9]+조$/.test(n)); };
// 병렬 그리드 클래스 — 조가 2개면 가로를 2열로 꽉 채우고(빈 3열 자리 없음), 3개 이상이면 3열.
//   조가 4개(A~D조)면 두 조일 때처럼 2열로 두고 A·B조 아래에 C·D조를 같은 형식으로 배치(2×2).
const parallelGrid = (n) => (n <= 2 || n === 4
  ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6');
// 종료 대회별 팀 로고/표기 오버라이드 (당시 로고 사용). FST 당시 GEN은 예전 로고.
const PAST_TEAM_OVERRIDE = {
  fst: { GEN: { logo: gengSimpleLogo } },
};
// 대진 슬러그/이름 → 짧은 탭 라벨
const bracketLabel = (b) => {
  if (b.label) return b.label; // 커스텀 라벨(예: FST 녹아웃 스테이지)
  const s = (b.slug || '') + ' ' + (b.name || '');
  if (/knights|기사/i.test(s)) return '기사의 길';
  if (/swiss|스위스/i.test(s)) return '스위스';
  if (/play_?in|플레이[\s-]?인/i.test(s)) return /group|그룹/i.test(s) ? '플레이-인 그룹' : '플레이-인';
  if (/playoff|플레이오프/i.test(s)) return '플레이오프';
  return b.name || '대진';
};
// 과거 스플릿 대진 스테이지 목록(라벨·bracket). 라벨이 겹치면 뒤에 번호를 붙여 유일화 → 탭 중복/오매칭 방지.
const pastBracketStages = (d) => {
  const out = [];
  const used = {};
  for (const b of d?.brackets || []) {
    if (!(b.bracket?.rounds?.length || b.bracket?.sections?.length)) continue;
    let lb = bracketLabel(b);
    if (used[lb]) { used[lb] += 1; lb = `${lb} ${used[lb]}`; } else used[lb] = 1;
    out.push({ label: lb, bracket: b });
  }
  return out;
};
// 스테이지별 대진({stage:{bracket}}) → PastSplitView 데이터({brackets, finalStandings}).
//   최종 순위 = 마지막 경기 시점이 늦을수록 상위(같은 시점 탈락은 공동 순위), 마지막 경기 승자가 우승.
const stagesToPastData = (stages, name) => {
  if (!stages) return null;
  const last = {}; let final = null;
  Object.values(stages).forEach((st, si) => (st.bracket?.sections || []).forEach((sec) => sec.rounds.forEach((r, ri) => r.matches.forEach((m) => {
    if (!m.a?.short || !m.b?.short || m.a.score == null) return;
    const key = si * 100 + ri;
    for (const t of [m.a.short, m.b.short]) last[t] = Math.max(last[t] ?? -1, key);
    if (!final || key >= final.key) final = { key, win: m.a.score > m.b.score ? m.a.short : m.b.short };
  }))));
  const order = Object.keys(last).sort((x, y) => (y === final?.win) - (x === final?.win) || last[y] - last[x]);
  const finalStandings = order.map((t, i) => ({
    rank: i && t !== final?.win && last[order[i - 1]] === last[t] && order[i - 1] !== final?.win ? null : i + 1, team: t, ...(t === final?.win ? { note: '우승' } : {}),
  }));
  finalStandings.forEach((r, i) => { if (r.rank == null) r.rank = finalStandings[i - 1].rank; });
  return { name, brackets: Object.entries(stages).map(([label, st]) => ({ slug: label, name: label, label, bracket: st.bracket })), finalStandings };
};
// 과거 스플릿의 스테이지 탭 목록(정규/그룹 → 각 대진 → 최종 순위)
// 완료된 스플릿의 단계 목록 — 데이터 객체({rows,brackets,finalStandings})에서 산출.
const pastSplitStagesFromData = (d) => {
  if (!d) return null;
  if (d.roadToMsi) return null; // Road to MSI: 세부 스테이지 탭 없이 참가팀 성적 + 대진 한 화면에 표기
  if (d.kespa) return ['예선', '본선', '결선']; // KeSPA CUP: 예선(3조)·본선(LCQ)·결선(더블엘리)
  if (d.kespa24) return ['조별리그', '퀄리피케이션 스테이지', '녹아웃 스테이지', '최종 순위']; // 2024 KeSPA CUP
  const stages = [];
  if (d.rows?.length) stages.push(d.regLabel || (d.rows.some((r) => r.group) ? '그룹 순위' : '정규시즌'));
  // 추가 순위 스테이지(예: 그룹 페이즈·럼블 스테이지). after 지정 시 해당 대진 스테이지 뒤에 삽입, 없으면 순위 바로 뒤.
  const afterMap = {};
  for (const ph of d.phaseStages || []) if (ph.rows?.length) { if (ph.after) (afterMap[ph.after] = afterMap[ph.after] || []).push(ph.label); else stages.push(ph.label); }
  for (const s of pastBracketStages(d)) { stages.push(s.label); for (const l of (afterMap[s.label] || [])) stages.push(l); }
  if (d.finalStandings?.length) stages.push('최종 순위');
  return stages.length ? stages : null;
};
const PastSplitView = ({ comp, data, stage, onTeamClick, teamOverride: teamOverrideProp }) => {
  if (!data) return <NotReady comp={comp} />;
  const rows = data.rows || [];
  const grouped = rows.some((r) => r.group);
  const regLabel = data.regLabel || (grouped ? '그룹 순위' : '정규시즌');
  const groupNames = grouped ? [...new Set(rows.map((r) => r.group))] : [null];
  const bracketForStage = pastBracketStages(data).find((s) => s.label === stage)?.bracket;
  const teamOverride = teamOverrideProp || PAST_TEAM_OVERRIDE[comp.key];

  // Road to MSI 커스텀 렌더 — 2026처럼 세부 스테이지 탭 없이 참가팀 성적(정규시즌 순위) + 사다리 대진을 함께 표기.
  if (data.roadToMsi) {
    const rtm = (data.brackets || []).find((b) => b.slug === 'road_to_msi' || /road/i.test(b.slug || ''));
    // 참가 팀 = 대진에 등장하는 팀만 (정규시즌 전체가 아니라 Road to MSI 진출 팀).
    const partSet = new Set();
    for (const r of (rtm?.bracket?.rounds || [])) for (const m of (r.matches || [])) for (const s of [m.a, m.b]) if (s?.short) partSet.add(s.short);
    const stdRows = rows.filter((r) => partSet.size === 0 || partSet.has(r.team)).map((r) => ({ short: r.team, rank: r.rank, w: r.w, l: r.l, remark: r.remark, games: (r.w || 0) + (r.l || 0) }));
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm"><span className="text-white/50">형식: <strong className="text-white/80">{data.name} · 정규시즌 → Road to MSI · 종료</strong></span></div>
        {stdRows.length > 0 && (
          <section className="flex flex-col gap-4">
            <div className="flex items-baseline gap-2 flex-wrap"><h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">참가 팀</h3><span className="text-xs text-white/40">정규시즌 순위</span></div>
            <StandingsTable rows={stdRows} color={comp.color} onTeamClick={onTeamClick} teamOverride={teamOverride} />
          </section>
        )}
        {rtm && (
          <section>
            <div className="flex items-baseline gap-2 flex-wrap mb-4"><h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">Road to MSI</h3><span className="text-xs text-white/40">실제 경기 결과</span></div>
            <MsiBracket rounds={rtm.bracket.rounds} totalRows={rtm.bracket.totalRows} connectors={rtm.bracket.connectors} onTeamClick={onTeamClick} teamOverride={teamOverride} />
            <BracketLegend goldLabel="MSI 진출" />
          </section>
        )}
      </div>
    );
  }

  // EWC 커스텀 렌더 — 그룹 스테이지(2개조 더블 엘리) / 플레이오프(8팀 싱글 엘리 + 3위전). 2026 라이브 렌더와 동일 형식.
  if (data.playoff) {
    const groupKeys = Object.keys(data.groups || {});
    if (stage === '그룹 스테이지' && groupKeys.length) {
      return (
        <section className="flex flex-col gap-5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">그룹 스테이지</h3>
            <span className="text-xs text-white/40">{groupKeys.length}개조 · 4팀 더블 엘리미네이션 · 조별 2팀 플레이오프 진출</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">{/* A·B조 한 줄, C·D조 그 아래(두 조일 때와 같은 형식) */}
            {groupKeys.map((g) => data.groups[g] && (
              <div key={g}>
                <span className="inline-block text-xs font-black px-2 py-0.5 rounded mb-2" style={{ color: '#E8C77E', backgroundColor: 'rgba(200,150,62,0.2)' }}>{g}조</span>
                <MsiBracket rounds={data.groups[g].rounds} totalRows={data.groups[g].totalRows} connectors={data.groups[g].connectors} onTeamClick={onTeamClick} teamOverride={teamOverride} />
              </div>
            ))}
          </div>
          <BracketLegend goldLabel="플레이오프 진출" />
        </section>
      );
    }
    return (
      <section className="flex flex-col gap-8">
        <div>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">플레이오프</h3>
            <span className="text-xs text-white/40">8팀 싱글 엘리미네이션{data.champion ? ` · 우승 ${data.champion}` : ''}</span>
          </div>
          {(() => {
            const b = data.playoff.bracket;
            const thirdMatch = data.playoff.third?.rounds?.[0]?.matches?.[0];
            const rounds = thirdMatch
              ? b.rounds.map((r, i) => (i === b.rounds.length - 1
                ? { ...r, matches: [...r.matches, { ...thirdMatch, startRow: 6 }] }
                : r))
              : b.rounds;
            return <MsiBracket rounds={rounds} totalRows={b.totalRows} connectors={b.connectors} onTeamClick={onTeamClick} teamOverride={teamOverride} />;
          })()}
        </div>
        <BracketLegend goldLabel="우승" />
      </section>
    );
  }

  // 2024 KeSPA CUP 커스텀 렌더 — 조별리그(2개조·세트 평균 시간) / 퀄리피케이션(사다리) / 녹아웃(4팀 싱글 엘리) / 최종 순위
  if (data.kespa24) {
    // 국가 대표팀(TPE·VIE)은 국기 로고 — 대진 슬롯에도 적용
    const ov = { ...(teamOverride || {}), TPE: { name: '중화 타이베이', logo: nationFlag('TPE') }, VIE: { name: '베트남', logo: nationFlag('VIE') } };
    const disp = (c) => ov[c]?.tag || c;
    const logoOf = (c) => ov[c]?.logo || logoByShort[c];
    const legend = (gold) => (
      <div className="flex flex-wrap gap-4 mt-4 text-[11px] text-white/50">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(232,199,126,0.7)' }} /> {gold}</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.6)' }} /> 라운드 승리</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(248,113,113,0.6)' }} /> 탈락</span>
      </div>
    );
    if (stage === '조별리그') {
      const groupTable = (gk, rows) => (
        <div key={gk} className="flex flex-col gap-2">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{gk}조</h3>
            <span className="text-xs text-white/40">싱글 라운드로빈 · 상위 4팀 퀄리피케이션 진출</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse tabular-nums">
              <thead><tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
                <th className="text-center font-bold py-2 px-2 w-10">#</th>
                <th className="text-left font-bold py-2 pr-2">팀</th>
                <th className="text-center font-bold py-2 px-2">승-패</th>
                <th className="text-center font-bold py-2 px-2">세트 평균 시간</th>
              </tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.code} className="border-b border-white/[0.04]"
                    style={{ cursor: knownTeam(r.code) ? 'pointer' : undefined, backgroundColor: i < 4 ? 'rgba(96,165,250,0.08)' : undefined }}
                    onClick={(knownTeam(r.code) && onTeamClick) ? () => onTeamClick(r.code) : undefined}>
                    <td className="py-2 px-2 text-center text-white/50 font-mono">{i + 1}</td>
                    <td className="py-2 pr-2"><span className="inline-flex items-center gap-2 font-bold text-white/90"><TeamLogo src={logoOf(r.code)} size={16} />{disp(r.code)}</span></td>
                    <td className="py-2 px-2 text-center font-mono">{r.w}-{r.l}</td>
                    <td className="py-2 px-2 text-center font-mono text-white/40 text-xs">{r.time || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
      return (
        <section className="flex flex-col gap-6">
          <div className={parallelGrid(2)}>
            {groupTable('A', data.qual.A)}
            {groupTable('B', data.qual.B)}
          </div>
          <p className="text-[11px] text-white/40">각 조 상위 4팀(총 8팀)이 퀄리피케이션 스테이지에 진출합니다. 세트 평균 시간은 동률 시 순위 비교 기준입니다.</p>
        </section>
      );
    }
    if (stage === '퀄리피케이션 스테이지') {
      return (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">퀄리피케이션 스테이지</h3>
            <span className="text-xs text-white/40">사다리 방식 · 각 라운드 최상위 매치 승자 녹아웃 진출</span>
          </div>
          <MsiBracket rounds={data.fs1.rounds} totalRows={data.fs1.totalRows} connectors={data.fs1.connectors} onTeamClick={onTeamClick} teamOverride={ov} />
          {legend('녹아웃 스테이지 진출')}
        </section>
      );
    }
    if (stage === '녹아웃 스테이지') {
      return (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">녹아웃 스테이지</h3>
            <span className="text-xs text-white/40">4팀 싱글 엘리미네이션{data.champion ? ` · 우승 ${disp(data.champion)}` : ''}</span>
          </div>
          <MsiBracket rounds={data.fs2.rounds} connectors={data.fs2.connectors} onTeamClick={onTeamClick} teamOverride={ov} />
          {legend('우승')}
        </section>
      );
    }
    return (
      <section className="flex flex-col gap-4">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">최종 순위</h3>
          <span className="text-xs text-white/40">우승 {disp(data.champion)}</span>
        </div>
        <StandingsTable rows={data.finalStandings.map((f) => ({ short: f.team, rank: f.rank }))} color={comp.color} cols={{ minimal: true }} onTeamClick={onTeamClick} teamOverride={ov} />
      </section>
    );
  }

  // KeSPA CUP 커스텀 렌더 — 예선(3조·H2H) / 본선(LCQ·세트득실) / 결선(4팀 더블엘리)
  if (data.kespa) {
    const disp = (code) => teamOverride?.[code]?.tag || code;
    const logoOf = (code) => nationFlag(code) || teamOverride?.[code]?.logo || logoByShort[code];
    const click = (code) => ((knownTeam(code) && onTeamClick) ? () => onTeamClick(code) : undefined);
    const TeamCell = ({ code }) => (
      <span className="inline-flex items-center gap-2 font-bold text-white/90"><TeamLogo src={logoOf(code)} size={18} />{disp(code)}</span>
    );
    const fmt = <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm"><span className="text-white/50">형식: <strong className="text-white/80">{data.name} · 예선(3개조) → 본선(LCQ) → 결선(더블 엘리) · 종료</strong></span></div>;
    if (stage === '예선') {
      const groupTable = (gk, list) => (
        <div key={gk} className="flex flex-col gap-2">
          <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{gk}조</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse tabular-nums">
              <thead><tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
                <th className="text-center font-bold py-2 px-2 w-9">#</th>
                <th className="text-left font-bold py-2 pr-2">팀</th>
                <th className="text-center font-bold py-2 px-2 w-9">승</th>
                <th className="text-center font-bold py-2 px-2 w-9">패</th>
                <th className="text-center font-bold py-2 px-2">H2H</th>
              </tr></thead>
              <tbody>
                {list.map((r, i) => (
                  <tr key={r.code} className="border-b border-white/[0.04]"
                    style={{ cursor: knownTeam(r.code) ? 'pointer' : undefined, backgroundColor: i === 0 ? 'rgba(96,165,250,0.12)' : i === 1 ? 'rgba(74,222,128,0.10)' : undefined }}
                    onClick={click(r.code)}>
                    <td className="py-2 px-2 text-center text-white/50 font-mono">{i + 1}</td>
                    <td className="py-2 pr-2"><TeamCell code={r.code} /></td>
                    <td className="py-2 px-2 text-center font-mono">{r.w}</td>
                    <td className="py-2 px-2 text-center font-mono">{r.l}</td>
                    <td className="py-2 px-2 text-center font-mono text-white/50 text-xs">{r.h2h || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
      return (
        <div className="flex flex-col gap-8">
          {fmt}
          <section className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {groupTable('A', data.qual.A)}{groupTable('B', data.qual.B)}{groupTable('C', data.qual.C)}
            </div>
            <div className="flex flex-wrap gap-4 text-[11px] text-white/50">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.5)' }} /> 결선 진출(조 1위)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(74,222,128,0.4)' }} /> 본선 진출(조 2위)</span>
            </div>
          </section>
        </div>
      );
    }
    if (stage === '본선') {
      return (
        <div className="flex flex-col gap-8">
          {fmt}
          <section className="flex flex-col gap-4">
            <div className="flex items-baseline gap-2 flex-wrap">
              <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">본선 (LCQ)</h3>
              <span className="text-xs text-white/40">각 조 2위 3팀 싱글 라운드로빈 · 1위 결선 진출</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse tabular-nums">
                <thead><tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
                  <th className="text-center font-bold py-2 px-2 w-9">#</th>
                  <th className="text-left font-bold py-2 pr-2">팀</th>
                  <th className="text-center font-bold py-2 px-2 w-9">승</th>
                  <th className="text-center font-bold py-2 px-2 w-9">패</th>
                  <th className="text-center font-bold py-2 px-2">세트 득실</th>
                  <th className="text-center font-bold py-2 px-2">득실차</th>
                </tr></thead>
                <tbody>
                  {data.lcq.map((r, i) => {
                    const gd = (r.gw || 0) - (r.gl || 0);
                    return (
                      <tr key={r.code} className="border-b border-white/[0.04]"
                        style={{ cursor: knownTeam(r.code) ? 'pointer' : undefined, backgroundColor: i === 0 ? 'rgba(96,165,250,0.12)' : undefined }}
                        onClick={click(r.code)}>
                        <td className="py-2 px-2 text-center text-white/50 font-mono">{i + 1}</td>
                        <td className="py-2 pr-2"><TeamCell code={r.code} /></td>
                        <td className="py-2 px-2 text-center font-mono">{r.w}</td>
                        <td className="py-2 px-2 text-center font-mono">{r.l}</td>
                        <td className="py-2 px-2 text-center font-mono text-white/60">{r.gw}-{r.gl}</td>
                        <td className="py-2 px-2 text-center font-mono text-white/60">{gd > 0 ? `+${gd}` : gd}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="text-[11px] text-white/50"><span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(96,165,250,0.5)' }} /> 결선 진출</span></div>
          </section>
        </div>
      );
    }
    return (
      <div className="flex flex-col gap-8">
        {fmt}
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">결선</h3>
            <span className="text-xs text-white/40">4팀 더블 엘리미네이션{data.champion ? ` · 우승 ${disp(data.champion)}` : ''}</span>
          </div>
          <MsiBracket rounds={data.knockout.rounds} totalRows={data.knockout.totalRows} connectors={data.knockout.connectors} onTeamClick={onTeamClick} teamOverride={teamOverride} />
          <BracketLegend />
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span className="text-white/50">형식: <strong className="text-white/80">{data.name} · {data.upcoming ? '예정' : data.finished === false ? '진행중' : '종료'}</strong></span>
      </div>

      {stage === '최종 순위' && data.finalStandings?.length > 0 && (
        <section className="flex flex-col gap-4">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">최종 순위</h3>
            <span className="text-xs text-white/40">우승 {data.finalStandings[0]?.team}</span>
          </div>
          <StandingsTable rows={data.finalStandings.map((f) => ({ short: f.team, rank: f.rank }))} color={comp.color} cols={{ minimal: true }} onTeamClick={onTeamClick} teamOverride={teamOverride} />
        </section>
      )}

      {stage === regLabel && rows.length > 0 && (
        <section className="flex flex-col gap-5">
          <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{grouped ? (data.regLabel || '그룹 순위') : '정규시즌 순위'}</h3>
          <div className={(isPeerGroupNames(groupNames) || data.parallelGroups) ? parallelGrid(groupNames.length) : 'flex flex-col gap-5'}>
          {groupNames.map((g, gi) => {
            const grpRows = rows.filter((r) => g == null || r.group === g).map((r) => ({
              short: r.team, rank: r.rank, w: r.w, l: r.l, remark: r.remark, games: (r.w || 0) + (r.l || 0), prob: r.prob,
              gd: r.gw != null && r.gl != null ? r.gw - r.gl : null,
            }));
            const badge = PAST_GROUP_BADGES[gi % PAST_GROUP_BADGES.length];
            return (
              <div key={g || 'all'}>
                {g && <span className="inline-block text-xs font-black px-2 py-0.5 rounded mb-2" style={{ color: badge.color, backgroundColor: badge.bg }}>{g}</span>}
                <StandingsTable rows={grpRows} color={comp.color} hasDiff={grpRows.some((r) => r.gd != null)} cols={data.probCols || undefined} onTeamClick={onTeamClick} teamOverride={teamOverride} />
              </div>
            );
          })}
          </div>
        </section>
      )}

      {(data.phaseStages || []).map((ph) => stage === ph.label && ph.rows?.length > 0 && (() => {
        // 상대 로고 표시형 순위표(예: LTA 픽 앤 플레이 페이즈) — 승-패·세트 득실차·만난 상대 로고.
        if (ph.showOpponents) {
          const disp = (c) => teamOverride?.[c]?.tag || c;
          const logoOf = (c) => teamOverride?.[c]?.logo || logoByShort[c];
          return (
            <section key={ph.label} className="flex flex-col gap-4">
              <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{ph.label}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse tabular-nums">
                  <thead><tr className="text-white/35 text-[11px] tracking-[0.04em] border-b border-white/[0.08]">
                    <th className="text-center font-bold py-2 px-2 w-9">#</th>
                    <th className="text-left font-bold py-2 pr-2">팀</th>
                    <th className="text-center font-bold py-2 px-2">승-패</th>
                    <th className="text-center font-bold py-2 px-2">득실차</th>
                    <th className="text-right font-bold py-2 px-2">상대</th>
                  </tr></thead>
                  <tbody>
                    {ph.rows.map((r) => {
                      const gd = (r.gw || 0) - (r.gl || 0);
                      return (
                        <tr key={r.team} className="border-b border-white/[0.04]"
                          style={{ cursor: knownTeam(r.team) ? 'pointer' : undefined }}
                          onClick={(knownTeam(r.team) && onTeamClick) ? () => onTeamClick(r.team) : undefined}>
                          <td className="py-2 px-2 text-center text-white/50 font-mono">{r.rank}</td>
                          <td className="py-2 pr-2"><span className="inline-flex items-center gap-2 font-bold text-white/90"><TeamLogo src={logoOf(r.team)} size={18} />{disp(r.team)}</span></td>
                          <td className="py-2 px-2 text-center font-mono">{r.w}-{r.l}</td>
                          <td className="py-2 px-2 text-center font-mono text-white/60">{gd > 0 ? `+${gd}` : gd}</td>
                          <td className="py-2 px-2"><span className="flex items-center gap-1.5 justify-end">{(r.opps || []).map((o, i) => <TeamLogo key={i} src={logoOf(o)} size={16} />)}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        }
        const names = [...new Set(ph.rows.map((r) => r.group))];
        const parallel = isPeerGroupNames(names);
        return (
          <section key={ph.label} className="flex flex-col gap-5">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{ph.label}</h3>
            <div className={parallel ? parallelGrid(names.length) : 'flex flex-col gap-5'}>
              {names.map((g, gi) => {
                const grpRows = ph.rows.filter((r) => r.group === g).map((r) => ({
                  short: r.team, rank: r.rank, w: r.w, l: r.l, remark: r.remark, games: (r.w || 0) + (r.l || 0),
                }));
                const badge = PAST_GROUP_BADGES[gi % PAST_GROUP_BADGES.length];
                return (
                  <div key={g}>
                    {g && <span className="inline-block text-xs font-black px-2 py-0.5 rounded mb-2" style={{ color: badge.color, backgroundColor: badge.bg }}>{g}</span>}
                    <StandingsTable rows={grpRows} color={comp.color} onTeamClick={onTeamClick} teamOverride={teamOverride} />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })())}

      {/* 경기 일정(schedule: [{ day, time, a, b }]) — 순위표 아래 접이식 */}
      {data.schedule && (
        <details className="rounded-xl bg-white/5 border border-white/10">
          <summary className="cursor-pointer px-4 py-3 text-sm font-black text-[#E8C77E]">경기 일정 ({data.schedule.length}경기 · KST)</summary>
          <div className="px-4 pb-4 max-w-md mx-auto">
            {data.schedule.map((m, i) => (
              <div key={i} className="flex items-center gap-2 py-1.5 border-b border-white/[0.04] text-xs">
                <span className="w-20 text-white/40 shrink-0">{m.day !== data.schedule[i - 1]?.day ? m.day : ''}</span>
                <span className="w-10 font-mono text-white/40">{m.time}</span>
                <span className="flex-1 text-right font-bold text-white/85">{m.a}</span>
                <span className="text-white/30">vs</span>
                <span className="flex-1 font-bold text-white/85">{m.b}</span>
              </div>
            ))}
          </div>
        </details>
      )}

      {bracketForStage && (
        <section>
          <div className="flex items-baseline gap-2 flex-wrap mb-4">
            <h3 className="text-sm font-black text-[#E8C77E] uppercase tracking-wider">{bracketForStage.label || bracketForStage.name}</h3>
            <span className="text-xs text-white/40">{data.predicted ? "예측 · 일정 미발표" : data.upcoming ? "팀·일정 미발표" : "실제 경기 결과"}</span>
          </div>
          {/swiss|스위스/i.test(bracketForStage.slug || bracketForStage.name) ? (
            <SwissBracket swiss={bracketForStage.bracket} onTeamClick={onTeamClick} teamOverride={teamOverride} />
          ) : bracketForStage.bracket.sections ? (
            <BracketGroup sections={bracketForStage.bracket.sections} crossConnectors={bracketForStage.bracket.crossConnectors} onTeamClick={onTeamClick} teamOverride={teamOverride} />
          ) : (
            <MsiBracket rounds={bracketForStage.bracket.rounds} totalRows={bracketForStage.bracket.totalRows} connectors={bracketForStage.bracket.connectors} onTeamClick={onTeamClick} teamOverride={teamOverride} />
          )}
          <BracketLegend />
        </section>
      )}
    </div>
  );
};

const GPR_TAB = { key: 'gpr', name: 'GPR 순위', scope: 'data', color: '#E8C77E' };

// 탭 로고 (LoL Esports / 각 대회). 출처: static.lolesports.com
const LOLESPORTS_LOGO = 'https://static.lolesports.com/leagues/1693555886600_lolesports_icon_ice-01.png';
const COMP_LOGO = {
  lck: 'https://static.lolesports.com/leagues/lck-color-on-black.png',
  lpl: 'https://static.lolesports.com/leagues/1592516115322_LPL-01-FullonDark.png',
  lec: 'https://static.lolesports.com/leagues/1592516184297_LEC-01-FullonDark.png',
  lcp: 'https://static.lolesports.com/leagues/1733468139601_lcp-color-golden.png',
  lcs: 'https://static.lolesports.com/leagues/1706356907418_LCSNew-01-FullonDark.png',
  cblol: 'https://static.lolesports.com/leagues/cblol-logo-symbol-offwhite.png',
  fst: 'https://static.lolesports.com/leagues/1740042025201_RG_LOL_FIRST_STAND_LOGO_VOLT_ALPHA.png',
  msi: 'https://static.lolesports.com/leagues/1592594634248_MSIDarkBG.png',
  demacia: demaciaLogo,
  worlds: 'https://static.lolesports.com/leagues/1592594612171_WorldsDarkBG.png',
  asiangames: asiangamesLogo,
  ewc: ewcLogo,
};
// 대회 상세(헤더)에서 탭 기본 로고 대신 쓸 에디션별 로고. 없으면 COMP_LOGO 사용.
//   AG는 탭에는 기본 아시안게임 로고, 상세에는 해당 에디션(2026 Aichi-Nagoya) 로고를 표기.
const COMP_DETAIL_LOGO = {
  asiangames: asiangames2026Logo,
};
// 서브탭별 상세 헤더 오버라이드(로고·상징색) — 리그 안의 별도 대회(예: KeSPA CUP)에 사용.
const SUBTAB_DETAIL = {
  'lck|KeSPA CUP': { color: '#072148', logo: kespa2026Logo },
  'lck|LCK CUP': { color: '#2a45b3' },
};
// 과거 연도 대회의 상세 헤더 로고·상징색 오버라이드 (`key|year`). 예: 2025 LCS = LTA North.
// 과거 연도 상세 헤더 로고·상징색. bySub로 스플릿별 오버라이드(통합 스플릿=LTA).
const PAST_DETAIL = {
  // LCS: 2023 이하 상징색 #6460ff
  ...Object.fromEntries(Array.from({ length: 2023 - 2013 + 1 }, (_, i) => [`lcs|${2013 + i}`, { color: '#6460ff' }])),
  'lcs|2025': { color: '#3483F0', logo: ltaNorthLogo, bySub: { 'Split 1': { color: '#b2a27e', logo: ltaLogo }, 'Playoffs': { color: '#b2a27e', logo: ltaLogo } } },
  'cblol|2025': { color: '#D94F30', logo: ltaSulLogo, bySub: { 'Etapa 1': { color: '#b2a27e', logo: ltaLogo }, 'Playoffs': { color: '#b2a27e', logo: ltaLogo } } },
  'lck|2025': { bySub: { 'LCK CUP': { color: '#7f6b00' }, 'KeSPA CUP': { color: '#072148', logo: kespa2025Logo } } },
  'lck|2024': { bySub: { 'KeSPA CUP': { color: '#072148' } } },
  'demacia|2024': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true }, // 2025 Demacia Cup과 동일
  'demacia|2022': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2021': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2020': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2019': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2018': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2017': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2016': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2015': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2014': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'demacia|2023': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true },
  'fst|2025': { color: '#45002c' },
  'ewc|2025': { color: '#eaeaea', logo: ewcLogo },
  'ewc|2024': { color: '#eaeaea', logo: ewcLogo },
  'msi|2025': { color: '#fe0000', black: true }, // MSI 기본색은 #191919로 변경, 2025 상징색은 유지
  'msi|2024': { color: '#000000' },
  'worlds|2025': { color: '#0e2bf4' },
  'worlds|2024': { color: '#010a42' },
  'msi|2023': { color: '#fe0000', black: true },
  'msi|2021': { color: '#26d740', black: true },
  'msi|2020': { color: '#00ffd9' }, // 2020 MSC(Mid-Season Cup)
  'msi|2019': { color: '#755a2f' },
  'msi|2018': { color: '#202620' },
  'msi|2017': { color: '#5c5c0a' },
  'msi|2016': { color: '#c9c7c5', gradient: 'linear-gradient(90deg, #c9c7c5 20%, #897a73 30%, #897a73 55%, #c9c7c5 90%)' },
  'msi|2015': { color: '#31353A' },
  'worlds|2021': { color: '#1036f0' },
  'worlds|2020': { color: '#ff5566' },
  'worlds|2019': { color: '#40423f' },
  'worlds|2018': { color: '#2f5cad' },
  'worlds|2017': { color: '#101b21' },
  'worlds|2016': { color: '#003161' },
  ...Object.fromEntries([2011, 2012, 2013, 2014, 2015].map((y) => [`worlds|${y}`, { color: '#003161' }])), // 2011~2015 Worlds = 2016과 동일
  'msi|2022': { black: true, gradient: 'linear-gradient(90deg, #ef6b5e 1%, #e29e61 20%, #ccc86f 30%, #7be082 55%, #36fae2 90%)' },
  'worlds|2022': { color: '#321bdd' },
  'worlds|2023': { color: '#220401', gradient: 'linear-gradient(90deg, #410602, #220401, #120200)' },
  'asiangames|2023': { color: '#b223ba', gradient: 'linear-gradient(90deg, #dd0b7c, #b223ba, #433feb)', logo: asiangames2022Logo },
};
// 연도 내 세부 대회(event)별 상세 헤더 로고·상징색 (`key|year|event`).
const TCL_LOGO = tclLogo; // TCL(튀르키예 챔피언십 리그) 공식 로고
const EVENT_DETAIL = {
  'demacia|2025|ASI': { color: '#7927ff', logo: asiLogo },
  'demacia|2025|Demacia Cup': { color: '#446aca', gradient: 'linear-gradient(180deg, #446aca, #61a1ea)', logo: demaciaCupLogo, invert: true }, // 검은 로고 → 흰색 반전, 상하 그라데이션(위 #446aca → 아래 #61a1ea)
  'lcp|2024|VCS': { color: '#f0fea6', logo: vcsLogo }, // 검은 로고 그대로 표시
  'lcp|2024|PCS': { color: '#101725', logo: pcsLogo },
  'lcp|2024|LJL': { color: '#ed1b30', logo: ljlLogo, invert: true },
  'lcp|2024|LCO': { color: '#0f3341', logo: lcoLogo },
  'lcp|2023|VCS': { color: '#f0fea6', logo: vcsLogo },
  'lcp|2023|PCS': { color: '#cb0004', logo: pcsLogo },
  'lcp|2023|LJL': { color: '#ed1b30', logo: ljlLogo, invert: true },
  'lcp|2023|LCO': { color: '#0f3341', logo: lcoLogo },
  'lcp|2022|VCS': { color: '#000', logo: vcs2022Logo, invert: true },
  'lcp|2022|PCS': { color: '#cb0004', logo: pcsLogo },
  'lcp|2022|LJL': { color: '#ed1b30', logo: ljlLogo, invert: true },
  'lcp|2022|LCO': { color: '#0f3341', logo: lcoLogo },
  'lcp|2021|VCS': { color: '#000', logo: vcs2022Logo, invert: true },
  'lcp|2021|PCS': { color: '#cb0004', logo: pcsLogo },
  'lcp|2021|LJL': { color: '#ed1b30', logo: ljlLogo, invert: true },
  'lcp|2021|LCO': { color: '#0f3341', logo: lcoLogo },
  'lec|2016|TCL': { color: '#3f567c', logo: TCL_LOGO, invert: true },
  'lec|2020|TCL': { color: '#3f567c', logo: TCL_LOGO, invert: true },
  'lec|2021|TCL': { color: '#3f567c', logo: TCL_LOGO, invert: true },
  'lec|2022|TCL': { color: '#3f567c', logo: TCL_LOGO, invert: true },
  'cblol|2020|LLA': { color: '#ff6528', logo: llaLogo, invert: true },
  'cblol|2021|LLA': { color: '#ff6528', logo: llaLogo, invert: true },
  'cblol|2022|LLA': { color: '#ff6528', logo: llaLogo, invert: true },
  'cblol|2023|LLA': { color: '#ff6528', logo: llaLogo, invert: true },
  'cblol|2024|LLA': { color: '#ff6528', logo: llaLogo, invert: true },
};
const tabLogo = (key) => (key === 'gpr' ? LOLESPORTS_LOGO : COMP_LOGO[key]);
// 탭 상징색 오버라이드 — 에디션 상세 색(comp.color)과 별개로 탭에만 적용. AG 일반 색은 #ffb732(2026 상세는 유지).
// 탭 상징색 오버라이드 — 비우면 각 대회 comp.color(가장 최근 에디션 색)를 그대로 탭에 사용.
const TAB_COLOR = {};
// 대회 상징색 그라데이션 (탭·헤더 로고 박스) — 좌→우. 지정 시 단색 대신 그라데이션 사용.
// 2026 AG: 4색, 색 사이 경계(블렌드 중간점)를 10%·30%·85%에 두기 위해 color hint 사용.
const COMP_GRADIENT = {
  ewc: 'linear-gradient(90deg, #f74e16, #d1b36f)',
  asiangames: 'linear-gradient(90deg, #4e3e93 0%, 10%, #eb3b46 20%, 30%, #d5b100 57.5%, 85%, #079a3e 100%)',
};

// 지역 리그별 세부 대회 (2026 기준)
const SUBTABS = {
  lck: ['LCK CUP', 'LCK', 'Road to MSI', 'KeSPA CUP'],
  lpl: ['Split 1', 'Split 2', 'Split 3', '대표 선발전'],
  lec: ['Versus', 'Spring', 'Summer'],
  lcp: ['Split 1', 'Split 2', 'Split 3'],
  lcs: ['Lock-In', 'Spring', 'Summer', '승강전'],
  cblol: ['Copa', 'Split 1', 'Split 2'],
};
// 세부 대회 기본 선택(현재 진행/직전 완료된 대회)
const SUBTAB_DEFAULT = { lck: 'LCK', lpl: '대표 선발전', lec: 'Summer', lcp: 'Split 3', lcs: '승강전', cblol: 'Split 2' };
// 아직 시작하지 않은 세부 대회 → "예정" 표시
const SUB_UPCOMING = {};
// 세부 대회별 상태 배지 오버라이드 — 리그 전체 상태(comp.status)와 무관하게 표시할 값
const SUB_STATUS = {
  'lpl|Split 1': 'finished',
  'lpl|Split 2': 'finished',
  'lpl|Split 3': 'finished',
  'lpl|대표 선발전': 'upcoming',
  'lec|Versus': 'finished',
  'lec|Spring': 'finished',
  'lec|Summer': 'ongoing',
  'lcp|Split 1': 'finished',
  'lcp|Split 2': 'finished',
  'lcp|Split 3': 'finished',
  'lcs|Lock-In': 'finished',
  'lcs|Spring': 'finished',
  'lcs|Summer': 'ongoing',
  'lcs|승강전': 'ongoing',
  'cblol|Copa': 'finished',
  'cblol|Split 1': 'finished',
  'cblol|Split 2': 'ongoing',
  'lck|Road to MSI': 'finished',
  'lck|LCK CUP': 'finished',
  'lck|KeSPA CUP': 'finished',
};
// 세부대회 안에서 단계(스테이지) 선택 — `${comp.key}|${sub}` → 단계 목록
const STAGE_TABS = {
  'lck|LCK CUP': ['그룹 스테이지', '플레이-인', '플레이오프', '최종 순위'],
  'lck|LCK': ['정규시즌', '플레이-인', '플레이오프', '최종 순위'],
  'lck|KeSPA CUP': ['예선', '결선 스테이지 1', '결선 스테이지 2'],
  'lpl|Split 3': ['럼블 스테이지', '기사의 길', '플레이오프', '최종 순위'],
  'lec|Summer': ['정규시즌', '플레이오프', '최종 순위'],
  'lcs|Summer': ['정규시즌', '플레이오프', '최종 순위'],
  'cblol|Split 2': ['정규시즌', '플레이오프', '최종 순위'],
  'lpl|대표 선발전': ['대진', '챔피언십 포인트'],
  demacia: ['그룹 스테이지', '녹아웃 스테이지'],
  'lcp|Split 3': ['스위스 스테이지', '플레이-인 스테이지', '플레이오프', '최종 순위'],
  worlds: ['플레이-인', '스위스 스테이지', '녹아웃 스테이지'],
  asiangames: ['그룹 스테이지', '녹아웃 스테이지'],
  ewc: ['그룹 스테이지', '플레이오프'],
  msi: ['플레이-인 스테이지', '브래킷 스테이지'],
};
// 기본 선택 단계(탭 순서와 별개로 진입 시 표시할 단계) — 없으면 첫 단계
// 진행 중 대회의 단계 → 순위표 데이터 키. 앞 단계 경기가 모두 끝나면 다음 단계를 기본 탭으로.
const STAGE_DATA_KEY = {
  demacia: { '그룹 스테이지': 'group', '녹아웃 스테이지': 'knockout' },
  worlds: { '플레이-인': 'playin', '스위스 스테이지': 'swiss', '녹아웃 스테이지': 'knockout' },
  asiangames: { '그룹 스테이지': 'groups', '녹아웃 스테이지': 'knockout' },
  ewc: { '그룹 스테이지': 'groups', '플레이오프': 'playoff' },
  msi: { '플레이-인 스테이지': '플레이-인 스테이지', '브래킷 스테이지': '브래킷 스테이지' },
};
// 데이터 안의 경기(a·b 를 가진 객체)를 모아 전부 끝났는지 — 경기가 없으면 false
const stageMatchesDone = (data) => {
  const ms = [];
  const walk = (o) => {
    if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === 'object') {
      if ('a' in o && 'b' in o && ('winner' in o || 'startRow' in o || 'id' in o)) ms.push(o);
      else Object.values(o).forEach(walk);
    }
  };
  walk(data);
  return ms.length > 0 && ms.every((m) => m.winner || m.a?.win || m.b?.win || m.a?.msi || m.b?.msi);
};const STAGE_DEFAULT = {
  'lck|LCK CUP': '최종 순위',
  'lck|LCK': '최종 순위',
  'lck|KeSPA CUP': '결선 스테이지 2',
  'lpl|Split 3': '플레이오프',
  'lec|Summer': '플레이오프',
  'lcs|Summer': '플레이오프',
  'cblol|Split 2': '플레이오프',
  ewc: '플레이오프',
  msi: '브래킷 스테이지',
  asiangames: '그룹 스테이지',
};

// ── 대회 연도(에디션) 선택 ─────────────────────────────────────────────
// 현재 시즌 연도. lolSim.json 의 대회명에 이 연도가 들어있다(예: "2026 LCK").
const CURRENT_YEAR = 2026;
// 대회별 선택 가능한 연도(내림차순, 첫 항목 = 현재 시즌).
// 현재 연도 외에는 아직 결과 데이터가 없어 '준비 중'으로 표시된다.
// 과거 결과는 PAST_EDITIONS 에 등록하면 자동으로 최종 순위가 노출된다.
// AG는 에디션별 명칭/로고가 달라 단일 연도만 두어 드롭다운을 숨긴다.
const COMP_EDITIONS = {
  lck: [2027, 2026, 2025], // 2027 = 스토브리그(예상 로스터)
  lpl: [2027, 2026, 2025],
  lec: [2027, 2026, 2025],
  lcs: [2027, 2026, 2025],
  lcp: [2027, 2026, 2025, 2024, 2023, 2022, 2021],
  cblol: [2027, 2026, 2025],
  fst: [2027, 2026, 2025],
  msi: [2027, 2026, 2025],
  demacia: [2027, 2026, 2025, 2024, 2023, 2022],
  worlds: [2027, 2026, 2025],
  ewc: [2027, 2026, 2025, 2024],
  asiangames: [2026, 2023], // 2022 항저우 AG는 코로나로 2023년 개최 → 연도 선택은 2023(대회명은 2022 유지)
};
// 선택 가능한 연도 = 수기 기준(COMP_EDITIONS: demacia/fst 등 특수 2025) + 생성된 과거 데이터의 모든 연도.
const editionYears = (key) => {
  const years = new Set(COMP_EDITIONS[key] || [CURRENT_YEAR]);
  for (const y of Object.keys(PAST_STANDINGS)) if (PAST_STANDINGS[y]?.[key]) years.add(Number(y));
  return [...years].sort((a, b) => b - a);
};
// 과거 연도 결과: `${key}|${year}` → { finalResult: { champion, runnerUp, standings:[{rank,team,note}] } }
// 여기에 항목을 추가하면 해당 연도 선택 시 ResultView 로 최종 순위가 자동 표시된다.
// 예) 'worlds|2025': { finalResult: { champion: 'T1', runnerUp: 'BLG', standings: [{ rank: 1, team: 'T1' }] } },
// 과거 연도 전체 데이터(순위표·대진·최종순위) — lolPastEditions.json(API로 생성).
// 연도 → 리그 → (서브탭 있으면) 서브탭별 데이터 / (없으면) 단일 데이터.
const PAST_STANDINGS = pastEditionsData.standings || {};
// 2027 LPL — 발표된 진행 방식만으로 만든 빈 대진(팀·일정 미발표라 전부 TBD). 출처: LPL 발표 화면 정리(에펨코리아 2026-12-04)
// shortcut: 대진 짝·잔류전 방식은 미발표라 슬롯만 표시, 일정·배정이 나오면 실제 대진으로 교체
const tbd27 = (seed) => ({ seed, label: 'TBD' });
const m27 = (title, a, b, startRow) => ({ title, a: tbd27(a), b: tbd27(b), startRow });
// 영상 예시 권역 팀(나머지 팀 권역은 추후 확정)
const LPL27_HOME = { 베이징: 'JDG', 상하이: 'IG', 쑤저우: 'LNG', 시안: 'WE' };
const LPL27_CUP = {
  name: '리그컵 · LPL 팀 + 도시영웅쟁패전 진출팀 · 4개 권역 그룹(베이징·상하이·쑤저우·시안) 홈 경기장 조별 풀리그, 조 1·2위 진출 → 8강 권역 교차 홈·어웨이 → 4강부터 더블 엘리', upcoming: true,
  regLabel: '그룹 스테이지', parallelGroups: true,
  // 경기 전 → 전원 공동 1위(0-0). shortcut: 참가 16팀(조당 4팀) 가정, 조 편성 발표 시 실제 팀으로 교체
  rows: ['베이징', '상하이', '쑤저우', '시안'].flatMap((g) => [LPL27_HOME[g], 'TBD', 'TBD', 'TBD'].map((team) => ({ rank: 1, team, w: 0, l: 0, group: `${g} 그룹` }))),
  brackets: [
    { label: '8강', bracket: { totalRows: 8, rounds: [{ title: '홈·어웨이 2경기 세트 합산 (동점 시 블라인드 픽 단판)', matches: [['상하이 1위', '쑤저우 2위'], ['베이징 1위', '시안 2위'], ['쑤저우 1위', '베이징 2위'], ['시안 1위', '상하이 2위']].map(([a, b], i) => m27('8강', a, b, i * 2)) }], connectors: [] } },
    { label: '4강 이후', bracket: { totalRows: 4, rounds: [
      { title: '승자조 4강', matches: [m27('M1', '8강 승자', '8강 승자', 0), m27('M2', '8강 승자', '8강 승자', 2)] },
      { title: '', matches: [m27('M4 승자조 결승', 'M1 승자', 'M2 승자', 1), m27('M3 패자조 1R', 'M1 패자', 'M2 패자', 3)] },
      { title: '', matches: [m27('M5 패자조 결승', 'M4 패자', 'M3 승자', 3)] },
      { title: '', matches: [m27('결승 (은룡봉망 트로피)', 'M4 승자', 'M5 승자', 1)] },
    ], connectors: [[0, 0, 'mid', 1, 0, 'a'], [0, 1, 'mid', 1, 0, 'b'], [1, 1, 'mid', 2, 0, 'b'], [1, 0, 'mid', 3, 0, 'a'], [2, 0, 'mid', 3, 0, 'b']] } },
  ],
};
// 정규시즌 → 1·2위 등봉조 · 3·4위 풍기조 · 5·6위 기사조 순위결정전(落位赛) → 플레이오프 (fmkorea 글 이미지 기준)
// 스프링 조: 베이징·상하이 / 쑤저우·시안, 서머는 조 재편성: 베이징·쑤저우 / 상하이·시안 (LPL 공식 영상)
const lpl27League = (season, relegation, groups = relegation ? ['베이징·상하이 조', '쑤저우·시안 조'] : ['베이징·쑤저우 조', '상하이·시안 조']) => ({
  name: `${season} · 권역을 2개 조(${groups.join(' / ')})로 묶어 조별 싱글 라운드로빈 → 등봉조·풍기조·기사조 순위결정전 → 더블 엘리 플레이오프${relegation ? ' · 결승 진출 2팀 MSI 진출 · 나머지 10팀 순위대로 배정 · 두 조 최하위는 열반조(附加赛) 잔류전' : ' · 두 조 최하위 직행 탈락'} · 리그컵과 같은 팀·권역`, upcoming: true,
  regLabel: '정규시즌', parallelGroups: true,
  // 경기 전 → 전원 공동 1위(0-0). shortcut: 조당 8팀 가정, 팀 확정 시 교체
  rows: groups.flatMap((g) => [...Object.entries(LPL27_HOME).filter(([c]) => g.includes(c)).map(([, t]) => t), ...Array(6).fill('TBD')].map((team) => ({ rank: 1, team, w: 0, l: 0, group: g }))),
  brackets: [
    { label: '순위결정전', bracket: { totalRows: 6, rounds: [{ title: '등봉조 1·2위 승자조 2R · 3·4위 1R | 풍기조 1·2위 승자조 1R · 3·4위 패자조 | 기사조 1·2위 패자조 · 3·4위 탈락', matches: [m27('등봉조', '정규 1·2위', '정규 1·2위', 0), m27('풍기조', '정규 3·4위', '정규 3·4위', 2), m27('기사조', '정규 5·6위', '정규 5·6위', 4)] }], connectors: [] } },
    { label: '승자조', bracket: { totalRows: 4, rounds: [
      { title: '승자조 1R', matches: [m27('M1', '등봉조 4위', '풍기조 1위', 0), m27('M2', '등봉조 3위', '풍기조 2위', 2)] },
      { title: '승자조 2R', matches: [m27('M5', '등봉조 1위', 'M1 승자', 0), m27('M6', '등봉조 2위', 'M2 승자', 2)] },
      { title: '승자조 결승', matches: [m27('M11', 'M5 승자', 'M6 승자', 1)] },
    ], connectors: [[0, 0, 'mid', 1, 0, 'b'], [0, 1, 'mid', 1, 1, 'b'], [1, 0, 'mid', 2, 0, 'a'], [1, 1, 'mid', 2, 0, 'b']] } },
    { label: '패자조 · 결승', bracket: { totalRows: 4, rounds: [
      { title: '패자조 1R', matches: [m27('M3', '풍기조 4위', '기사조 1위', 0), m27('M4', '풍기조 3위', '기사조 2위', 2)] },
      { title: '패자조 2R', matches: [m27('M7', 'M1 패자', 'M3 승자', 0), m27('M8', 'M2 패자', 'M4 승자', 2)] },
      { title: '패자조 3R', matches: [m27('M9', 'M6 패자', 'M7 승자', 0), m27('M10', 'M5 패자', 'M8 승자', 2)] },
      { title: '패자조 준결승', matches: [m27('M12', 'M9 승자', 'M10 승자', 1)] },
      { title: '패자조 결승', matches: [m27('M13', 'M11 패자', 'M12 승자', 1)] },
      { title: '최종 결승', matches: [m27('결승', 'M11 승자', 'M13 승자', 1)] },
    ], connectors: [[0, 0, 'mid', 1, 0, 'b'], [0, 1, 'mid', 1, 1, 'b'], [1, 0, 'mid', 2, 0, 'b'], [1, 1, 'mid', 2, 1, 'b'], [2, 0, 'mid', 3, 0, 'a'], [2, 1, 'mid', 3, 0, 'b'], [3, 0, 'mid', 4, 0, 'b'], [4, 0, 'mid', 5, 0, 'b']] } },
  ],
});
(PAST_STANDINGS['2027'] ??= {}).lpl ??= { 리그컵: LPL27_CUP, 스프링: lpl27League('스프링', true),
  // 스프링과 서머 사이 열반조(잔류전) — 4팀, 1·2위 서머 정규시즌 잔류 · 3·4위 서머 참가 자격 상실
  잔류전: { name: '열반조 · 스프링 두 조 최하위 2팀 + 도시영웅쟁패전 도전자 2팀 → 1·2위 서머 잔류 · 3·4위 서머 참가 자격 상실', upcoming: true,
    brackets: [{ label: '열반조', bracket: { totalRows: 4, rounds: [{ title: '4팀 · 세부 방식 미발표', matches: [m27('열반조', '베이징·상하이 조 최하위', '도시영웅쟁패전 도전자 1', 0), m27('열반조', '쑤저우·시안 조 최하위', '도시영웅쟁패전 도전자 2', 2)] }], connectors: [] } }] },
  서머: lpl27League('서머', false) };
// 2027 LCK — 2026과 같은 방식, 정규시즌만 2025처럼 5R(1·2R → Road to MSI → 그룹 분할 3~5R). 대진 틀은 2026 실제 대진(lolStandings) 재사용.
//   팀은 TPR 예측: 정규 순위 = TPR 순, 각 경기 승자 = TPR 높은 팀. 대진 칸 이름('UB R1 승자' 등)을 경기 제목 앞부분과 맞춰 순서대로 채움.
// shortcut: LCK CUP 조 편성(드래프트)은 예측하지 않고 TBD, 조 편성 발표 후 rows에 넣을 것
const TPR27 = Object.fromEntries(tprData.teams.filter((t) => t.league === 'LCK').map((t) => [t.short, t.tpr]));
const lck26 = officialStandings.standings.lck;
// R = 팀 short → 레이팅(TPR 또는 GPR). 리그 탭 GPR ⇄ TPR 전환(?rank=tpr)에 따라 둘 중 하나로 만든 데이터를 씀.
const buildLck27 = (R) => {
  const order = Object.keys(TPR27).sort((a, b) => (R[b] ?? 0) - (R[a] ?? 0));
  const pickHi = (a, b) => ((R[a] ?? 0) >= (R[b] ?? 0) ? a : b);
  const predictBracket27 = (br, seedTeam, pick = pickHi) => {
    const q = {}; // '경기 제목 승자/패자' → 결과 팀 대기열
    const take = (seed) => {
      const m = /^(.*) (승자|패자)$/.exec(seed || '');
      const k = m && Object.keys(q).find((t) => t.startsWith(m[1] === '결승 진출전' ? 'Lower Finals' : m[1]) && q[t][m[2]]?.length);
      return k ? q[k][m[2]].shift() : seedTeam(seed);
    };
    const slot = (seed, short) => (short ? { seed, short, rating: R[short] } : { seed, label: 'TBD' });
    return { ...br, rounds: br.rounds.map((r) => ({ ...r, matches: r.matches.map((m) => {
      const a = take(m.a.seed), b = take(m.b.seed);
      if (a && b) { const w = pick(a, b), l = w === a ? b : a; const e = (q[m.title] ??= { 승자: [], 패자: [] }); e.승자.push(w); e.패자.push(l); }
      return { title: m.title, startRow: m.startRow, a: slot(m.a.seed, a), b: slot(m.b.seed, b) };
    }) })) };
  };
  // 2026 LCK CUP 플레이-인은 칸 위치(startRow)가 없어 옛 디자인으로 그려짐 → 플레이오프와 같은 격자형이 되도록 위치 지정
  const cupPin = { ...lck26['LCK CUP'].playin, totalRows: 4, rounds: lck26['LCK CUP'].playin.rounds.map((r, ri) => ({ ...r, matches: r.matches.map((m, mi) => ({ ...m, startRow: ri === 2 ? 1 : mi * 2 })) })) };
  const seed = (s) => { const m = /^(레전드|라이즈) (\d)위$/.exec(s || ''); return m ? order[(m[1] === '라이즈' ? 5 : 0) + +m[2] - 1] : null; };
  const pin = predictBracket27(lck26.LCK.playin, seed);
  const piq = [pin.rounds[0].matches[0], pin.rounds.at(-1).matches[0]].map(({ a, b }) => (a.short && b.short ? ((R[a.short] ?? 0) >= (R[b.short] ?? 0) ? a.short : b.short) : null)); // 플레이-인 진출 = 1라운드·파이널 라운드 승자
  return {
    'LCK CUP': {
      name: 'LCK CUP 2027 · 10팀 · 2개조 그룹 스테이지 → 플레이-인 → 플레이오프', upcoming: true, parallelGroups: true, regLabel: '그룹 스테이지',
      rows: ['바론 그룹', '장로 그룹'].flatMap((group) => [1, 2, 3, 4, 5].map((rank) => ({ rank, team: 'TBD', group }))),
      brackets: [{ label: '플레이-인', bracket: predictBracket27(cupPin, () => null) }, { label: '플레이오프', bracket: predictBracket27(lck26['LCK CUP'].playoffs, () => null) }],
    },
    'Road to MSI': {
      // 진출 6팀은 정규시즌 1·2R 결과로 정해짐 → 경기 전엔 대진을 채우지 않음(LCK CUP과 같게 TBD)
      name: '2027 스플릿 2 · 정규시즌 1·2R 상위 6팀 Road to MSI(Bo5)', upcoming: true,
      brackets: [{ label: 'Road to MSI', bracket: predictBracket27(lck26['Road to MSI'].bracket, () => null) }],
    },
    LCK: (() => {
      // 2026과 같은 단계(정규시즌 → 플레이-인 → 플레이오프 → 최종 순위). 정규시즌 표는 1·2R(18경기) 종료 전엔 10팀 한 표,
      // 모든 팀이 18경기 이상이면 순위대로 레전드(1~5위)·라이즈(6~10위)로 자동 분할돼 3~5R 표가 됨.
      // shortcut: 예측 데이터라 승패가 없어 지금은 항상 한 표, 2027 실제 결과가 rows(w·l)에 들어오면 자동 분할
      // 예측: 1·2R(더블 라운드로빈 Bo3) 몬테카를로 — 상위 6팀 Road to MSI, 상위 5팀 레전드 그룹. 아직 경기 전이라 순위는 모두 1위
      // 예측: 시즌 전체 몬테카를로 — 1·2R(더블 라운드로빈 Bo3) → 레전드·라이즈 각 조 3~5R(트리플 라운드로빈 Bo3, 누적 승수) → 플레이-인·플레이오프(Bo5)
      // shortcut: Worlds = 플레이오프 최종 3위까지(MSI 성적 슬롯 미반영), 데마시아컵 제외 — 2027 배정 발표 시 수정
      const N = 10000, KEYS = ['msi', 'legend', 'piPlus', 'po', 'worlds', 'champ'];
      const cnt = Object.fromEntries(order.map((t) => [t, Object.fromEntries(KEYS.map((k) => [k, 0]))]));
      const bo3 = (a, b) => { const g = bracketGameProb(R[a] ?? 0, R[b] ?? 0); return Math.random() < g * g * (3 - 2 * g) ? a : b; };
      const bo5 = (a, b) => (Math.random() < bracketBo5Prob(bracketGameProb(R[a] ?? 0, R[b] ?? 0)) ? a : b);
      const rr = (ts, W, k) => { for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) for (let r = 0; r < k; r++) W[bo3(ts[i], ts[j])]++; };
      const elimOrder = (brs) => { const ms = brs.flatMap((b) => b.rounds.flatMap((r) => r.matches)), out = []; ms.forEach((m, i) => { for (const t of [m.a.short, m.b.short].sort((x, y) => (R[x] ?? 0) - (R[y] ?? 0))) if (t && !ms.slice(i + 1).some((n) => n.a.short === t || n.b.short === t)) out.push(t); }); return out.reverse(); };
      for (let n = 0; n < N; n++) {
        const W = Object.fromEntries(order.map((t) => [t, Math.random() * 1e-3])); // 동률은 무작위
        const byW = (ts) => ts.slice().sort((a, b) => W[b] - W[a]);
        rr(order, W, 2);
        const s12 = byW(order); const L = s12.slice(0, 5), Rz = s12.slice(5);
        s12.forEach((t, i) => { if (i < 6) cnt[t].msi++; if (i < 5) cnt[t].legend++; });
        rr(L, W, 3); rr(Rz, W, 3);
        const fl = [...byW(L), ...byW(Rz)];
        const sd = (x) => { const m = /^(레전드|라이즈) (\d)위$/.exec(x || ''); return m ? fl[(m[1] === '라이즈' ? 5 : 0) + +m[2] - 1] : null; };
        const wins = []; const pi = predictBracket27(lck26.LCK.playin, sd, (a, b) => { const w = bo5(a, b); wins.push(w); return w; });
        const pq = [wins[0], wins.at(-1)]; // 플레이-인 진출 = 1라운드 첫 경기·파이널 라운드 승자
        const p = predictBracket27(lck26.LCK.playoffs, (x) => (x === '플레이-인 진출' ? pq.shift() : sd(x)), bo5);
        fl.slice(0, 8).forEach((t) => cnt[t].piPlus++);
        new Set(p.rounds.flatMap((r) => r.matches.flatMap((m) => [m.a.short, m.b.short])).filter(Boolean)).forEach((t) => cnt[t].po++);
        const fo = elimOrder([p]); fo.slice(0, 3).forEach((t) => cnt[t].worlds++); cnt[fo[0]].champ++;
      }
      // 대회 시작 전 표시 순서 = 2026 LCK 최종 순위(없는 팀은 뒤에 TPR 순)
      const last = lck26.LCK.finalStandings.map((f) => f.team), li = (t) => (last.includes(t) ? last.indexOf(t) : 99);
      const reg = order.slice().sort((a, b) => li(a) - li(b)).map((team) => ({ rank: 1, team, prob: Object.fromEntries(KEYS.map((k) => [k, (cnt[team][k] / N) * 100])) }));
      const split = reg.every((r) => (r.w || 0) + (r.l || 0) >= 18);
      const rows = split
        ? reg.map((r, i) => ({ ...r, rank: (i % 5) + 1, group: i < 5 ? '레전드 그룹' : '라이즈 그룹', remark: ['플레이오프 2R', '플레이오프 2R', '플레이오프 1R', '플레이오프 1R', '플레이-인', '플레이-인', '플레이-인', '플레이-인', '탈락', '탈락'][i] }))
        : reg;
      const po = predictBracket27(lck26.LCK.playoffs, (s) => (s === '플레이-인 진출' ? piq.shift() : seed(s)));
      // 최종 순위: 플레이오프·플레이-인에서 늦게 탈락할수록 위, 나머지는 정규시즌 순
      const ms = [pin, po].flatMap((b) => b.rounds.flatMap((r) => r.matches));
      const out = [];
      ms.forEach((m, i) => { for (const t of [m.a.short, m.b.short].sort((x, y) => (R[x] ?? 0) - (R[y] ?? 0))) if (t && !ms.slice(i + 1).some((n) => n.a.short === t || n.b.short === t)) out.push(t); });
      const fin = [...new Set([...out.reverse(), ...order])].map((team, i) => ({ rank: i + 1, team, note: ['우승', '준우승', '3위'][i] || '' }));
      return {
        name: '2027 · 정규시즌 1·2R(Bo3) → 레전드·라이즈 그룹 분할 → 정규시즌 3~5R(Bo3) → 플레이-인 → 플레이오프(Bo5) · 예측', upcoming: true, predicted: true, regLabel: '정규시즌',
        rows, parallelGroups: split, probCols: split ? null : { extra: [['msi', 'Road to MSI'], ['legend', '레전드 그룹'], ['piPlus', 'PI+'], ['po', 'PO 진출'], ['worlds', 'Worlds 진출'], ['champ', '우승']] },
        // 플레이-인·플레이오프 대진은 정규시즌(3~5R) 순위 확정 전까지 빈 칸(TBD). shortcut: 확정 판단은 그룹 분할 여부로 대신, 실제 결과 입력 시 순위 확정 기준으로 교체
        brackets: [{ label: '플레이-인', bracket: split ? pin : predictBracket27(lck26.LCK.playin, () => null) }, { label: '플레이오프', bracket: split ? po : predictBracket27(lck26.LCK.playoffs, () => null) }],
        finalStandings: split ? fin : undefined,
      };
    })(),
  };
};
const LCK27 = { tpr: buildLck27(TPR27), gpr: buildLck27(gprScoreByShort) };
(PAST_STANDINGS['2027'] ??= {}).lck ??= LCK27.gpr;
// 리그별 기본 연도 탭(없으면 CURRENT_YEAR)
const DEFAULT_YEAR = { lpl: 2027 };
const PAST_SUBTABS = pastEditionsData.subtabs || {};
(PAST_SUBTABS['2027'] ??= {}).lpl ??= ['리그컵', '스프링', '잔류전', '서머'];
PAST_SUBTABS['2027'].lck ??= ['LCK CUP', 'LCK', 'Road to MSI']; // 2025 표기 순서와 같게
// 2027 LEC 윈터 — 10팀 싱글 라운드로빈(전 경기 Bo3) → 상위 6팀 더블 엘리 플레이오프(전 경기 Bo5). 라운드로빈은 순위표 + 하단 접이식 일정(Leaguepedia MatchSchedule, KST)
const LEC27_WINTER = `2027-01-15 16:00 VIT GX|2027-01-15 18:15 MKOI KC|2027-01-16 16:00 SHFT NAVI|2027-01-16 18:15 G2 TH|2027-01-17 16:00 GX SK|2027-01-17 18:15 KC FNC|2027-01-18 16:00 TH SHFT|2027-01-18 18:15 FNC MKOI|2027-01-21 16:00 SHFT SK|2027-01-21 18:15 NAVI GX|2027-01-22 16:00 VIT FNC|2027-01-22 18:15 SK KC|2027-01-23 16:00 GX G2|2027-01-23 18:15 TH MKOI|2027-01-24 13:00 SK NAVI|2027-01-24 15:15 FNC SHFT|2027-01-24 17:30 MKOI VIT|2027-01-25 16:00 G2 SHFT|2027-01-25 18:15 KC TH|2027-01-28 16:00 VIT G2|2027-01-28 18:15 FNC TH|2027-01-29 16:00 SHFT VIT|2027-01-29 18:15 GX MKOI|2027-01-30 16:00 SK FNC|2027-01-30 18:15 NAVI KC|2027-01-31 13:00 GX SHFT|2027-01-31 15:15 MKOI NAVI|2027-01-31 17:30 G2 FNC|2027-02-01 16:00 TH SK|2027-02-01 18:15 KC GX|2027-02-04 16:00 SK MKOI|2027-02-04 18:15 FNC NAVI|2027-02-05 16:00 VIT TH|2027-02-05 18:15 G2 SK|2027-02-06 16:00 SHFT MKOI|2027-02-06 18:15 TH GX|2027-02-07 13:00 SK VIT|2027-02-07 15:15 GX FNC|2027-02-07 17:30 MKOI G2|2027-02-08 16:00 KC SHFT|2027-02-08 18:15 NAVI TH|2027-02-20 16:00 G2 NAVI|2027-02-20 18:15 VIT KC|2027-02-21 16:00 NAVI VIT|2027-02-21 18:15 KC G2`
  .split('|').map((x) => { const [d, t, a, b] = x.split(' '); const k = new Date(`${d}T${t}:00Z`); k.setUTCHours(k.getUTCHours() + 9); return { at: +k, day: `${k.getUTCMonth() + 1}/${k.getUTCDate()} (${'일월화수목금토'[k.getUTCDay()]})`, time: k.toISOString().slice(11, 16), a, b }; })
  .sort((x, y) => x.at - y.at);
console.assert(LEC27_WINTER.length === 45, 'LEC 2027 윈터 45경기');
// lolPastEditions(API 생성)의 2027 LEC는 빈 틀이 '종료'로 잡혀 덮어씀
// 플레이오프: Leaguepedia 형식(1~4위 승자조, 5·6위 패자조 시작, 전 경기 Bo5)
// shortcut: 승자조 1R 짝(1v4·2v3)과 패자조 배정은 미발표라 시드순 가정 — 발표되면 교체
const LEC27_PO = { totalRows: 6, rounds: [
  { title: '승자조 1R', matches: [m27('M1 승자조 1R', '1위', '4위', 0), m27('M2 승자조 1R', '2위', '3위', 2)] },
  { title: '', matches: [m27('M3 승자조 결승', 'M1 승자', 'M2 승자', 1), m27('M4 패자조 1R', '5위', 'M2 패자', 3), m27('M5 패자조 1R', '6위', 'M1 패자', 5)] },
  { title: '', matches: [m27('M6 패자조 2R', 'M4 승자', 'M5 승자', 4)] },
  { title: '', matches: [m27('M7 패자조 결승', 'M3 패자', 'M6 승자', 3)] },
  { title: '', matches: [m27('결승', 'M3 승자', 'M7 승자', 2)] },
], connectors: [[0, 0, 'mid', 1, 0, 'a'], [0, 1, 'mid', 1, 0, 'b'], [1, 1, 'mid', 2, 0, 'a'], [1, 2, 'mid', 2, 0, 'b'], [2, 0, 'mid', 3, 0, 'b'], [1, 0, 'mid', 4, 0, 'a'], [3, 0, 'mid', 4, 0, 'b']] };
const LEC27_TEAMS = ['FNC', 'G2', 'GX', 'KC', 'MKOI', 'NAVI', 'SHFT', 'SK', 'TH', 'VIT'].map((team) => ({ rank: 1, team, w: 0, l: 0, gw: 0, gl: 0 }));
(PAST_STANDINGS['2027'] ??= {}).lec = {
  Winter: { name: '윈터 · 10팀 싱글 라운드로빈(Bo3) → 상위 6팀 더블 엘리미네이션 플레이오프(1~4위 승자조·5·6위 패자조 시작, Bo5)', upcoming: true,
    regLabel: '정규시즌', rows: LEC27_TEAMS, schedule: LEC27_WINTER, brackets: [{ label: '플레이오프', bracket: LEC27_PO }] },
  // shortcut: 스프링·서머 형식 미발표 — 발표되면 형식·대진 추가
  Spring: { name: '스프링 · 형식 미발표', upcoming: true, regLabel: '정규시즌', rows: LEC27_TEAMS, brackets: [] },
  Summer: { name: '서머 · 형식 미발표', upcoming: true, regLabel: '정규시즌', rows: LEC27_TEAMS, brackets: [] },
};
PAST_SUBTABS['2027'].lec = ['Winter', 'Spring', 'Summer'];
// 2027 CBLOL 컵 — 8팀 싱글 라운드로빈(Bo1) → 플레이-인. 일정: Leaguepedia MatchSchedule(UTC→KST)
// 플레이-인·플레이오프: Leaguepedia 형식. shortcut: 승자조 1R 짝(3위v6시드·4위v5시드)·2R 배정과 패자조 구성은 미발표라 가정 — 발표되면 교체
const CBLOL27_PI = { totalRows: 4, rounds: [
  { title: '플레이-인 (Bo3)', matches: [m27('5시드 결정전', '5위', '6위', 0), m27('1R', '7위', '8위', 2)] },
  { title: '', matches: [m27('라스트 찬스 (Bo5)', '5시드 결정전 패자', '1R 승자', 1)] },
], connectors: [[0, 0, 'mid', 1, 0, 'a'], [0, 1, 'mid', 1, 0, 'b']] };
const CBLOL27_PO = { totalRows: 6, rounds: [
  { title: '승자조 1R (Bo3)', matches: [m27('A', '3위', '6시드', 0), m27('B', '4위', '5시드', 2)] },
  { title: '승자조 2R (Bo3)', matches: [m27('C', '1위', 'B 승자', 0), m27('D', '2위', 'A 승자', 2), m27('E 패자조 1R', 'A 패자', 'B 패자', 4)] },
  { title: '', matches: [m27('F 승자조 결승', 'C 승자', 'D 승자', 1), m27('G 패자조 1R', 'C 패자', 'D 패자', 3)] },
  { title: '', matches: [m27('H 패자조 2R', 'E 승자', 'G 승자', 4)] },
  { title: '', matches: [m27('I 패자조 결승', 'F 패자', 'H 승자', 3)] },
  { title: '', matches: [m27('결승', 'F 승자', 'I 승자', 2)] },
], connectors: [[0, 0, 'mid', 1, 1, 'b'], [0, 1, 'mid', 1, 0, 'b'], [1, 0, 'mid', 2, 0, 'a'], [1, 1, 'mid', 2, 0, 'b'], [1, 2, 'mid', 3, 0, 'a'], [2, 1, 'mid', 3, 0, 'b'], [3, 0, 'mid', 4, 0, 'b'], [2, 0, 'mid', 5, 0, 'a'], [4, 0, 'mid', 5, 0, 'b']] };
const CBLOL27_CUP = `2027-01-23 16:00 LOS FUR|2027-01-23 17:00 KBM PAIN|2027-01-23 18:00 FX KEYD|2027-01-23 19:00 LOUD PAIN|2027-01-23 20:00 RED KEYD|2027-01-24 16:00 FUR LOUD|2027-01-24 17:00 PAIN FX|2027-01-24 18:00 LOUD RED|2027-01-24 19:00 KEYD LOS|2027-01-24 20:00 FX KBM|2027-01-30 16:00 PAIN KEYD|2027-01-30 17:00 RED FUR|2027-01-30 18:00 KBM LOUD|2027-01-30 19:00 LOS RED|2027-01-30 20:00 FUR FX|2027-01-31 16:00 RED KBM|2027-01-31 17:00 KEYD FUR|2027-01-31 18:00 KBM LOS|2027-01-31 19:00 LOUD FX|2027-01-31 20:00 LOS PAIN|2027-02-06 16:00 KEYD LOUD|2027-02-06 17:00 FX LOS|2027-02-06 18:00 PAIN RED|2027-02-06 19:00 FUR KBM|2027-02-07 16:00 RED FX|2027-02-07 17:00 LOUD LOS|2027-02-07 18:00 PAIN FUR|2027-02-07 19:00 KBM KEYD`
  .split('|').map((x) => { const [d, t, a, b] = x.split(' '); const k = new Date(`${d}T${t}:00Z`); k.setUTCHours(k.getUTCHours() + 9); return { at: +k, day: `${k.getUTCMonth() + 1}/${k.getUTCDate()} (${'일월화수목금토'[k.getUTCDay()]})`, time: k.toISOString().slice(11, 16), a, b }; });
console.assert(CBLOL27_CUP.length === 28, 'CBLOL 2027 컵 28경기');
PAST_STANDINGS['2027'].cblol = {
  Cup: { name: '컵 · 8팀 싱글 라운드로빈(Bo1) → 5~8위 플레이-인(Bo3·Bo5) → 6팀 더블 엘리미네이션 플레이오프(상위 2팀 승자조 2R 시작, 승자조 1·2R Bo3, 나머지 Bo5)', upcoming: true, regLabel: '정규시즌',
    rows: ['FX', 'FUR', 'KBM', 'KEYD', 'LOS', 'LOUD', 'PAIN', 'RED'].map((team) => ({ rank: 1, team, w: 0, l: 0, gw: 0, gl: 0 })), schedule: CBLOL27_CUP, brackets: [{ label: '플레이-인', bracket: CBLOL27_PI }, { label: '플레이오프', bracket: CBLOL27_PO }] },
};
PAST_SUBTABS['2027'].cblol = ['Cup'];
// 과거 연도의 리그 서브탭 목록(없으면 단일 대회).
// 대회 선택형(예: 2024 LCP=PCS/VCS)은 이벤트별 서브탭 목록({ev:[...]}) → 선택된 이벤트 기준.
const pastSubTabs = (key, year, ev) => {
  const v = PAST_SUBTABS[String(year)]?.[key];
  if (v && !Array.isArray(v)) return (ev && v[ev]) || null;
  return v || null;
};
// 과거 연도의 리그 데이터 해석. 서브탭이 있으면 sub별, 없으면 단일.
const resolvePastData = (key, sub, year, ev) => {
  const lg = PAST_STANDINGS[String(year)]?.[key];
  if (!lg) return null;
  const base = (ev && lg[ev]) ? lg[ev] : lg; // 대회 선택(이벤트) → 해당 이벤트 데이터
  return sub ? base[sub] : base;
};
// 연도 옆 '대회 선택'(통합/분리 시 사용) — DCGI 2025는 통합 전 ASI / Demacia Cup 두 대회.
// 세부 대회 탭 버튼 약칭 (헤더 등 다른 곳은 정식 명칭 유지)
const SUB_TAB_LABEL = { 'Mid-Season Showdown': 'MSS' };
const YEAR_SUBEVENTS = { 'demacia|2025': ['Demacia Cup', 'ASI'], 'lcp|2024': ['PCS', 'LCO', 'LJL', 'VCS'], 'lcp|2023': ['PCS', 'LCO', 'LJL', 'VCS'], 'lcp|2022': ['PCS', 'LCO', 'LJL', 'VCS'], 'lcp|2021': ['PCS', 'LCO', 'LJL', 'VCS'] };
// 세부 대회 선택 시 헤더에 표기할 대회 정식 명칭
const SUBEVENT_NAMES = { ASI: 'Asia Invitational', 'Demacia Cup': 'Demacia Cup' };

// 연도 선택 드롭다운 — 네이티브 select는 항목이 많으면 브라우저가 위로 펼쳐서, 항상 아래로 펼치는 커스텀 구현.
// 연도·세부 대회 선택에 공용 사용(ariaLabel로 구분).
export const YearDropdown = ({ years, value, onChange, ariaLabel = '대회 연도 선택' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);
  return (
    <div className="relative ml-1" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-sm font-black bg-white/10 border border-white/20 text-white hover:border-white/40 focus:outline-none focus:border-[#C8963E] cursor-pointer"
      >
        {value}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute top-full left-0 mt-1 z-50 max-h-64 overflow-y-auto rounded-lg border border-white/20 bg-[#1e2328] shadow-xl msi-scroll"
        >
          {years.map((y) => (
            <button
              key={y}
              type="button"
              role="option"
              aria-selected={y === value}
              onClick={() => { onChange(y); setOpen(false); }}
              className={`block w-full text-left px-4 py-1.5 text-sm font-black whitespace-nowrap ${
                y === value ? 'bg-[#C8963E] text-[#1e2328]' : 'text-white hover:bg-white/10'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// 지역 GPR 점수 내림차순 (국내리그 탭·지역 점수 그래프 공용)
const REGIONS_BY_SCORE = [...gpr.regions].sort((a, b) => b.score - a.score);
const REGION_RANK = Object.fromEntries(REGIONS_BY_SCORE.map((r, i) => [r.key.toLowerCase(), i]));
// 국내리그 탭만 지역 점수 순으로, 국제대회 탭은 제자리
const sortLeagues = (cs) => { const lg = cs.filter((c) => c.key in REGION_RANK).sort((x, y) => REGION_RANK[x.key] - REGION_RANK[y.key]); let i = 0; return cs.map((c) => (c.key in REGION_RANK ? lg[i++] : c)); };

const msiPastData = stagesToPastData(officialStandings.standings.msi, String(CURRENT_YEAR));

const PredictionPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rankTpr = searchParams.get('rank') === 'tpr'; // GPR 순위 탭·리그 탭 공용 GPR ⇄ TPR 전환
  const comps = useMemo(() => sortLeagues((rankTpr ? simTpr : sim).competitions), [rankTpr]);
  const tabs = [GPR_TAB, ...comps];
  const validKeys = useMemo(() => [GPR_TAB.key, ...comps.map((c) => c.key)], [comps]);

  // 탭 = URL 경로(/lol/prediction/:tab), 세부 대회 = 쿼리(?sub=) → 새로고침해도 유지
  const { tab } = useParams();
  const navigate = useNavigate();
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedRaw, setSelectedRaw] = useState(null);
  const handleTeamClick = (rawShort) => {
    const short = linkTeam(rawShort); // 과거 코드(TS·TW 등) → 현재 팀
    // 연결된 팀이라도 원래 코드가 다르면(예: TS → TW) 이동하지 않고 선택만 갱신
    if (selectedTeam === short && selectedRaw === rawShort) {
      navigate(`/lol/prediction/team/${short}`);
    } else {
      setSelectedTeam(short);
      setSelectedRaw(rawShort);
    }
  };

  const activeKey = tab && validKeys.includes(tab) ? tab : 'gpr';
  // 알 수 없는 탭 경로는 기본 탭으로 정리
  useEffect(() => {
    if (tab && !validKeys.includes(tab)) navigate('/lol/prediction/gpr', { replace: true });
  }, [tab, validKeys, navigate]);

  const setActiveKey = (key) => navigate(`/lol/prediction/${key}`);

  const isGpr = activeKey === 'gpr';
  const isTpr = isGpr && rankTpr;
  const comp = useMemo(() => comps.find((c) => c.key === activeKey), [comps, activeKey]);
  // 대회 연도(에디션) 선택 — 서브탭/데이터 해석보다 먼저 필요. `?year=` 로 유지(현재 연도는 생략)
  const years = comp ? editionYears(comp.key) : [CURRENT_YEAR];
  const yearParam = Number(searchParams.get('year'));
  // 다음 시즌(2027) 탭에 일정·대진 데이터가 있으면 그 탭이 기본, 없으면(예정 안내뿐) 2026
  const defaultYear = years.includes(CURRENT_YEAR + 1) && PAST_STANDINGS[String(CURRENT_YEAR + 1)]?.[comp?.key] ? CURRENT_YEAR + 1 : years.includes(DEFAULT_YEAR[comp?.key]) ? DEFAULT_YEAR[comp.key] : CURRENT_YEAR;
  const activeYear = years.includes(yearParam) ? yearParam : defaultYear;
  const isCurrentYear = activeYear === CURRENT_YEAR;
  const setActiveYear = (y) =>
    setSearchParams((p) => {
      const n = new URLSearchParams(p);
      if (y === defaultYear) n.delete('year'); else n.set('year', String(y));
      n.delete('sub'); n.delete('stage'); // 연도마다 서브탭 구성이 달라 초기화
      return n;
    }, { replace: true });
  // 연도 옆 '대회 선택'(통합/분리 시 사용) — DCGI 2025 = ASI/Demacia Cup. 지정 케이스에만 노출.
  // 대회 선택 목록 — 수기 지정(YEAR_SUBEVENTS) 또는 이벤트형 서브탭 데이터({CBLOL:[…], LLA:[…]})의 키.
  const subEvents = comp && !isCurrentYear
    ? (YEAR_SUBEVENTS[`${comp.key}|${activeYear}`] || (() => {
      const v = PAST_SUBTABS[String(activeYear)]?.[comp.key];
      return v && !Array.isArray(v) ? Object.keys(v) : null;
    })())
    : null;
  const eventParam = searchParams.get('event');
  const activeEvent = subEvents ? (subEvents.includes(eventParam) ? eventParam : subEvents[0]) : null;
  const setActiveEvent = (e) => setSearchParams((p) => { const n = new URLSearchParams(p); n.set('event', e); return n; }, { replace: true });

  // 서브탭 — 연도별. 현재 연도는 SUBTABS, 과거 연도는 생성된 목록(없으면 단일 대회).
  const subTabs = comp ? (isCurrentYear ? SUBTABS[comp.key] : pastSubTabs(comp.key, activeYear, activeEvent)) : null;
  const subParam = searchParams.get('sub');
  const defaultSub = comp && subTabs ? (isCurrentYear ? (SUBTAB_DEFAULT[comp.key] || subTabs[0]) : subTabs[0]) : null;
  const activeSub = subTabs ? (subParam && subTabs.includes(subParam) ? subParam : defaultSub) : null;
  const setActiveSub = (s) => setSearchParams((p) => { const n = new URLSearchParams(p); n.set('sub', s); n.delete('stage'); return n; }, { replace: true });
  const subUpcoming = !!(comp && activeSub && isCurrentYear && SUB_UPCOMING[comp.key]?.includes(activeSub));
  // 세부 대회별 상태 오버라이드(현재 연도만). 과거 연도는 '종료'.
  // 상태 자동 판정 — 해당 세부대회의 최종 대진(플레이오프 등)에서 우승이 확정되면 '종료'로 자동 전환.
  //   (SUB_STATUS 수기 값보다 우선. 우승 미확정이면 수기 값 사용.)
  const curSubDataForStatus = comp && activeSub && isCurrentYear ? officialStandings.standings[comp.key]?.[activeSub] : null;
  // 선발전(대표 선발전)처럼 finalStandings 없이 qualifier 대진만 있는 경우: 대진 완료 여부로 상태 자동 판정.
  const qMatches = (curSubDataForStatus?.qualifier?.rounds || []).flatMap((r) => r.matches || []);
  const isDecided = (m) => !!(m.a?.win || m.b?.win || m.a?.msi || m.b?.msi || (m.a?.score != null && m.b?.score != null && m.a.score !== m.b.score));
  const qDone = qMatches.length > 0 && qMatches.every(isDecided);
  const qStarted = qMatches.some(isDecided);
  const subAutoFinished = curSubDataForStatus?.finalStandings?.[0]?.note === '우승' || qDone;
  const subAutoStatus = subAutoFinished ? 'finished' : (qStarted ? 'ongoing' : null);
  const subStatus = comp && activeSub && isCurrentYear ? (subAutoStatus || SUB_STATUS[`${comp.key}|${activeSub}`]) : null;
  const st = comp ? (statusMeta[subStatus || comp.status] || statusMeta.upcoming) : null;
  // 서브탭별 상세 헤더 오버라이드(로고·상징색) — 현재 연도만
  const subDetail = comp && activeSub && isCurrentYear ? SUBTAB_DETAIL[`${comp.key}|${activeSub}`] : null;
  // 상세 헤더 로고·상징색: 현재 연도는 서브탭 오버라이드, 과거 연도는 연도별 오버라이드(예: 2025 LTA)
  const pastDetailRaw = comp && !isCurrentYear ? PAST_DETAIL[`${comp.key}|${activeYear}`] : null;
  const pastDetail = pastDetailRaw ? { ...pastDetailRaw, ...(pastDetailRaw.bySub?.[activeSub] || {}) } : null;
  // LJL·LCO의 'PCS PO' 스테이지 선택 시 헤더는 PCS(로고·상징색·대회명)로 표기.
  const pcsPoView = !!(comp?.key === 'lcp' && !isCurrentYear && (activeEvent === 'LJL' || activeEvent === 'LCO') && /^PCS PO/.test(searchParams.get('stage') || ''));
  const eventDetail = comp && !isCurrentYear && activeEvent ? EVENT_DETAIL[`${comp.key}|${activeYear}|${pcsPoView ? 'PCS' : activeEvent}`] : null;
  const headerDetail = subDetail || eventDetail || pastDetail;

  // 과거 연도 전체 데이터(순위표·대진·최종순위). 단일 대회는 sub=null.
  const pastData = comp && !isCurrentYear ? (comp.key === 'lck' && activeYear === 2027 ? LCK27[rankTpr ? 'tpr' : 'gpr'][activeSub] : resolvePastData(comp.key, activeSub, activeYear, activeEvent)) : null; // 2027 LCK 예측은 GPR ⇄ TPR 전환 반영
  const pastFull = !isCurrentYear && !!pastData;
  // 팀 표기 오버라이드: KRX→DRX(명칭·로고), GEN→옛 로고, DNS→DN FREECS 등. + LPL Split 1·2는 BLG→풀네임.
  //   2026(현재)에서 바뀐 최신 브랜딩이 2024 이하 과거 대회로 새어나가지 않도록, 가장 예전 브랜딩(2025 오버라이드)을
  //   2025 이하 모든 과거 연도에 적용한다.
  const pastTeamOverride = (() => {
    if (activeYear > 2025) return undefined;
    const ov = { ...TEAM_OVERRIDE_2025 };
    // 리그피디아 기반 과거 대회(LPL 2013~2019·MSI 2017~2019·Demacia Cup ~2021): 대회 당시 팀명(teamNames). 아래 수기 오버라이드가 우선.
    //   직접 넣은 로고가 없으면 같은 팀명의 lolesports 로고(약칭 기준 대체 로고는 다른 팀일 수 있어 쓰지 않음).
    for (const [c, n] of Object.entries(pastData?.teamNames || {})) ov[c] = { ...(ov[c] || {}), name: n, ...(EXTRA_LOGOS[c] || baseLogoByShort[c] ? {} : { logo: API_LOGO_BY_NAME[n] || NO_LOGO }) };
    if (comp?.key === 'lpl') {
      // BLG: 2024 Summer부터 2025 Split 2까지 'Bilibili Gaming Dreamsmart'.
      if ((activeYear === 2024 && activeSub === 'Summer') || (activeYear === 2025 && (activeSub === 'Split 1' || activeSub === 'Split 2')))
        ov.BLG = { name: 'Bilibili Gaming Dreamsmart' };
      if (activeYear === 2025 && activeSub === 'Split 1') ov.JDG = { name: 'Beijing JDG Intel Esports' };
    }
    // JDG: 2024 LPL Spring까지 'JDG Intel Esports Club', 2024 LPL Summer·선발전은 'JDG Intel Esports'
    //   (2025 Split 1의 'Beijing JDG Intel Esports'와 다름).
    if (activeYear < 2024 || (activeYear === 2024 && comp?.key === 'lpl' && activeSub === 'Spring')) ov.JDG = { name: 'JDG Intel Esports Club' };
    else if (activeYear === 2024) ov.JDG = { name: 'JDG Intel Esports' };
    // EDG: 2024 이하는 'Edward Gaming Hycan'.
    if (activeYear <= 2024) ov.EDG = { name: 'Edward Gaming Hycan' };
    // WBG: 2024 LPL Spring까지 'Weibo Gaming Faw Audi'(2025는 'Weibo Gaming TapTap', TEAM_OVERRIDE_2025).
    if (activeYear < 2024 || (activeYear === 2024 && comp?.key === 'lpl' && activeSub === 'Spring')) ov.WBG = { name: 'Weibo Gaming Faw Audi' };
    // LNG: 2025 LPL Split 1까지 'LNG Ninebot Esports'.
    if (activeYear < 2025 || (activeYear === 2025 && comp?.key === 'lpl' && activeSub === 'Split 1')) ov.LNG = { name: 'LNG Ninebot Esports' };
    // Fluxo: 이름은 2025 시즌부터 Fluxo W7M(2024 이하만 'Fluxo'), 로고는 2025 시즌까지 옛 로고.
    //   2024 이하는 이름 'Fluxo' + 2024 로고, 2025는 2025 로고.
    if (activeYear <= 2024) ov.FX = { name: 'Fluxo', logo: fluxo2024Logo };
    else if (activeYear === 2025) ov.FX = { logo: fluxo2025Logo };
    // TL(TLAW): 2025 Split 1까지 'Team Liquid Honda', 그 이후는 'Team Liquid'(TEAM_OVERRIDE_2025 기본값).
    if (ov.TLAW && (activeYear < 2025 || (activeYear === 2025 && comp?.key === 'lcs' && activeSub === 'Split 1')))
      ov.TLAW = { ...ov.TLAW, name: 'Team Liquid Honda' };
    // PSG: 평소 'PSG Talon'이지만 2025 LCP Kickoff 당시엔 'Talon Esports'(TLN).
    if (comp?.key === 'lcp' && activeYear === 2025 && activeSub === 'Kickoff')
      ov.PSG = { tag: 'TLN', name: 'Talon Esports', logo: talonEsportsLogo };
    // MVK: 2024 이하는 VKE(Vikings Esports), 2025는 MVKE(MGN Vikings Esports). 2026부터 기본 'MVK Esports'.
    if (activeYear <= 2024) ov.MVK = { tag: 'VKE', name: 'Vikings Esports', logo: mvkeLogo };
    else if (activeYear === 2025) ov.MVK = { tag: 'MVKE', name: 'MGN Vikings Esports', logo: mvkeLogo };
    // VCS 2024 이하: Team Secret(TS)·Team Whales(TW) — 2025에 합병해 TSW(클릭 시 TSW로 연결, TEAM_LINK).
    // 2024 Demacia Cup 참가 2군·기타 팀 명칭
    if (comp?.key === 'demacia' && activeYear === 2022) Object.assign(ov, { DYU: { name: "DYU" }, MOJ: { name: "Huya MOJ" }, MAX: { name: "MAX" }, DHM: { name: "Douyu DHM" }, LML: { name: "Huya LML" }, BLI: { name: "Bilibili Live" }, RTL: { name: "Huya RTL" }, LCC: { name: "LCC" }, LYA: { name: "LYA" }, SDX: { name: "Shu Dai Xiong Gaming" }, YM: { name: "Young Miracles" }, EQX: { name: "EQX" }, Q9: { name: "Qing Jiu E-sport Club" }, QSG: { name: "QSG" }, TP: { name: "Team Pinnacle" }, HHH: { name: "HHH" }, V5: { name: "Victory Five" }, TT: { name: "ThunderTalk Gaming" }, AL: { name: "Anyone's Legend" }, RNG: { name: "Royal Never Give Up" }, FPX: { name: "FunPlus Phoenix" } });
    if (comp?.key === 'demacia' && activeYear === 2023) Object.assign(ov, { TT: { name: 'ThunderTalk Gaming' }, AL: { name: "Anyone's Legend" }, WSG: { name: 'WSG' }, RNG: { name: 'Royal Never Give Up' }, MJ: { name: 'MiaoJing' }, RST: { name: 'Huya RST' }, FPX: { name: 'FunPlus Phoenix' }, MAX: { name: 'MAX' }, BUG: { name: 'Huya BUG' }, EQX: { name: 'EQX' }, WSQ: { name: 'WSQ' } });
    if (comp?.key === 'demacia' && activeYear === 2024) Object.assign(ov, { BLGJ: { name: 'Bilibili Gaming Junior' }, SG: { name: 'Super Gaming' }, BLD: { name: 'Blood' }, LGDYT: { name: 'LGD Gaming Young Team' }, FPX: { name: 'FunPlus Phoenix' }, RNG: { name: 'Royal Never Give Up' } });
    // 과거 AG(2022 항저우 등): 국가 코드 → 한국어 국가명(약칭·풀네임 모두) + 국기
    if (comp?.key === 'asiangames') for (const [c, n] of Object.entries(AG_NATION_NAME)) ov[c] = { tag: n, name: n, logo: nationFlag(c) };
    if (activeYear <= 2024) { ov.TS = { ...(ov.TS || {}), name: 'Team Secret' }; ov.TW = { ...(ov.TW || {}), name: 'Team Whales' }; ov.MBE = { ...(ov.MBE || {}), name: 'MGN Blue Esports' }; }
    // EWC의 AL: 2025 이하는 이름 'AL'(로고는 AG.AL 로고 유지), 2026부터 AGAL(AG.AL) — EWC_TEAM_OVERRIDE.
    if (comp?.key === 'ewc' && activeYear <= 2025) ov.AL = { name: 'AL', logo: agalEwcLogo };
    // T1: 2023까지 옛 로고.
    if (activeYear <= 2023) ov.T1 = { logo: t1_2023Logo };
    // EG: 2023 LCS Summer는 'Evil Geniuses LG'.
    if (activeYear === 2023 && comp?.key === 'lcs' && activeSub === 'Summer') ov.EG = { name: 'Evil Geniuses LG' };
    // GX(GIANTX): 2023 이하는 Excel(XL).
    if (activeYear <= 2023) ov.GX = { tag: 'XL', name: 'Excel', logo: excelLogo };
    // PAIN: 2024 이하는 태그 PNG.
    if (activeYear <= 2024) ov.PAIN = { ...(ov.PAIN || {}), tag: 'PNG' };
    // RGE(Rogue): 2023 시즌은 KOI(KOI).
    if (activeYear === 2023) ov.RGE = { tag: 'KOI', name: 'KOI', logo: koi2023Logo };
    // BLG: 2023 이하는 'Bilibili Gaming Pingan Bank'.
    if (activeYear <= 2023) ov.BLG = { name: 'Bilibili Gaming Pingan Bank' };
    // BRO: 2024 LCK Spring까지 옛 OK BRION 로고(이름은 TEAM_OVERRIDE_2025 유지).
    if (activeYear < 2024 || (activeYear === 2024 && comp?.key === 'lck' && activeSub === 'Spring')) ov.BRO = { ...ov.BRO, logo: brionOk2024SpringLogo };
    // BFX: 2023까지 Liiv SANDBOX(LSB), 2024 Spring은 FearX(FOX), 2024 Summer는 BNK FearX(FOX), 2025부터 기본 BNK FEARX.
    if (activeYear <= 2023) ov.BFX = { tag: 'LSB', name: 'Liiv SANDBOX', logo: liivSandboxLogo };
    if (activeYear < 2021 || (activeYear === 2021 && activeSub === 'Spring')) ov.KT = { ...ov.KT, logo: ktRolster2021Logo }; // 2021 Spring까지 옛 KT 로고
    if (activeYear === 2021 && activeSub === 'Spring') ov.BFX = { ...ov.BFX, logo: liivSandboxOldLogo }; // 2021 Spring은 옛 LSB 로고
    else if (activeYear === 2024 && activeSub === 'Spring') ov.BFX = { tag: 'FOX', name: 'FearX', logo: fearxLogo };
    // 2024 KeSPA CUP(12월, Worlds 이후)도 Summer 당시 팀명(BNK FearX)으로 표기.
    else if (activeYear === 2024 && (activeSub === 'Summer' || activeSub === '선발전' || activeSub === 'KeSPA CUP')) ov.BFX = { tag: 'FOX', name: 'BNK FearX', logo: bnkFearxLogo };
    // DNS: 2024 이하는 KWANGDONG FREECS(KDF). 2025는 DN FREECS(DNF, TEAM_OVERRIDE_2025), 2026부터 DN SOOPers.
    if (activeYear <= 2021) ov.DNS = { tag: 'AF', name: 'Afreeca Freecs', logo: afreecaFreecs2021Logo }; // 2021까지 Afreeca Freecs
    else if (activeYear <= 2024) ov.DNS = { tag: 'KDF', name: 'KWANGDONG FREECS', logo: kwangdongFreecsLogo };
    // MKOI: 2024까지 MAD Lions KOI(MDK). 2025부터 기본 Movistar KOI.
    if (activeYear <= 2024) ov.MKOI = activeYear <= 2023
      ? { tag: 'MAD', name: 'MAD Lions', logo: activeYear <= 2022 ? madLions2022Logo : madLions2023Logo }
      : { tag: 'MDK', name: 'MAD Lions KOI', logo: madLionsKoiLogo };
    // C9: 2024까지 이름 'Cloud9', 옛 로고. 2025부터 기본 Cloud9 Kia.
    if (activeYear <= 2024) ov.C9 = { name: 'Cloud9', logo: c9_2024Logo };
    // NRG: 2024 Spring까지 옛 워드마크 로고(그 외는 EXTRA_LOGOS 기본 크레스트 로고).
    //   (2023 이하도 워드마크 — 크레스트 로고는 2024 Summer에만 사용)
    if (activeYear < 2024 || (activeYear === 2024 && comp?.key === 'lcs' && activeSub === 'Spring')) ov.NRG = { logo: nrg2024SpringLogo, ...(activeYear <= 2023 ? { name: 'NRG' } : {}) };
    // QTD: 2024까지 Sengoku Gaming(SG). 2025부터 QT DIG∞(EXTRA_LOGOS/NAMES 기본값).
    if (activeYear <= 2024) ov.QTD = { tag: 'SG', name: 'Sengoku Gaming', logo: sengokuGaming2024Logo };
    // SHG: 2024 LCP LJL Spring까지 옛 로고.
    if (activeYear <= 2023 || (comp?.key === 'lcp' && activeYear === 2024 && activeEvent === 'LJL' && activeSub === 'Spring')) ov.SHG = { logo: shg2024SpringLogo };
    // ISGG(Isurus): 약칭 ISG로 표기.
    ov.ISGG = { tag: 'ISG', name: 'Isurus', logo: isurus2Logo };
    // LOUD: 2024 이하는 약칭 LLL.
    if (activeYear <= 2024) ov.LOUD = { tag: 'LLL' };
    // LOS: 2023은 'Los Grandes'(Split 1은 옛 로고).
    if (activeYear === 2023) ov.LOS = { name: 'Los Grandes', ...(comp?.key === 'cblol' && activeSub === 'Split 1' ? { logo: losGrandes2023Split1Logo } : {}) };
    // PSG: 2024 이하 로고.
    if (activeYear <= 2024) ov.PSG = { ...(ov.PSG || {}), logo: psgTalon2024Logo };
    // BYG: 2023 Spring까지 'Mega Bank Beyond Gaming'.
    if (activeYear < 2023 || (activeYear === 2023 && activeSub === 'Spring')) ov.BYG = { ...(ov.BYG || {}), name: 'Mega Bank Beyond Gaming' };
    // WP: 2023 Spring까지 SEM9 WPE(S9W).
    if (activeYear < 2023 || (activeYear === 2023 && activeSub === 'Spring')) ov.WP = { tag: 'S9W', name: 'SEM9 WPE', logo: sem9WpeLogo };
    // SBTE: 약칭 SE.
    ov.SBTE = { ...(ov.SBTE || {}), tag: 'SE' };
    // AXC: 2023 이하는 AXIZ(AXZ).
    if (activeYear <= 2023) ov.AXC = { tag: 'AXZ', name: 'AXIZ', logo: axizLogo };
    // BCT: 2023 이하는 Burning Core(BC).
    if (activeYear <= 2023) ov.BCT = { tag: 'BC', name: 'Burning Core', logo: burningCoreLogo };
    // CHF: 2023 이하는 The Chiefs.
    if (activeYear <= 2023) ov.CHF = { ...(ov.CHF || {}), name: 'The Chiefs', logo: theChiefsLogo };
    // DK: 2022 이하는 DWG KIA.
    if (activeYear <= 2022) ov.DK = { ...(ov.DK || {}), name: 'DWG KIA', logo: dwgKiaLogo };
    // DRX: 2022 이하 로고.
    if (activeYear <= 2022) ov.KRX = { ...(ov.KRX || {}), logo: drx2022Logo };
    // BRO: 2022 이하는 Fredit BRION.
    if (activeYear <= 2022) ov.BRO = { ...(ov.BRO || {}), name: 'Fredit BRION', logo: freditBrionLogo };
    // NIP: 2022 이하는 Victory Five(V5).
    if (activeYear <= 2022) ov.NIP = { tag: 'V5', name: 'Victory Five', logo: victoryFiveLogo };
    // OMG: 2022 이하 로고.
    if (activeYear <= 2022) ov.OMG = { ...(ov.OMG || {}), logo: omg2022Logo };
    // VIT: 2022 이하 로고.
    if (activeYear <= 2022) ov.VIT = { ...(ov.VIT || {}), logo: vitality2022Logo };
    // DIG: 2022 Spring까지 'Dignitas QNTMPAY'.
    if (activeYear < 2022 || (activeYear === 2022 && ['Lock In', 'Spring'].includes(activeSub))) ov.DIG = { ...(ov.DIG || {}), name: 'Dignitas QNTMPAY' };
    // CLG: 2022 이하는 'Counter Logic Gaming'.
    if (activeYear <= 2022) ov.CLG = { ...(ov.CLG || {}), name: 'Counter Logic Gaming' };
    // TLAW: 2022 이하는 'Team Liquid'(Honda 스폰서 이전).
    if (activeYear <= 2022 && ov.TLAW) ov.TLAW = { ...ov.TLAW, tag: 'TL', name: 'Team Liquid' };
    // NASR: 약칭 NSR.
    ov.NASR = { ...(ov.NASR || {}), tag: 'NSR' };
    // SUP: 약칭 SMB.
    ov.SUP = { ...(ov.SUP || {}), tag: 'SMB' };
    // FAK: 2022 Spring 로고.
    if (activeYear === 2022 && activeSub === 'Spring') ov.FAK = { ...(ov.FAK || {}), logo: frankEsports2022SpringLogo };
    // QTD(Sengoku Gaming): 2022 이하 로고.
    if (activeYear <= 2022 && ov.QTD) ov.QTD = { ...ov.QTD, logo: sengokuGaming2022Logo };
    // DFM: 2022 이하 로고.
    if (activeYear <= 2022) ov.DFM = { ...(ov.DFM || {}), logo: dfm2022Logo };
    // CGA: 2022 이하 로고.
    if (activeYear <= 2022) ov.CGA = { ...(ov.CGA || {}), logo: crestGamingAct2022Logo };
    // MVK: 2023 이하는 Saigon Buffalo(SGB).
    if (activeYear <= 2023) ov.MVK = { tag: 'SGB', name: 'Saigon Buffalo', logo: saigonBuffaloLogo };
    // TW: 2022 이하 로고.
    if (activeYear <= 2022) ov.TW = { ...(ov.TW || {}), logo: teamWhales2022Logo };
    // ASES: 약칭 ASE.
    ov.ASES = { ...(ov.ASES || {}), tag: 'ASE' };
    // GETS: 약칭 GE.
    ov.GETS = { ...(ov.GETS || {}), tag: 'GE' };
    // R7: 2022 이하는 Rainbow7.
    if (activeYear <= 2022) ov.R7 = { ...(ov.R7 || {}), name: 'Rainbow7', logo: rainbow7Logo };
    // GEN: 2022 이하 로고.
    if (activeYear <= 2022) ov.GEN = { ...(ov.GEN || {}), logo: geng2022Logo };
    // SBTE: 2022 이하 로고.
    if (activeYear <= 2022) ov.SBTE = { ...(ov.SBTE || {}), logo: sbtcEsports2022Logo };
    // KBM: 2022 이하 로고.
    if (activeYear <= 2022) ov.KBM = { ...(ov.KBM || {}), logo: kabumEsports2022Logo };
    // WBG: 2022 Spring까지 'Weibo Gaming'.
    if (activeYear < 2022 || (activeYear === 2022 && activeSub === 'Spring')) ov.WBG = { ...(ov.WBG || {}), name: 'Weibo Gaming' };
    // EDG: 2022 Spring까지 'Edward Gaming'.
    if (activeYear < 2022 || (activeYear === 2022 && activeSub === 'Spring')) ov.EDG = { ...(ov.EDG || {}), name: 'Edward Gaming' };
    // BLG: 2022 Spring은 'Bilibili Gaming'.
    if (activeYear === 2022 && activeSub === 'Spring') ov.BLG = { ...(ov.BLG || {}), name: 'Bilibili Gaming' };
    // WBG: 2021 이하는 Suning(SN).
    if (activeYear <= 2021) ov.WBG = { tag: 'SN', name: 'Suning', logo: suningLogo };
    // BLG: 2021 이하 로고.
    if (activeYear <= 2021) ov.BLG = { ...(ov.BLG || {}), logo: blg2021Logo };
    // AL: 2021 이하는 Rogue Warriors(RW).
    if (activeYear <= 2021) ov.AL = { tag: 'RW', name: 'Rogue Warriors', logo: rogueWarriorsLogo };
    // CLG: 2012 Summer는 'CLG Prime'.
    if (activeYear === 2012 && activeSub === 'Summer') ov.CLG = { ...(ov.CLG || {}), name: 'CLG Prime' };
    // 100T: 2021 이하 로고.
    if (activeYear <= 2021) ov['100T'] = { ...(ov['100T'] || {}), logo: hundredThieves2021Logo };
    // DIG: 2021 Summer(Championship 포함)까지 'Dignitas'.
    if (activeYear <= 2021) ov.DIG = { ...(ov.DIG || {}), name: 'Dignitas' };
    // C9: 2022 이하 로고.
    if (activeYear <= 2022) ov.C9 = { ...(ov.C9 || {}), logo: c9_2022Logo };
    // GAM: 2021 이하 로고.
    if (activeYear <= 2021) ov.GAM = { ...(ov.GAM || {}), logo: gam2021Logo };
    // IW: 2022 Winter까지 fastPay Wildcats.
    if (activeYear < 2022 || (activeYear === 2022 && activeSub === 'Winter')) ov.IW = { ...(ov.IW || {}), name: 'fastPay Wildcats', logo: fastpayWildcatsLogo };
    // DW: 2016 LCK Spring 승강전의 DW는 Dire Wolves가 아닌 Dark Wolves(로고 없음 → Dire Wolves 로고가 나오지 않게 투명 1px).
    if (comp?.key === 'lck' && activeYear === 2016) ov.DW = { name: 'Dark Wolves', logo: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' };
    // DK: 2020 이하는 DAMWON Gaming(DWG).
    if (activeYear <= 2020) ov.DK = { tag: 'DWG', name: 'DAMWON Gaming', logo: damwonGamingLogo };
    // DRX(KRX): 2020 이하 로고.
    if (activeYear <= 2020) ov.KRX = { ...(ov.KRX || {}), logo: drx2020Logo };
    // AF(DNS): 2020 이하 로고.
    if (activeYear <= 2020) ov.DNS = { ...(ov.DNS || {}), logo: afreecaFreecs2020Logo };
    // BFX: 2020 이하는 SANDBOX Gaming(SB).
    if (activeYear <= 2020) ov.BFX = { tag: 'SB', name: 'SANDBOX Gaming', logo: sandboxGamingLogo };
    // NS: 2020 이하는 Team Dynamics(DYN).
    if (activeYear <= 2020) ov.NS = { tag: 'DYN', name: 'Team Dynamics', logo: teamDynamicsLogo };
    // SP11: 약칭 SP.
    ov.SP11 = { ...(ov.SP11 || {}), tag: 'SP' };
    // GFF: 약칭 GRF.
    ov.GFF = { ...(ov.GFF || {}), tag: 'GRF' };
    // DRX(KRX): 2020 Spring(LCK 'Split 1'·Spring 승강전)까지 DragonX.
    if (activeYear < 2020 || (activeYear === 2020 && ['Spring 승강전', 'Split 1', 'Spring'].includes(activeSub))) ov.KRX = { ...(ov.KRX || {}), tag: 'DRX', name: 'DragonX' };
    // KRX: 2019 이하는 KING-ZONE DragonX(KZ).
    if (activeYear <= 2019) ov.KRX = { tag: 'KZ', name: 'KING-ZONE DragonX', logo: kingzoneDragonxLogo };
    // T1: 2019 이하는 SK telecom T1(SKT).
    if (activeYear <= 2019) ov.T1 = { tag: 'SKT', name: 'SK telecom T1', logo: sktT1Logo };
    // BBQ: 약칭 소문자 bbq.
    ov.BBQ = { ...(ov.BBQ || {}), tag: 'bbq' };
    // DNS: 2018 이하 약칭 AFs.
    if (activeYear <= 2018) ov.DNS = { ...(ov.DNS || {}), tag: 'AFs' };
    // KDM1: 약칭 KDM.
    ov.KDM1 = { ...(ov.KDM1 || {}), tag: 'KDM' };
    // SSGG: 약칭 SSG.
    ov.SSGG = { ...(ov.SSGG || {}), tag: 'SSG' };
    // ROX: 2016 이하 로고.
    if (activeYear <= 2016) ov.ROX = { ...(ov.ROX || {}), logo: roxTigers2016Logo };
    // ESCX: 약칭 ESC.
    ov.ESCX = { ...(ov.ESCX || {}), tag: 'ESC' };
    // SSO: 약칭 SSB.
    ov.SSO = { ...(ov.SSO || {}), tag: 'SSB' };
    // KDM1(BRO 전신): 2016 이하 로고.
    if (activeYear <= 2016) ov.KDM1 = { ...(ov.KDM1 || {}), logo: kongdooMonster2016Logo };
    // ROX: 2015 이하는 KOO Tigers(KOO).
    if (activeYear <= 2015) ov.ROX = { tag: 'KOO', name: 'KOO Tigers', logo: kooTigersLogo };
    // IMI: 약칭 IM.
    ov.IMI = { ...(ov.IMI || {}), tag: 'IM' };
    // RANC: 약칭 ANC.
    ov.RANC = { ...(ov.RANC || {}), tag: 'ANC' };
    // ROX: 2015 Spring까지 GE Tigers(GET).
    if (activeYear < 2015 || (activeYear === 2015 && activeSub === 'Spring')) ov.ROX = { tag: 'GET', name: 'GE Tigers', logo: geTigersLogo };
    // IMI: 2015 Spring까지 Incredible Miracle(IM).
    if (activeYear < 2015 || (activeYear === 2015 && activeSub === 'Spring')) ov.IMI = { tag: 'IM', name: 'Incredible Miracle', logo: incredibleMiracleLogo };
    // NBSW: 약칭 NBS.
    ov.NBSW = { ...(ov.NBSW || {}), tag: 'NBS' };
    // CJEF: 약칭 CJF.
    ov.CJEF = { ...(ov.CJEF || {}), tag: 'CJF' };
    // CJEB: 약칭 CJB.
    ov.CJEB = { ...(ov.CJEB || {}), tag: 'CJB' };
    // JAGF: 약칭 JAG.F.
    ov.JAGF = { ...(ov.JAGF || {}), tag: 'JAG.F' };
    // JAGS: 약칭 JAG.S.
    ov.JAGS = { ...(ov.JAGS || {}), tag: 'JAG.S' };
    // KTRA: 약칭 KT.A.
    ov.KTRA = { ...(ov.KTRA || {}), tag: 'KT.A' };
    // KTRB: 약칭 KT.B.
    ov.KTRB = { ...(ov.KTRB || {}), tag: 'KT.B' };
    // SKTS: 약칭 SKT S.
    ov.SKTS = { ...(ov.SKTS || {}), tag: 'SKT S' };
    // SKTS: 2013 Spring은 SK telecom T1 #1(SKT #1).
    if (activeYear === 2013 && activeSub === 'Spring') ov.SKTS = { ...ov.SKTS, tag: 'SKT #1', name: 'SK telecom T1 #1', logo: sktT1No1Logo };
    // SKTK: 약칭 SKT K.
    ov.SKTK = { ...(ov.SKTK || {}), tag: 'SKT K' };
    // IM1: 약칭 IM#1.
    ov.IM1 = { ...(ov.IM1 || {}), tag: 'IM#1' };
    // IM2: 약칭 IM#2.
    ov.IM2 = { ...(ov.IM2 || {}), tag: 'IM#2' };
    // XEN: 약칭 XS.
    ov.XEN = { ...(ov.XEN || {}), tag: 'XS' };
    // PROP: 약칭 PO.
    ov.PROP = { ...(ov.PROP || {}), tag: 'PO' };
    // SSW: 2013 이하는 Samsung Galaxy Ozone(SSO). 단 2013 Winter(2013-11 개막)는 이미 Samsung Galaxy White.
    if (activeYear < 2013 || (activeYear === 2013 && activeSub !== 'Winter')) ov.SSW = { tag: 'SSO', name: 'Samsung Galaxy Ozone', logo: samsungOzoneLogo };
    // AWAR: 약칭 AWA.
    ov.AWAR = { ...(ov.AWAR || {}), tag: 'AWA' };
    // DARK: 약칭 Dark.
    ov.DARK = { ...(ov.DARK || {}), tag: 'Dark' };
    // MVPO: 약칭 MVP.O.
    ov.MVPO = { ...(ov.MVPO || {}), tag: 'MVP.O' };
    // SKTK: 2013 Summer는 팀명·로고를 SK telecom T1(2019까지 표기)로.
    // SKTK: 2013 Spring은 SK telecom T1 #2(SKT #2).
    // NBSW(NaJin Black Sword): 2013 Spring까지 NaJin Sword(NJ SWD).
    if (activeYear < 2013 || (activeYear === 2013 && activeSub === 'Spring')) ov.NBSW = { ...(ov.NBSW || {}), tag: 'NJ SWD', name: 'NaJin Sword', logo: najinSwordLogo };
    // NWS(NaJin White Shield): 2013 Spring까지 NaJin Shield(NJ SHD).
    if (activeYear < 2013 || (activeYear === 2013 && activeSub === 'Spring')) ov.NWS = { ...(ov.NWS || {}), tag: 'NJ SHD', name: 'NaJin Shield', logo: najinShieldLogo };
    if (activeYear === 2013 && activeSub === 'Spring') ov.SKTK = { ...(ov.SKTK || {}), tag: 'SKT #2', name: 'SK telecom T1 #2', logo: sktT1No2Logo };
    if (activeYear === 2013 && activeSub === 'Summer') ov.SKTK = { ...(ov.SKTK || {}), name: 'SK telecom T1', logo: sktT1Logo };
    // MIGB: 약칭 MIG.
    ov.MIGB = { ...(ov.MIGB || {}), tag: 'MIG' };
    // XENB: 약칭 XB.
    ov.XENB = { ...(ov.XENB || {}), tag: 'XB' };
    // MVPB: 약칭 MVP.B.
    ov.MVPB = { ...(ov.MVPB || {}), tag: 'MVP.B' };
    // 2012 Winter(Champions Winter 2012-13) 당시 팀명: MVP White·KT Rolster A/B·Team OP·GSG.
    if (activeYear === 2012 && activeSub === 'Winter') Object.assign(ov, { MVPO: { ...ov.MVPO, tag: 'MVP.W', name: 'MVP White' }, KTRA: { ...ov.KTRA, tag: 'KT A', name: 'KT Rolster A' }, KTRB: { ...ov.KTRB, tag: 'KT B', name: 'KT Rolster B' }, TOP: { tag: 'OP', name: 'Team OP' }, GSG: { tag: 'GSG', name: 'GSG' } });
    // AHQK: 약칭 ahq.KR.
    ov.AHQK = { ...(ov.AHQK || {}), tag: 'ahq.KR' };
    // CLG EU: 약칭 CLG.EU.
    ov['CLG EU'] = { ...(ov['CLG EU'] || {}), tag: 'CLG.EU' };
    // STRR: 약칭 ST.
    ov.STRR = { ...(ov.STRR || {}), tag: 'ST' };
    // NATU: 약칭 Na'Vi.
    ov.NATU = { ...(ov.NATU || {}), tag: "Na'Vi" };
    // ROMG: 약칭 RoMg.
    ov.ROMG = { ...(ov.ROMG || {}), tag: 'RoMg' };
    // MIBL: 약칭 MIG.B.
    ov.MIBL = { ...(ov.MIBL || {}), tag: 'MIG.B' };
    // MIGF: 약칭 MIG.F.
    ov.MIGF = { ...(ov.MIGF || {}), tag: 'MIG.F' };
    // OPKR: 약칭 OP.
    ov.OPKR = { ...(ov.OPKR || {}), tag: 'OP' };
    // HUNT: 약칭 TH.
    ov.HUNT = { ...(ov.HUNT || {}), tag: 'TH' };
    // SUST: 약칭 SS.
    ov.SUST = { ...(ov.SUST || {}), tag: 'SS' };
    // LIHI: 약칭 LITT.
    ov.LIHI = { ...(ov.LIHI || {}), tag: 'LITT' };
    // NEL: 약칭 NeL.
    ov.NEL = { ...(ov.NEL || {}), tag: 'NeL' };
    // DDOL: 약칭 DDoL.
    ov.DDOL = { ...(ov.DDOL || {}), tag: 'DDoL' };
    // TEXD: 약칭 XD.
    ov.TEXD = { ...(ov.TEXD || {}), tag: 'XD' };
    // INTZ: 약칭 ITZ.
    ov.INTZ = { ...(ov.INTZ || {}), tag: 'ITZ' };
    // ANCX: 2024 LCP(PCS)에서 약칭 ANC로 표기.
    if (comp?.key === 'lcp' && activeYear === 2024) ov.ANCX = { tag: 'ANC', name: 'Antic Esports', logo: anticEsportsLogo };
    // 위 수기 규칙에 로고가 없는 팀은 Leaguepedia 로고 이력에서 그 해의 옛 로고를 찾아 적용(현재와 같은 로고면 그대로 둔다)
    for (const sh of Object.keys(nameByShort)) {
      // 수기 규칙에 이름이 없으면 Leaguepedia 개명 이력에서 그 시즌 당시 이름(예: 2012 Team WE, 2018 Kingzone DragonX)
      const en = !ov[sh]?.name && eraTeamName(nameByShort[sh], activeYear, splitOf(activeSub));
      if (en) ov[sh] = { ...(ov[sh] || {}), name: en, ...(ov[sh]?.logo ? {} : { logo: eraLogoByName(en, activeYear, { split: splitOf(activeSub) }) || undefined }) };
      // 2016 이전은 수기 로고(대개 2020년대 기준 범위 지정)보다 Leaguepedia 그 시즌 로고가 더 정확 — 이력에 옛 로고가 있을 때만 덮어씀
      if (ov[sh]?.logo && activeYear > 2016) continue;
      const lg = eraLogoByName(ov[sh]?.name || nameByShort[sh], activeYear, { split: splitOf(activeSub), latest: false });
      if (lg) ov[sh] = { ...(ov[sh] || {}), logo: lg };
    }
    return ov;
  })();

  // 제목 접미사: 리그명이 sub에 중복되면 제거 (예: LPL+'Split 2' → "Split 2")
  const subSuffix = (() => {
    if (!subTabs || !activeSub) return '';
    const lg = comp.name.replace('2026 ', '');
    if (activeSub === lg) return '';
    const t = activeSub.startsWith(lg + ' ') ? activeSub.slice(lg.length + 1) : activeSub;
    return ` ${t}`;
  })();
  const title = (() => {
    if (comp?.key === 'lck' && activeSub === 'KeSPA CUP') return '2026 LoL KeSPA CUP';
    if (comp?.key === 'cblol') {
      const base = 'CBLOL 2026';
      if (activeSub === 'Copa') return `Copa ${base}`;
      if (activeSub && activeSub !== 'CBLOL') return `${base} ${activeSub}`;
      return base;
    }
    return `${comp?.name ?? ''}${subSuffix}`;
  })();

  // 단계(스테이지) 목록 — 과거 연도는 pastData 기반, 현재 연도는 기존 로직.
  // 현재연도 종료 대회(서브탭 없음) — FST, 종료된 MSI는 과거 대회와 같은 템플릿(PastSplitView)
  const isPastComp = comp && isCurrentYear && (comp.key === 'fst' || (comp.key === 'msi' && comp.status === 'finished'));
  const isPastSplit = comp && isCurrentYear && (PAST_SPLIT_SUBS.has(`${comp.key}|${activeSub}`) || isPastComp);
  const curSplitData = isPastSplit ? (isPastComp ? (comp.key === 'msi' ? msiPastData : officialStandings.standings[comp.key]) : officialStandings.standings[comp.key]?.[activeSub]) : null;
  const stageListRaw = comp
    ? (pastFull ? (comp.key === 'ewc' ? (Object.keys(pastData?.groups || {}).length ? STAGE_TABS.ewc : ['플레이오프']) : pastSplitStagesFromData(pastData))
      : isPastSplit ? pastSplitStagesFromData(curSplitData)
        : (STAGE_TABS[`${comp.key}|${activeSub}`] || (!subTabs && STAGE_TABS[comp.key])))
    : null;
  // Road to MSI·선발전(대표 선발전)은 최종 순위 단계를 표기하지 않는다.
  // 아직 시작 안 한 대회(예측 아님)도 최종 순위 없음 — 미리 채워진 순위가 보이지 않게
  const notStarted = pastFull && pastData?.upcoming && !pastData?.predicted;
  const noFinalStageSub = activeSub === 'Road to MSI' || /선발전/.test(activeSub || '') || notStarted;
  const stageList = (stageListRaw && noFinalStageSub) ? stageListRaw.filter((s) => s !== '최종 순위') : stageListRaw;
  const showStages = !!stageList;
  const effFinished = !!(comp && (subStatus || comp.status) === 'finished');
  const rawDefaultStage = comp && (
    notStarted ? (pastData.regLabel || '정규시즌')
    : (pastFull || isPastSplit) ? (comp.key === 'ewc' ? (STAGE_DEFAULT.ewc || '플레이오프') : '최종 순위')
      : (effFinished && Array.isArray(stageList) && stageList.includes('최종 순위')) ? '최종 순위'
        : (STAGE_DEFAULT[`${comp.key}|${activeSub}`] || (!subTabs && STAGE_DEFAULT[comp.key]))
  );
  // 기본 스테이지가 실제 목록에 없으면 첫 스테이지로 (예: 최종순위 없는 대표 선발전)
  const baseDefaultStage = (rawDefaultStage && stageList?.includes(rawDefaultStage)) ? rawDefaultStage : (stageList ? stageList[0] : null);
  // 진행 중 대회: 끝난 단계는 건너뛰고 다음 단계를 기본으로(기존 기본보다 뒤일 때만).
  const defaultStage = (() => {
    const keys = comp && !pastFull && !isPastSplit && !effFinished && !subTabs && STAGE_DATA_KEY[comp.key];
    const data = keys && officialStandings.standings?.[comp.key];
    if (!data || !stageList) return baseDefaultStage;
    let i = Math.max(0, stageList.indexOf(baseDefaultStage));
    while (i < stageList.length - 1 && keys[stageList[i]] && stageMatchesDone(data[keys[stageList[i]]])) i++;
    return stageList[i];
  })();
  const activeStage = showStages
    ? (stageList.includes(searchParams.get('stage')) ? searchParams.get('stage') : defaultStage)
    : null;
  const setActiveStage = (s) =>
    setSearchParams((p) => { const n = new URLSearchParams(p); n.set('stage', s); return n; }, { replace: true });

  // 과거 연도의 대회 명칭 오버라이드 — 2025 LCS/CBLOL은 LTA North/LTA Sul(단, Split 1은 통합 'LTA').
  const PAST_COMP_NAME = {
    'msi|2020': { default: 'Mid-Season Cup' }, // 2020은 코로나로 MSI 대신 MSC(LPL·LCK 각 4팀)
    'demacia|2022': { default: 'Demacia Cup' },
    'demacia|2021': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2020': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2019': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2018': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2017': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2016': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2015': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2014': { default: 'Demacia Cup', 'Demacia Championship': 'Demacia Championship' },
    'demacia|2023': { default: 'Demacia Cup' },
    'demacia|2024': { default: 'Demacia Cup' }, // 2024는 Demacia Cup 단독(통합 DCGI 이전)
    'lcs|2025': { default: 'LTA North', 'Split 1': 'LTA', 'Playoffs': 'LTA' },
    'cblol|2025': { default: 'LTA Sul', 'Etapa 1': 'LTA', 'Playoffs': 'LTA' },
  };
  // 서브탭 버튼은 짧게(Kickoff/Mid/Finals), 제목은 정식 명칭으로 표기.
  const SUB_TITLE_NAME = {
    'lcp|2025': { Kickoff: 'Season Kickoff', Mid: 'Mid Season', Finals: 'Season Finals' },
  };
  const displayTitle = (() => {
    if (isCurrentYear) return title;
    if (pcsPoView) return `${activeYear} PCS ${({ 'Split 1': 'Spring', 'Split 2': 'Summer' })[activeSub] || activeSub} Playoffs`;
    if (comp?.key === 'fst' && activeYear === 2027) return '2027 First Stand: All In'; // 2027만 대회명이 다름
    if (comp?.key === 'asiangames' && activeYear === 2023) return '19th Asian Games Hangzhou 2022 Esports League of Legends'; // 2023년 개최, 대회명은 2022
    if (activeEvent) return `${activeYear} ${SUBEVENT_NAMES[activeEvent] || activeEvent}${activeSub ? ` ${activeSub}` : ''}`;
    const subMap = SUB_TITLE_NAME[`${comp?.key}|${activeYear}`];
    if (subMap && subMap[activeSub]) return `${activeYear} ${comp.name.replace('2026 ', '')} ${subMap[activeSub]}`;
    const ov = PAST_COMP_NAME[`${comp?.key}|${activeYear}`];
    if (ov) {
      const lg = ov[activeSub] || ov.default;
      return `${activeYear} ${lg}${activeSub && activeSub !== lg ? ` ${activeSub}` : ''}`;
    }
    return title.replace(String(CURRENT_YEAR), String(activeYear));
  })();
  // LIVE 세트 스코어가 대진표 데이터에 반영되면 다시 그리기 위한 카운터
  const [, setLiveTick] = useState(0);
  // 과거 연도는 이미 종료된 대회이므로 상태 배지를 '종료'로 표기
  const stDisplay = activeYear > CURRENT_YEAR ? statusMeta.upcoming : !isCurrentYear ? statusMeta.finished : st;

  return (
    <MatchYearContext.Provider value={activeYear}>
    <div className="lol-page min-h-screen p-4 md:p-8 text-white" style={{ background: 'radial-gradient(1200px 500px at 15% -10%, rgba(200,150,62,0.10), transparent 60%), radial-gradient(900px 600px at 100% 0%, rgba(10,200,185,0.05), transparent 60%), linear-gradient(180deg, #0b1224 0%, #0a1428 100%)' }}>
      <div className="w-full max-w-[1600px] mx-auto">
        <header className="mb-8 md:mb-10 text-left">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C8963E] mb-2">LoL Esports</p>
          <h1 className="text-3xl md:text-[44px] leading-[1.1] font-black tracking-[-0.03em] text-white">대회 진행</h1>
        </header>

        {/* 진행 중 경기(LIVE) — 백엔드 경유 30초 갱신, 없으면 숨김 */}
        <LiveMatches logoOf={(c) => logoByShort[c]} onData={(d) => { if (applyLiveScores(officialStandings.standings, d.matches)) setLiveTick((t) => t + 1); }} />

        {/* 모바일: GPR 순위 탭 + 그 아래 리그 선택 드롭다운 (탭을 모두 펼치지 않음) */}
        {(() => {
          const tabLabel = (c) => c.tabName || c.name.replace('2026 ', '');
          const leagueLabels = comps.map(tabLabel);
          const activeComp = comps.find((c) => c.key === activeKey);
          const gprColor = TAB_COLOR[GPR_TAB.key] || GPR_TAB.color;
          return (
            <div className="md:hidden flex flex-col items-start gap-3 mb-8">
              <button
                onClick={() => setActiveKey(GPR_TAB.key)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-black border transition-all ${isGpr ? '' : 'text-white/60 border-white/15 hover:border-white/40 bg-transparent'}`}
                style={isGpr ? { backgroundColor: gprColor, borderColor: gprColor, color: textOn(gprColor) } : {}}
              >
                <img src={tabLogo(GPR_TAB.key)} alt="" width={18} height={18} className="object-contain shrink-0"
                  style={{ width: 18, height: 18, filter: isGpr ? (textOn(gprColor) === '#1e2328' ? 'brightness(0)' : 'brightness(0) invert(1)') : 'none', opacity: isGpr ? 0.9 : 1 }}
                  onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
                {GPR_TAB.name}
              </button>
              <YearDropdown
                years={leagueLabels}
                value={activeComp ? tabLabel(activeComp) : '리그 선택'}
                onChange={(label) => { const c = comps.find((x) => tabLabel(x) === label); if (c) setActiveKey(c.key); }}
                ariaLabel="리그 선택"
              />
            </div>
          );
        })()}

        {/* 탭 선택 (GPR 순위 + 9개 대회) — 데스크탑 */}
        <div className="hidden md:flex flex-wrap gap-x-1.5 gap-y-2 mb-8 pb-6 border-b border-white/[0.06]">
          {tabs.map((c) => {
            const active = c.key === activeKey;
            // 탭(일반 대회) 상징색 — 에디션별 색과 별개로 탭에 쓸 색. (예: AG 탭은 #ffb732, 2026 상세는 유지)
            const tabColor = TAB_COLOR[c.key] || c.color;
            return (
              <React.Fragment key={c.key}>
              {/* 데스크탑에서 FST부터 아랫줄로 — 국제 대회(FST~Worlds)를 두 번째 줄에 배치 */}
              {c.key === 'fst' && <div className="hidden md:block basis-full h-0" aria-hidden />}
              {/* GPR 순위는 리그 줄과 분리해 맨 윗줄에 단독 배치 */}
              {c.key === comps[0]?.key && <div className="hidden md:block basis-full h-0" aria-hidden />}
              {(c.key === GPR_TAB.key || c.key === comps[0]?.key || c.key === 'fst') && <span className="self-center w-16 shrink-0 text-[10px] font-bold tracking-[0.15em] uppercase text-white/30">{c.key === 'fst' ? 'Intl' : c.key === GPR_TAB.key ? 'Ranking' : 'League'}</span>}
              <button
                onClick={() => setActiveKey(c.key)}
                className={`flex items-center gap-1.5 px-3.5 h-9 rounded-full text-[13px] font-bold tracking-[-0.01em] border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8963E] ${
                  active ? 'shadow-[0_4px_16px_-4px_rgba(0,0,0,0.5)]' : 'text-white/60 border-white/[0.08] bg-white/[0.03] hover:text-white hover:bg-white/[0.07] hover:border-white/20'
                }`}
                style={active ? (COMP_GRADIENT[c.key] ? { backgroundImage: COMP_GRADIENT[c.key], backgroundOrigin: 'border-box', backgroundClip: 'border-box', borderColor: 'transparent', color: '#fff' } : { backgroundColor: tabColor, borderColor: tabColor, color: textOn(tabColor) }) : {}}
              >
                <img src={tabLogo(c.key)} alt="" width={18} height={18}
                  className="object-contain shrink-0"
                  style={{ width: 18, height: 18, filter: c.key === 'demacia' ? 'none' /* DCGI 공식 로고는 금색 그대로 */ : c.key === 'ewc' ? 'brightness(0) invert(1)' : (active ? (textOn(tabColor) === '#1e2328' ? 'brightness(0)' : 'brightness(0) invert(1)') : 'none'), opacity: active ? 0.9 : 1 }}
                  onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
                {c.tabName || c.name.replace('2026 ', '')}
              </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* 선택된 탭 카드 */}
        <div className="rounded-2xl bg-white/[0.035] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_24px_48px_-24px_rgba(0,0,0,0.6)] p-5 md:p-8">
          {isGpr ? (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[#C8963E]">
                  <img src={LOLESPORTS_LOGO} alt="GPR" width={24} height={24} className="object-contain" style={{ filter: 'brightness(0) invert(1)' }} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white">{isTpr ? 'TPR 팀 랭킹' : 'GPR 팀 랭킹'}</h2>
                  <p className="text-xs text-white/40">{isTpr ? 'TotalDU Power Rating · 2027 확정 로스터 기준' : `Global Power Rankings · ${gprTeams.teams.length}팀 · 갱신 ${gprTeams.updatedAt}`}</p>
                </div>
                {/* GPR ↔ TPR 전환 — ?rank=tpr 로 유지 */}
                <button onClick={() => setSearchParams((p) => { const q = new URLSearchParams(p); if (isTpr) q.delete('rank'); else q.set('rank', 'tpr'); return q; }, { replace: true })}
                  title={`${isTpr ? 'GPR' : 'TPR'}로 전환`}
                  className="ml-auto px-3 py-1 rounded-lg bg-[#C8963E] text-[#1e2328] text-xs font-black hover:opacity-85">
                  {isTpr ? 'TPR' : 'GPR'} ⇄
                </button>
              </div>
              {isTpr
                ? <TprTable logoOf={(s) => logoByShort[s]} selectedTeam={selectedTeam} onTeamClick={handleTeamClick} />
                : <GprTable selectedTeam={selectedTeam} onTeamClick={handleTeamClick} />}
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  {(() => {
                    const hd = headerDetail;
                    // LTA 등 tint 로고: 상징색을 로고 색으로 사용(어두워 안 보이면 흰색), 배경은 상징색을 옅게.
                    if (hd?.tint && hd.logo) {
                      const c = (hd.color || '#888').replace('#', '');
                      const lum = (parseInt(c.slice(0, 2), 16) * 0.299 + parseInt(c.slice(2, 4), 16) * 0.587 + parseInt(c.slice(4, 6), 16) * 0.114) / 255;
                      const logoColor = lum > 0.22 ? hd.color : '#fff';
                      return (
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${hd.color}2e` }}>
                          <span aria-hidden style={{ width: 24, height: 24, display: 'block', backgroundColor: logoColor, WebkitMaskImage: `url("${hd.logo}")`, maskImage: `url("${hd.logo}")`, WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center', WebkitMaskSize: 'contain', maskSize: 'contain' }} />
                        </div>
                      );
                    }
                    return (
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={hd?.gradient ? { backgroundImage: hd.gradient } : (!hd && COMP_GRADIENT[comp.key]) ? { backgroundImage: COMP_GRADIENT[comp.key] } : { backgroundColor: hd?.color || comp.color }}>
                    <img src={hd?.logo || COMP_DETAIL_LOGO[comp.key] || COMP_LOGO[comp.key]} alt={comp.name} width={24} height={24} className="object-contain"
                      style={{ filter: (comp.key === 'demacia' && !hd?.logo) ? 'none' : hd?.black ? 'brightness(0)' : hd?.logo ? (hd.invert ? 'brightness(0) invert(1)' : 'none') : (textOn(hd?.color || comp.color) === '#1e2328' ? 'brightness(0)' : 'brightness(0) invert(1)') }}
                      onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
                  </div>
                    );
                  })()}
                  <div>
                    <h2 className="text-xl font-black text-white">{displayTitle}</h2>
                    <p className="text-xs text-white/40">{comp.scope === 'intl' ? '국제 대회' : (comp.key === 'lcp' && ((activeYear === 2024 && ['LJL', 'LCO'].includes(activeEvent)) || (activeYear === 2023 && activeEvent === 'LCO')) ? '지역 하위리그' : '지역 리그')}</p>
                  </div>
                  {years.length > 1 && (
                    <YearDropdown years={years} value={activeYear} onChange={setActiveYear} />
                  )}
                  {subEvents && (
                    <YearDropdown years={subEvents} value={activeEvent} onChange={setActiveEvent} ariaLabel="세부 대회 선택" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-black" style={{ color: stDisplay.color, backgroundColor: stDisplay.bg }}>
                    {stDisplay.label}
                  </span>
                  {/* 시뮬 레이팅 GPR ↔ TPR 전환 — GPR 순위 탭과 같은 ?rank=tpr */}
                  <button onClick={() => setSearchParams((p) => { const q = new URLSearchParams(p); if (rankTpr) q.delete('rank'); else q.set('rank', 'tpr'); return q; }, { replace: true })}
                    title={`시뮬레이션 레이팅을 ${rankTpr ? 'GPR' : 'TPR'}로 전환`}
                    className="px-3 py-1 rounded-lg bg-[#C8963E] text-[#1e2328] text-xs font-black hover:opacity-85">
                    {rankTpr ? 'TPR' : 'GPR'} ⇄
                  </button>
                </div>
              </div>

              {/* 세부 대회(서브탭) 선택 — 현재·과거 연도 모두 */}
              {subTabs && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {subTabs.map((s) => {
                    const on = s === activeSub;
                    return (
                      <button
                        key={s}
                        onClick={() => setActiveSub(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                          on ? 'bg-white/15 text-white border-white/30' : 'text-white/45 border-white/10 hover:border-white/30 hover:text-white/70'
                        }`}
                      >
                        {SUB_TAB_LABEL[s] || s}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* 단계 선택 */}
              {showStages && (
                <div className="inline-flex bg-white/5 rounded-xl p-1 mb-6 border border-white/10">
                  {stageList.map((s) => {
                    const on = s === activeStage;
                    return (
                      <button
                        key={s}
                        onClick={() => (comp.key === 'lcs' && subTabs?.includes('Championship') && activeSub === 'Summer' && s === '플레이오프' ? setSearchParams((p) => { const n = new URLSearchParams(p); n.set('sub', 'Championship'); n.set('stage', 'LCS Championship'); return n; }, { replace: true }) : setActiveStage(s))}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                          on ? 'bg-[#C8963E] text-[#1e2328]' : 'text-white/50 hover:text-white/80'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              )}

              {!isCurrentYear ? (
                pastFull ? (
                  <PastSplitView comp={comp} data={pastData} stage={activeStage} onTeamClick={handleTeamClick} teamOverride={pastTeamOverride} />
                ) : (
                  <div className="py-16 text-center border-2 border-dashed border-white/10 rounded-3xl">
                    <Hourglass size={28} className="mx-auto text-white/30 mb-3" />
                    <p className="text-white/50 font-bold mb-1">{activeYear > CURRENT_YEAR ? `${activeYear} 시즌 예정` : `${activeYear} 결과 준비 중`}</p>
                    <p className="text-white/30 text-sm">{activeYear > CURRENT_YEAR ? '대진·일정이 확정되면 게재합니다.' : '이전 연도 대회 결과를 곧 게재합니다.'}</p>
                  </div>
                )
              ) : isPastSplit ? (
                <PastSplitView comp={comp} data={curSplitData} stage={activeStage} onTeamClick={handleTeamClick} teamOverride={comp.key === 'lpl' && (activeSub === 'Split 1' || activeSub === 'Split 2') ? LPL_PRE_MEITUAN_OVERRIDE : undefined} />
              ) : isContentTbd(comp.key, activeSub) ? (
                <div className="py-20 text-center border-2 border-dashed border-white/10 rounded-3xl">
                  <Hourglass size={32} className="mx-auto text-white/30 mb-4" />
                  <p className="text-white/60 font-black text-lg mb-2">추후 제공 예정</p>
                  <p className="text-white/30 text-sm">해당 대회 정보를 준비 중입니다.</p>
                </div>
              ) : subUpcoming ? (
                <div className="py-16 text-center border-2 border-dashed border-white/10 rounded-3xl">
                  <Hourglass size={28} className="mx-auto text-white/30 mb-3" />
                  <p className="text-white/50 font-bold mb-1">아직 시작하지 않은 대회입니다</p>
                  <p className="text-white/30 text-sm">{activeSub}가 시작되면 순위·예측을 게재합니다.</p>
                </div>
              ) : !comp.ready ? (
                <NotReady comp={comp} />
              ) : comp.status === 'finished' && !SUBTABS[comp.key] && !STAGE_TABS[comp.key] ? (
                <ResultView comp={comp} />
              ) : (
                // 종료 상태여도 세부탭·스테이지(브래킷·참가팀·시뮬 결과)가 있는 대회
                //   (리그·MSI·Worlds 등)는 그대로 표시. finalResult만 있는 대회(FST)만 ResultView.
                <SimulationView comp={comp} sub={activeSub} stage={activeStage} finished={(subStatus || comp.status) === 'finished'} onTeamClick={handleTeamClick} />
              )}
            </>
          )}
        </div>

        {/* GPR 지역 점수 참고 */}
        <section className="mt-8 p-5 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-sm font-black text-[#E8C77E] mb-4 uppercase tracking-wider">참고 · 지역별 GPR 점수</h2>
          <div className="flex flex-col gap-2">
            {REGIONS_BY_SCORE.map((r) => {
              const max = REGIONS_BY_SCORE[0].score, min = REGIONS_BY_SCORE[REGIONS_BY_SCORE.length - 1].score; // 최저 지역 = 막대 0%
              return (
                <div key={r.key} className="flex items-center gap-3">
                  <span className="w-14 text-sm font-black shrink-0" style={{ color: lighten(r.color) }}>{r.name}</span>
                  <div className="flex-1 h-4 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${((r.score - min) / (max - min || 1)) * 100}%`, backgroundColor: r.color }} />
                  </div>
                  <span className="w-10 text-right font-mono text-xs font-black tabular-nums" style={{ color: lighten(r.color) }}>{r.score}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* 안내 · 레이팅 출처 (하단) */}
        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col gap-2 text-left">
          <a
            href={sim.source}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start text-white/45 text-xs hover:text-[#E8C77E] inline-flex items-center gap-1 transition-colors"
          >
            레이팅 출처: {rankTpr ? 'TotalDU TPR (TPR 없는 팀은 GPR) · ' : ''}lolesports.com Global Power Rankings <ExternalLink size={11} /> · 갱신 {fmtUpdated((rankTpr ? simTpr : sim).updatedAt)}
          </a>
          <p className="text-white/25 text-[11px] leading-relaxed max-w-3xl">
            TotalDU은 라이엇 게임즈의 "지식재산 이용 정책"에 따라 라이엇 게임즈 소유의 자산을 이용하여 제작되었습니다. 라이엇 게임즈는 이 프로젝트를 지지하거나 후원하지 않습니다.
          </p>
        </div>
      </div>
      {selectedTeam && (
        <TeamPanel
          teamShort={selectedTeam}
          onClose={() => setSelectedTeam(null)}
          onNavigate={() => navigate(`/lol/prediction/team/${selectedTeam}`)}
        />
      )}
    </div>
    </MatchYearContext.Provider>
  );
};

export default PredictionPage;
