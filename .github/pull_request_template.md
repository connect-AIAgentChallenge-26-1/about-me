## 완료 작업 목록

- 바닐라 HTML/CSS로 1페이지 자기소개 사이트 제작
- 섹션 구성: Hero / Marquee / About / Projects / Skills / Contact / Footer
- 시맨틱 태그(`<header>` `<section>` `<footer>`)로 구조화
- CSS 변수로 색·폰트·여백 디자인 토큰화
- `@keyframes`로 Marquee·등장 애니메이션 구현 (JS 라이브러리 없이)
- `:hover` 오버레이로 프로젝트 문제/접근/결과 표시
- CSS Grid + `@media` 반응형 (데스크탑 3~4열 → 모바일 1열)


## 설계 과정

- 기존에 만든 React + Tailwind 자기소개 페이지를 참고 원본으로 사용
- 프레임워크 제거 → 순수 HTML/CSS로 재구성
- Tailwind 유틸 클래스 → 클래스 기반 CSS로 이전
- Motion(JS 애니메이션) → CSS `@keyframes` / `transition`으로 대체

## AI를 활용한 부분

- Claude Code로 원본 페이지 분석 → 디자인 토큰·구조 추출
- 마크업·CSS 작성 자동화
- 원본 이미지 에셋 복사, 로컬 서버로 렌더링 검증

## 새로 알게 된 것

- `mix-blend-mode: difference`로 배경 위 헤더 글자색 자동 반전
- `background-attachment: fixed`로 가벼운 패럴랙스 효과
- `@keyframes`로 JS 없이 애니메이션 구현
- System32 내부 파일은 Claude Code로 쓰기 불가 (보호 폴더라 권한 거부 → 작업 폴더를 밖으로 옮겨야 함)
- 다른 repo에서 fork를 해온 후에 코드 작업 후 기존 upstream repo로 pr을 보내는 작업을 처음 경험
- 협업 과정에서 git, github 시스템을 제대로 자세히 이해하는 것이 필요하다고 느낌
