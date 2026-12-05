// 경기 데이터 선수 이름의 팀 약칭 제거: "T1A Cloud" → "Cloud", 띄어쓰기 없는 "OMGJuhan" → "Juhan"
export const stripTag = (n) => String(n || '').split(' ').pop().replace(/^[A-Z0-9]{2,5}(?=[A-Z][a-z])/, '');
