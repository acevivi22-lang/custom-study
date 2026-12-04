# 관세법 3단 데이터 만들기

`jomun-data.js`를 다시 만드는 스크립트입니다. 법령이 개정되면 다시 돌리세요.

1. 법령 원문: https://github.com/legalize-kr/legalize-kr 의 `kr/관세법/법률.md`, `시행령.md`, `시행규칙.md` (국가법령정보센터 미러)를 `/tmp/lk/kr/관세법/`에 받기
2. `python3 parse.py` → 조문 나누기 (raw.json)
3. `python3 metrics.py` → 기출 연결·인용·함정·개정 계산과 A·B·C 등급 (metrics.json). 1차 기출은 저장소의 `gichul-data.js`를 읽음
4. `python3 mkdata.py` → `jomun-data.js` 생성

경로는 스크립트 안의 `/home/claude/...`, `/tmp/lk/...`를 각자 환경에 맞게 바꾸세요.

## 정리노트 '기한 전체'

`python3 mknote.py` → note_groups.json. 이걸 `jeongri-data.js`의 `law-dl` 노트 groups로 넣는다.
