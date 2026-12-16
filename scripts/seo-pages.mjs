// 링크 미리보기(카카오톡 등)용 주소별 HTML을 만듭니다(vite build 뒤에 실행).
// 이 사이트는 화면을 브라우저에서 그리기 때문에 빌드된 HTML은 index.html 하나뿐이고,
// 그대로 두면 어느 주소를 공유하든 미리보기에는 홈의 제목·설명이 보입니다(미리보기 수집기는 JS를 실행하지 않음).
// 그래서 dist/index.html을 주소마다 복사하면서 <head>의 제목·설명·주소만 그 페이지 값으로 바꿉니다.
// 문구는 화면(Seo 컴포넌트)과 같은 src/data/seo.js에서 가져옵니다.
// 검색에는 노출하지 않으므로(index.html의 robots noindex가 그대로 복사됨) sitemap.xml은 만들지 않습니다.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { detailSeo, pageSeo, siteUrl } from '../src/data/seo.js'
import { getProjects } from '../src/data/projects.js'

// 주소(basename /web 뒤의 경로)와 그 페이지의 제목·설명. 상세는 projects.js의 slug로 만듭니다.
const pages = [
  { path: '/', ...pageSeo.home },
  { path: '/projects', ...pageSeo.projects },
  ...getProjects().map((p) => ({ path: `/projects/${p.slug}`, ...detailSeo(p) })),
  { path: '/profile', ...pageSeo.profile },
]

// 속성값·글자 안에 들어가도 HTML이 깨지지 않게 특수문자를 바꿉니다.
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// 홈은 / 그대로, 나머지는 끝에 /가 없는 주소(Seo 컴포넌트의 canonical과 같은 형태)
const fullUrl = (path) => (path === '/' ? `${siteUrl}/` : siteUrl + path)

// 바꿀 태그. index.html의 태그 모양이 바뀌어 하나라도 못 찾으면 빌드를 멈춥니다(조용히 홈 값이 남지 않게).
function replaceHead(html, page) {
  const url = escape(fullUrl(page.path))
  const title = escape(page.title)
  const desc = escape(page.description)
  const rules = [
    [/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`],
    [/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`],
    [/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`],
    [/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`],
    [/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`],
    [/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`],
  ]
  for (const [pattern, tag] of rules) {
    if (!pattern.test(html)) throw new Error(`dist/index.html에서 태그를 찾지 못했습니다: ${pattern}`)
    html = html.replace(pattern, tag)
  }
  return html
}

const template = readFileSync('dist/index.html', 'utf8')

// /projects → dist/projects.html, /projects/finber → dist/projects/finber.html
// GitHub Pages는 끝에 /가 없는 주소를 같은 이름의 .html로 응답하므로, 폴더/index.html과 달리 / 붙은 주소로 넘기지 않습니다.
for (const page of pages) {
  const file = page.path === '/' ? 'dist/index.html' : `dist${page.path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, replaceHead(template, page))
}
console.log(`주소별 HTML ${pages.length}개 생성`)
