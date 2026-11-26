# 마에로와 삐삐로 캐릭터 사이트

춘천마임축제 관객 캐릭터 마에로와 삐삐로를 소개하는 정적 사이트. 전시 포스터 QR이 이 사이트를 가리킴.

- 공개 주소: https://hyunho2378.github.io/maero-character/
- 구성: Vite와 React 한 페이지. 데이터는 `src/content.js`, 화면은 `src/App.jsx`, 스타일은 `src/styles.css`
- 이미지: `public/img`(일러스트와 굿즈 시안), `public/photos`(현장 사진)
- 설문 화면과 응답 전송 코드는 없음. 서버로 보내는 코드와 환경 변수가 없고 `npm test`가 이를 검사함
- 실행: `npm install`, `npm run dev`, `npm test`, `npm run build`
- 배포: main 브랜치에 푸시하면 GitHub Pages로 자동 배포(`.github/workflows/pages.yml`)
