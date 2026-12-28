// 정사각형으로 자를 때 머리가 가운데 오게 하는 위치 (측정: scripts/measurePhotos.py)
import focus from '../data/lolPhotoFocus.json';
export const photoFocus = (src) => ({ objectPosition: `${focus[String(src).split('/').pop()] ?? 50}% 0` });
