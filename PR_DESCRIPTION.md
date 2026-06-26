# [HappyGogildong_김규현] - 자기소개 페이지 구성

> 이 문서는 `.github/pull_request_template.md` 양식에 맞춰 작성한 PR 본문 예시입니다.
> PR 생성 시 아래 내용을 복사하여 사용하면 됩니다.

## 완료 작업 목록

- `instruction.md`의 구성요소(Hero / Contact / Project / Education / Certifications)를 기반으로 자기소개 페이지 구현
- `index.html` 작성
  - **상단 고정 네비게이션 바**
    - 좌측: `Project` / `Education` / `Certifications` 카테고리 이동 버튼
    - 우측: `김규현` 이름 버튼 (클릭 시 Hero 섹션으로 이동)
  - **Hero**: 이름, 한 줄 소개("충남대학교 컴퓨터융합학부 4학년 김규현입니다. 백엔드 개발과 AI Agent에 관심이 있습니다"), 핵심 기술(Java / Spring / Python), GitHub·이메일 연락처
  - **Project**: Pet WeWork(반려견 산책로 추천 앱) — 기간, 사용 기술, 팀 규모, GitHub 저장소 링크 연결
  - **Education**
    - 충남대학교 컴퓨터융합학부 (2021 – 현재)
    - 카카오테크캠퍼스 백엔드 트랙 수료 (2025.04 – 2025.11)
  - **Certifications**: SQLD
- `style.css` 작성
  - Toss(toss.tech) 스타일의 화이트 배경 · 깔끔한 회색 박스 UI
  - 고정·반투명 블러 네비게이션 바, 알약형 이름 버튼
  - 카드 UI, 태그/뱃지, hover 인터랙션, 부드러운 스크롤
  - 고정 바에 섹션이 가려지지 않도록 `scroll-margin-top` 오프셋 처리
  - 모바일 대응 반응형 레이아웃(`@media`)
- 동작 화면 스크린샷: _(브라우저에서 `index.html`을 연 화면을 첨부)_

## 설계 과정

- 한 페이지(single page) 정적 사이트로 구성하여 별도 빌드 도구 없이 브라우저로 바로 확인 가능하도록 설계
- 구조와 스타일을 분리: 마크업은 `index.html`, 스타일은 `style.css`로 관리
- 시맨틱 태그(`nav`, `header`, `section`, `article`, `footer`)와 BEM 네이밍으로 가독성·유지보수성 확보
- 색상·반경·그림자 등 반복 값은 CSS 변수(`:root`)로 추출하여 테마 변경이 쉽도록 구성
- 앵커(`#hero`, `#project` 등) 기반 네비게이션으로 JavaScript 없이 섹션 이동 구현
- Toss 디자인을 참고해 화이트 배경 + 연한 회색 박스 + 단일 포인트 컬러(블루)로 단조롭지 않으면서 깔끔한 톤 유지

## AI를 활용한 부분

- `instruction.md`의 구성요소를 페이지 섹션 구조로 매핑하는 과정에서 AI 활용
- HTML/CSS 마크업 및 Toss 스타일(화이트 배경, 회색 박스) 디자인 초안 생성에 AI 활용
- 고정 네비게이션 바, 반응형 레이아웃, 접근성을 고려한 시맨틱 마크업 제안 반영

## 새로 알게 된 것

- CSS 변수(`:root`)를 활용하면 색상·간격 등 디자인 토큰을 한 곳에서 관리할 수 있어 일관성과 유지보수성이 높아진다는 점
- BEM 네이밍 컨벤션으로 클래스 의미를 명확히 하여 스타일 충돌을 줄일 수 있다는 점
- `position: sticky`와 `backdrop-filter: blur()`를 조합하면 JavaScript 없이도 반투명 고정 네비게이션 바를 구현할 수 있다는 점
- 고정 헤더가 있을 때 앵커 이동 시 `scroll-margin-top`으로 가림 현상을 간단히 해결할 수 있다는 점
- `scroll-behavior: smooth`만으로 부드러운 섹션 이동을 구현할 수 있다는 점
