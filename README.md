# 마에로와 삐삐로 캐릭터 사이트

춘천마임축제 관객 캐릭터 마에로와 삐삐로를 소개하는 정적 사이트. 전시 포스터 QR이 이 사이트를 가리킴.

- 공개 주소: https://hyunho2378.github.io/maero-character/
- 구성: Vite와 React. 한 장씩 옆으로 넘기는 25장 구성(노랑 #F4C418과 파랑 #3172D8 면을 번갈아 사용)(마우스 휠, 화살표 키, 좌우 스와이프, 목차 단추)
- 글: `src/slides.jsx`, 화면 규칙: `src/styles.css`, 장 이동: `src/App.jsx`
- 서체: 제목 Do Hyeon, 본문 IBM Plex Sans KR(`@fontsource` 패키지로 포함)
- 이미지: `public/img`(일러스트와 굿즈 시안) `public/photos`(현장과 시제품 사진) `public/shots`(화면 캡처). 모두 webp
- 설문 화면과 응답 전송 코드는 없음. 서버로 보내는 코드와 환경 변수가 없고 `npm test`가 이를 검사함
- 실행: `npm install`, `npm run dev`, `npm test`, `npm run build`
- 배포: main 브랜치에 푸시하면 GitHub Pages로 자동 배포(`.github/workflows/pages.yml`)
