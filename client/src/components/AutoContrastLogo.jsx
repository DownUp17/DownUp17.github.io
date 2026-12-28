// 어두운 로고(예: GIANTX 검은 로고)는 어두운 배경에서 안 보이므로 흰색으로 바꿔 표시.
//   별도 Image(crossOrigin)로 불투명 픽셀 중 배경에서 보이는(RGB 최댓값 90 이상) 비율을 재서 10% 미만이면 brightness(0) invert(1).
//   평균 밝기로 재면 검은 바탕에 빨강·보라가 섞인 로고까지 하얗게 뭉개진다. 측정 실패(CORS 등) 시 원본 그대로.
import React, { useEffect, useState } from 'react';

const cache = new Map(); // src → true(어두움) / false
const pending = new Map(); // src → 측정 중인 Promise(같은 로고가 여러 번 나와도 한 번만 측정)
const measure = (src) => {
  if (!pending.has(src)) pending.set(src, measureOnce(src));
  return pending.get(src);
};
const measureOnce = (src) => new Promise((resolve) => {
  const im = new Image();
  im.crossOrigin = 'anonymous';
  im.onload = () => {
    try {
      const n = 32, c = document.createElement('canvas');
      c.width = n; c.height = n;
      const ctx = c.getContext('2d');
      ctx.drawImage(im, 0, 0, n, n);
      const px = ctx.getImageData(0, 0, n, n).data;
      let seen = 0, cnt = 0;
      for (let i = 0; i < px.length; i += 4) {
        if (px[i + 3] < 128) continue; // 투명 픽셀 제외
        cnt++; if (Math.max(px[i], px[i + 1], px[i + 2]) >= 90) seen++;
      }
      // 투명 영역이 거의 없는 이미지는 바꾸면 흰 네모가 되므로 제외
      const dark = cnt > 0 && cnt < n * n * 0.95 && seen / cnt < 0.1;
      cache.set(src, dark); resolve(dark);
    } catch { cache.set(src, false); resolve(false); }
  };
  im.onerror = () => { cache.set(src, false); resolve(false); };
  im.src = src;
});

export default function AutoContrastLogo({ src, className, style, ...rest }) {
  const [dark, setDark] = useState(() => cache.get(src) || false);
  useEffect(() => { let alive = true; if (src) measure(src).then((d) => alive && setDark(d)); return () => { alive = false; }; }, [src]);
  if (!src) return null;
  return <img src={src} alt="" className={className} style={dark ? { ...style, filter: 'brightness(0) invert(1)' } : style} {...rest} />;
}
