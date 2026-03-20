# 김민준 - 개발자 웹 이력서

풀스택 개발자 포트폴리오 웹사이트입니다. HTML, CSS, JavaScript를 사용하여 반응형으로 구축되었습니다.

## 📋 프로젝트 개요

**목표**: 모던하고 반응형인 개발자 포트폴리오 사이트 구축

**특징**:
- 🌙 다크모드 지원 (localStorage 저장)
- 📱 완전 반응형 디자인 (모바일, 태블릿, 데스크톱)
- ✨ 부드러운 애니메이션 및 인터랙션
- ♿ 웹 접근성 준수 (ARIA, 키보드 네비게이션)
- 📊 SEO 최적화

## 🛠️ 기술 스택

- **HTML5**: 시멘틱 마크업
- **CSS3 / TailwindCSS**: 유틸리티 우선 접근법
- **JavaScript (ES6+)**: 바닐라 JS, 프레임워크 미사용
- **반응형 디자인**: Mobile First

## 📂 디렉토리 구조

```
project-root/
├── index.html              # 메인 HTML 파일
├── styles/
│   └── style.css          # 커스텀 CSS (애니메이션, 스크롤 바, 프린트 스타일)
├── js/
│   └── main.js            # JavaScript 모듈 (Theme, Nav, Scroll, Animation, Form)
├── tests/
│   └── main.test.js       # Jest 단위 테스트
├── assets/
│   └── images/            # 이미지 파일
├── package.json           # npm 의존성 및 스크립트
├── tailwind.config.js     # TailwindCSS 설정
├── .prettierrc             # Prettier 포맷 규칙
├── .eslintrc.json         # ESLint 규칙
├── .gitignore             # Git 제외 파일
└── README.md              # 이 파일
```

## 🚀 빠른 시작

### 설치

```bash
# 의존성 설치
npm install
```

### 개발

```bash
# 개발 서버 실행 (포트 3000)
npm run dev

# TailwindCSS 변경 사항 감시
npm run watch:css
```

서버가 시작되면 자동으로 브라우저가 열립니다.

### 프로덕션 빌드

```bash
# CSS 최소화
npm run build:css

# 또는 전체 빌드
npm run build
```

## 📋 사용 가능한 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 시작 (live-server 포트 3000) |
| `npm run build:css` | TailwindCSS 컴파일 및 최소화 |
| `npm run watch:css` | TailwindCSS 파일 감시 모드 |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint 코드 검사 |
| `npm run format` | Prettier로 코드 포맷 |
| `npm run a11y` | 접근성 검사 (pa11y) |
| `npm test` | Jest 테스트 실행 |
| `npm test:watch` | Jest 감시 모드 |

## 🎨 주요 섹션

1. **Hero** - 이름, 직급, 짧은 소개 및 소셜 링크
2. **About** - 경력 요약 및 개인정보
3. **Experience** - 근무 경력 (타임라인)
4. **Skills** - 기술 스택 (언어, 프레임워크, 도구)
5. **Projects** - 포트폴리오 프로젝트
6. **Social** - SNS 링크 (GitHub, YouTube, Instagram, LinkedIn, Twitter, Tistory, Notion, Email)
7. **Contact** - 연락처 정보 및 문의 폼

## 🌙 다크모드

- 자동: 시스템 설정 감지 (`prefers-color-scheme`)
- 수동: 헤더의 토글 버튼으로 전환
- 지속: localStorage에 저장되어 새로고침 후에도 유지

## 📱 반응형 디자인

- **모바일**: 375px 이상
- **태블릿**: 768px 이상
- **데스크톱**: 1024px 이상
- **와이드**: 1280px 이상

모든 해상도에서 테스트되었습니다.

## ✨ JavaScript 기능

### ThemeManager
- 다크모드 토글
- localStorage 저장
- 시스템 설정 감지

### NavigationManager
- 부드러운 스크롤 (smooth scroll)
- 현재 섹션 감지
- 모바일 메뉴 토글

### ScrollManager
- 스크롤 진행도 표시 (상단 진행 바)
- 성능 최적화 (requestAnimationFrame)

### AnimationManager
- Fade-in 애니메이션 (IntersectionObserver)
- 스킬 바 애니메이션

### FormManager
- 필드 검증 (필수, 이메일)
- 폼 전송 (로컬 시뮬레이션)
- 오류 메시지 표시

## 🧪 테스트

Jest를 사용한 단위 테스트:

```bash
# 테스트 실행
npm test

# 감시 모드
npm test:watch
```

테스트 범위:
- ThemeManager (다크모드 토글)
- FormManager (필드 검증)
- ScrollManager (진행도 계산)
- AnimationManager (페이드인, 스킬 바)
- NavigationManager (활성 링크)

## ♿ 접근성 (Accessibility)

- ARIA 레이블 및 역할 적용
- 색상 대비율 4.5:1 이상 준수
- 키보드 네비게이션 지원 (Tab, Enter)
- Focus visible 스타일 적용
- 시맨틱 HTML5 사용

```bash
# 접근성 검사
npm run a11y
```

## 🔍 SEO 최적화

- 메타 태그 (description, keywords, og:)
- 시맨틱 HTML 구조
- 모바일 뷰포트 메타 태그
- 구조화된 데이터 (가능한 경우)

## 🚀 배포

### GitHub Pages

```bash
# 빌드
npm run build

# gh-pages 브랜치에 배포
git add dist/
git commit -m "build: production deployment"
git push origin main
```

URL: `https://username.github.io/developer-resume`

### Netlify

1. GitHub 저장소 연결
2. Build command: `npm run build`
3. Publish directory: `.` (루트)
4. 자동 배포 활성화

### Vercel

1. GitHub 저장소 연결
2. 프레임워크: Other (Static)
3. 자동 배포 활성화

## 📝 커스터마이징

### 콘텐츠 수정

`index.html`의 각 섹션에서 다음 항목을 수정하세요:

- 이름, 직급, 이메일 (Hero 섹션)
- 경력 정보 (Experience 섹션)
- 기술 스택 (Skills 섹션)
- 프로젝트 정보 (Projects 섹션)
- SNS 링크 (Social 섹션)

### 스타일 커스터마이징

1. **색상**: `tailwind.config.js`의 `colors.primary` 변경
2. **폰트**: `tailwind.config.js`의 `fontFamily` 변경
3. **커스텀 CSS**: `styles/style.css` 수정

### 프로필 사진 추가

`assets/images/profile.webp` (또는 jpg) 파일을 추가하고 Hero 섹션의 `<img>` 태그를 업데이트하세요.

## 📊 Lighthouse 점수 목표

- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 90

## 🤝 기여

이 포트폴리오는 개인 프로젝트입니다. 질문이나 피드백은 이슈로 제출해주세요.

## 📄 라이선스

MIT License

## 📞 연락처

- 이메일: minjun.kim@example.com
- GitHub: https://github.com/kiminjun
- LinkedIn: https://linkedin.com/in/kiminjun

---

**마지막 업데이트**: 2026-03-20

Built with ❤️ using HTML, TailwindCSS, and JavaScript
