# 김성우 · 웹퍼블리셔 포트폴리오

Vite + React(JavaScript)로 만든 포트폴리오 사이트입니다. GitHub Pages로 배포합니다.

- 주소: https://ksw9073.github.io/web/
- 페이지: 홈 `/`, 프로젝트 `/projects`, 프로젝트 상세 `/projects/:slug`, 프로필 `/profile`

## 구조

```
src/
  data/projects.js      프로젝트 7개의 내용(목록·상세가 같은 데이터를 사용)
  pages/                Home, Projects, ProjectDetail, Profile, NotFound
  components/           Layout(공통 틀), Header, Footer, ScrollToTop
  styles/               페이지별 CSS (페이지 클래스 안으로 범위를 제한)
  scripts/              화면 동작(jQuery). filter.js: 프로젝트 회사 탭, fold.js: 상세 태그 더보기/접기, reveal.js: 홈 스크롤 등장 모션
public/images/          대표 이미지, 로고
scripts/spa-fallback.mjs  빌드 후 404.html 생성 (직접 접속 대응)
```

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173/web/)
npm run build    # dist/ 생성
npm run preview  # 빌드 결과 확인
```

## 배포

`main`에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 배포합니다.
저장소 Settings → Pages → Source를 **GitHub Actions**로 설정해야 합니다.
주소에 `#`을 쓰지 않는 BrowserRouter를 사용하므로, 빌드 때 `404.html`을 함께 만들어 `/web/projects/finber` 같은 주소로 바로 들어와도 열리게 했습니다.

## React와 jQuery 역할 나누기

- 요소를 만들고 지우는 일은 React가 합니다(프로젝트 줄 7개, 태그 등).
- jQuery는 이미 그려진 요소의 이벤트, 클래스, 속성, 보이기/숨기기만 다룹니다.
- 각 스크립트(`initProjectFilter`, `initTagFold`)는 `useEffect` 안에서 `useRef`로 잡은 영역의 버튼에만
  `$(...).on('click', function () { ... })`로 이벤트를 붙이고, 정리 함수에서 `.off('click')`로 해제합니다.
  그래서 페이지를 오가도 이벤트가 중복으로 붙지 않습니다.

## 코드 스타일

- Prettier(`.prettierrc`): 탭 들여쓰기(너비 4), 한 줄 120자, 세미콜론, 작은따옴표. `npm run format`으로 `src`와 `index.html`을 정리합니다.
- `.editorconfig`, `.vscode/settings.json`에 같은 규칙을 넣어 VS Code에서 저장할 때 자동으로 맞춰집니다.
- CSS는 화면 위에서 아래 순서(헤더 → 히어로 → 각 섹션 → 푸터)로 두고, 구역마다 배너 주석을 달고, 미디어쿼리는 해당 구역 바로 아래에 둡니다.

## 프로젝트 내용 수정

`src/data/projects.js`만 고치면 목록과 상세 페이지에 함께 반영됩니다.
