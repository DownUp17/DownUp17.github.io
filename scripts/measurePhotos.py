# scripts/measurePhotos.py — 선수 사진에서 머리가 가운데 오도록 하는 가로 위치(object-position %)를 측정.
#   원본(784x621)마다 인물이 좌우로 치우쳐 있어(예: HLE Career 59%) 정사각형으로 자르면 쏠려 보임. 브라우저 측정은 CORS로 불가.
#   출력: client/src/data/lolPhotoFocus.json { 사진 파일명: % } — 기본값(50%)과 거의 같은 사진은 생략. 필요: pip install pillow numpy
# shortcut: 자동 갱신(GitHub Actions)에는 없음 — 새 사진은 가운데 자르기로 나오다가 이 스크립트를 다시 돌리면 맞춰짐
import io, json, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image

DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'client', 'src', 'data')
load = lambda f: json.load(open(os.path.join(DATA, f), encoding='utf-8'))
urls = {p['image'] for t in load('lolRosters.json')['rosters'].values() for p in t['players'] if p.get('image')}
urls |= {p['image'] for p in load('lolExtraPlayers.json')['players'].values() if p.get('image')}

def measure(url):
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        im = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=20).read())).convert('RGBA')
        solid = np.array(im)[:, :, 3] > 40
        h, w = solid.shape
        rows = np.where(solid.any(1))[0]
        if w <= h or not len(rows) or solid.mean() > 0.95: return url, None  # 세로 사진·빈 사진·배경이 있는 사진
        head = solid[rows[0]:rows[0] + max(1, (rows[-1] - rows[0]) // 4)]
        center = np.where(head)[1].mean()
        return url, round(float(np.clip((center - h / 2) / (w - h) * 100, 0, 100)))
    except Exception as e:
        print('실패', url.split('/')[-1], e); return url, None

with ThreadPoolExecutor(8) as ex: found = dict(ex.map(measure, sorted(urls)))
out = {u.split('/')[-1]: v for u, v in found.items() if v is not None and abs(v - 50) >= 3}
json.dump(out, open(os.path.join(DATA, 'lolPhotoFocus.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'사진 {len(urls)} · 보정 {len(out)}')
