# Plan: 자기소개 페이지 (이승현 / NAVER AI Agent 챌린지)

- Source spec: `.omc/specs/deep-interview-about-me-page.md`
- Mode: consensus (RALPLAN-DR short) · --direct
- Status: **pending approval** (consensus 완료: Architect APPROVE + Critic APPROVE, 반복 2)

## Requirements Summary
바닐라 HTML/CSS만으로 단일 페이지 자기소개 사이트를 제작한다. NAVER AI Agent 챌린지
심사위원이 대상이며, 이승현 개발자의 역량(AI/Agent 중심)과 비전형 목표를 전달한다.
선행 작업으로 NAVER 웹 디자인을 웹 서치로 분석해 `design.md`(디자인 토큰)를 작성하고,
그 미니멀·클린 시스템을 페이지에 적용한다.

## RALPLAN-DR Summary

### Principles (5)
1. **제약 우선**: JS 0줄. 바닐라 HTML + CSS만. 외부 프레임워크 금지.
2. **심사위원 가독성**: 첫 화면에서 역량·목표가 즉시 읽혀야 한다.
3. **디자인 토큰 우선**: 색·여백·타이포는 `design.md`에 먼저 정의 후 CSS에 매핑.
4. **단일 파일 완결성**: 열면 바로 동작, 외부 의존성·깨짐 없음.
5. **반응형 기본**: 모바일/데스크톱 모두 깔끔.

### Decision Drivers (top 3)
1. JS 금지 제약 → 인터랙션은 CSS만으로(`:hover`/`transition`/`scroll-behavior:smooth`). **네비는 앵커 링크만 사용하고, `:target`·체크박스 핵으로 콘텐츠를 숨기지 않는다(스캔성·접근성 보호).**
2. NAVER 톤 일관성이 합격 기준 → 토큰을 코드보다 먼저 확정.
3. 심사 시간 짧음 → 정보 밀도와 스캔 용이성.

### Viable Options

**Option A — 단일 `index.html`에 `<style>` 인라인 (권장)**
- Pros: 진짜 "단일 파일 완결성" 합격 기준 직접 충족, 배포·제출 단순, file:// 로도 동작.
- Cons: 파일 하나가 길어짐, 스타일 재사용성 낮음.

**Option B — `index.html` + 별도 `styles.css`**
- Pros: 관심사 분리, CSS 가독성·유지보수 우수.
- Cons: 파일 2개. file:// 로 열어도 상대경로 CSS는 정상 로드되므로 완결성은 유지되나 "단일 파일" 기준에는 덜 부합.

**선택: Option A** — 합격 기준의 "단일 파일 완결성"을 가장 직접적으로 만족시키고 제출이 단순. (CSS는 길어지지만 섹션별 주석으로 관리)

### Invalidation Rationale (rejected)
- CSS 프레임워크(Tailwind/Bootstrap): "바닐라 CSS만" 제약 위반 → 즉시 탈락.
- JS 기반 SPA/애니메이션 라이브러리: "JS 금지" 제약 위반 → 즉시 탈락.

## Acceptance Criteria (스펙 상속, 테스트 가능)
- [ ] 기존 repo-root `index.html`(빈 플레이스홀더)을 **같은 경로에서 교체(in-place)**하여 채운다.
- [ ] `index.html`을 브라우저(및 file://)로 열면 JS 없이 렌더 깨짐·리소스 404가 0이다.
- [ ] Hero / About / Skills / Goals / Contact 5개 섹션이 내용과 함께 존재한다.
- [ ] 360px(모바일)~1280px(데스크톱) 폭에서 레이아웃이 깨지지 않는다 (반응형).
- [ ] `design.md`의 NAVER 기반 토큰(색/여백/타이포)이 CSS 변수로 반영되어 일관된다.
- [ ] 본문/링크 텍스트는 WCAG-AA 대비(≥4.5:1)를 충족한다 — **`#03C75A`를 흰 배경 본문 텍스트 색으로 사용 금지**(그린은 배경/대형 액센트로만).
- [ ] nav 링크 등 포커스 가능한 요소에 **가시적 `:focus` 표시**가 있다(키보드 탐색).
- [ ] Skills가 AI/Agent 중심 기술을 칩/태그로 나열한다.
- [ ] Goals가 비전/가치관형 메시지로 제시된다.
- [ ] Contact에 GitHub, LinkedIn 링크(플레이스홀더 허용)가 있다.
- [ ] HTML이 시맨틱 태그(`header`, `section`, `nav`, `footer`) + `<title>`·meta description·`lang="ko"`·`alt`를 갖춘다.
- [ ] 외부 폰트/CDN 미사용(시스템 폰트 스택만) → 오프라인/`file://`에서도 완결.
- [ ] `design.md`는 토큰 출처 기록물로 repo에 함께 커밋되어 남는다.

## Implementation Steps
1. **NAVER 디자인 분석 → `design.md` 작성**
   - 웹 서치로 NAVER 메인/디자인 가이드의 색(시그니처 그린 #03C75A 계열), 타이포, 여백, 카드/버튼 스타일 조사.
   - 산출: `design.md` — color tokens, spacing scale, font stack, radius, 미니멀 클린 규칙.
2. **HTML 골격 작성** — 기존 repo-root `index.html`을 **in-place 교체**
   - `lang="ko"`, `<title>`, meta viewport + description, 시맨틱 구조: `header`(Hero) → `section`×4(About/Skills/Goals/Contact) → `footer`.
   - 상단 앵커 내비게이션(`<nav>` + `#id` 링크 + `scroll-behavior:smooth`만). `:target`/체크박스 핵 금지.
   - favicon은 인라인 SVG data-URI 또는 명시적 생략(404 방지).
3. **CSS 토큰 정의** (`:root` CSS 변수)
   - **전체 `:root` 토큰 블록을 `<style>` 최상단에 배치**하고, 각 변수에 `design.md` 출처를 주석으로 매핑(토큰 일치 감사 용이).
   - `design.md` 토큰을 `--color-*`, `--space-*`, `--font-*`(시스템 폰트 스택) 변수로 매핑.
4. **섹션별 스타일링**
   - Hero: 이름 + 태그라인, 강한 첫인상. Skills: 칩/태그 그리드. 나머지: 카드/타이포 중심.
5. **반응형**
   - 모바일 우선 + `@media (min-width: 768px)` 확장. 그리드는 `flex`/`grid` + `clamp()`.
6. **콘텐츠 채우기 + 플레이스홀더 확인**
   - 기술명(Python, LLM API, LangChain/Agent, RAG 등)과 GitHub/LinkedIn URL은 초안 플레이스홀더로 넣고 사용자 확인.
7. **검증** (아래 Verification).

## Risks and Mitigations
| Risk | Mitigation |
|------|------------|
| NAVER 브랜드 컬러 그대로 사용 시 표절/상표 오해 (제출처가 NAVER 본사) | NAVER는 "원칙(여백·타이포·미니멀) 참고"로만 사용. 시그니처 그린은 페이지 지배색이 아닌 절제된 액센트로만. **NAVER 로고/워드마크/브랜드 자산 재현 절대 금지** — "inspired by, not copied". |
| JS 금지로 인터랙션 빈약 | CSS `:hover`/`transition`/`scroll-behavior:smooth`로 충분한 동적 느낌 부여. |
| 플레이스홀더(기술명/URL)가 그대로 제출됨 | 6단계에서 사용자 확인 게이트 명시, 미확인 시 제출 보류 경고. |
| 단일 파일 CSS 비대화 | 섹션 주석 + 논리적 순서로 관리. |

## Verification Steps
1. 브라우저와 `file://`로 `index.html` 열어 렌더 깨짐·리소스 404가 0인지 확인.
2. DevTools 반응형 모드에서 360/768/1280px 확인.
3. 5개 섹션·콘텐츠·링크 존재 체크.
4. `design.md` 토큰 ↔ `<style>` 최상단 `:root` 변수 일치 점검.
5. HTML 유효성/시맨틱·`<title>`·lang·alt 점검.
6. 대비 점검: 본문/링크 텍스트 ≥4.5:1, `#03C75A`가 흰 배경 본문 텍스트로 쓰이지 않음.
7. Tab 키로 nav 순회하며 가시적 `:focus` 표시 확인.

## ADR
- **Decision**: 단일 `index.html` + 인라인 `<style>`(상단 `:root` 토큰 블록), 바닐라 HTML/CSS, JS 0줄, NAVER 분석 기반 `design.md` 토큰 적용.
- **Drivers**: JS 금지 제약 / "단일 파일 완결성" 합격 기준 / NAVER 톤 일관성 / 짧은 심사 시간의 스캔성.
- **Alternatives considered**: (B) `index.html`+별도 `styles.css` — 관심사 분리 우수하나 "단일 파일" 기준에 덜 부합, 토큰 감사성은 상단 `:root` 블록 배치로 A에서도 확보. CSS 프레임워크/JS — 제약 위반으로 무효.
- **Why chosen**: 합격 기준(단일 파일 완결성)을 직접 충족하면서, `:root` 토큰 블록 상단 배치로 B의 유일한 강점(토큰 감사성)까지 흡수.
- **Consequences**: CSS가 한 파일에 길게 들어감(섹션 주석으로 관리). 배포·제출 단순.
- **Follow-ups**: 실행 시 ①기술명 ②GitHub/LinkedIn URL 플레이스홀더를 사용자 확인 후 확정. NAVER 그린 대비·접근성 최종 점검.

## Confirmed Values (사용자 확정, 플레이스홀더 해소)
- **GitHub:** https://github.com/seunghyeon-L
- **LinkedIn:** https://www.linkedin.com/in/%EC%8A%B9%ED%98%84-%EC%9D%B4-5808a63b6/
- **Skills:** C, C++, Python, Java, JavaScript, LangChain (AI/Agent 강조: Python·LangChain)
- **About 본문:** 사용자 미제공 → 태그라인 기반 초안 작성("AI agent를 통해 세상을 만들어가는 개발자. 이승현").

## Changelog (consensus iteration 1 반영)
- Driver #1에서 `:target` 제거 → 앵커 전용 네비 명시(Architect #2, Critic Major #1).
- 상단 `:root` 토큰 블록 + design.md 출처 주석 매핑 추가(Architect #1).
- NAVER 트레이드마크 완화 강화: 로고/워드마크 재현 금지 명시(Architect #3, Critic Minor #1).
- WCAG-AA 대비 + 가시적 `:focus` 합격/검증 항목 추가(Architect #4, Critic Major #2).
- `index.html` in-place 교체 명시(Architect #5, Critic Major #3).
- `<title>`/meta description, favicon 404 방지, 시스템 폰트 전용, design.md 커밋 보존 추가(Critic What's Missing).
- 검증 1단계 "콘솔 오류" → "렌더 깨짐·404"로 정정(Critic Minor #2).
