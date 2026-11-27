# 마에로와 삐삐로 캐릭터 사이트

춘천마임축제 관객 캐릭터 마에로와 삐삐로를 소개하는 정적 사이트. 전시 포스터 QR이 이 사이트를 가리킴.

- 공개 주소: https://hyunho2378.github.io/maero-character/
- 구성: Vite와 React. 해시 주소로 나뉜 여러 페이지(GitHub Pages 호환)
  - `#/` 홈
  - `#/character` 캐릭터 목록과 `#/character/maero` `#/character/blue` `#/character/red` `#/character/pipiro` 상세
  - `#/story` 브랜드 스토리 `#/goods` 굿즈 `#/business` 비즈니스 `#/log` 활동 기록(이전 주소 `#/together`와 `#/news`는 새 주소로 이동)
- 글과 화면: `src/pages.jsx` (구간 머리 영문 라벨과 두 줄 제목과 전환 띠와 차트와 단계 구성) 길 찾기와 머리글 바닥글: `src/App.jsx` 스타일: `src/styles.css` 이미지 목록: `src/images.js`
- 색: 노랑 #F4C418 파랑 #3172D8 빨강 #FF7373 연노랑 #FFFB9C 검정 #111 흰색 바탕
- 서체: 제목 Do Hyeon 본문 IBM Plex Sans KR(`@fontsource` 패키지로 포함)
- 이미지: `public/img` `public/photos` `public/shots` 모두 webp. 새 이미지를 넣으면 `src/images.js`에 경로와 크기를 추가
- 설문 화면과 응답 전송 코드는 없음. 서버로 보내는 코드와 환경 변수가 없고 `npm test`가 이를 검사함
- 화면 글 규칙 검사: 쉼표(숫자 안 쉼표 제외) 줄표 가운뎃점 이모지 금지를 `npm test`가 검사함
- 실행: `npm install` `npm run dev` `npm test` `npm run build`
- 배포: main 브랜치에 푸시하면 GitHub Pages로 자동 배포(`.github/workflows/pages.yml`)
