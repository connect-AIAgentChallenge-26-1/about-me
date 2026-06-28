<!--
## PR 작성 전 체크 리스트

- `타이틀`은 "[루카스아이디_실명] - 이번 작업을 한 문장의 메시지로 요약한 것"으로 작성합니다.
    - 예시) [crong_윤솔빈] - 이거 접니다
- `완료 작업 목록`을 기록합니다.
    - 완료한 작업을 정리해서 작성해주세요
    - 동작 화면 스크린샷을 포함합니다.
- `AI를 활용한 부분`
    - 어떤 부분을 어떻게 활용했는지 자유롭게 작성하세요.
- `새로 알게 된 것`
    - 새롭게 알게 된 개념이나 사실을 자유롭게 작성합니다.
-->

## 완료 작업 목록

- 바닐라 HTML/CSS로 1페이지 자기소개 사이트 제작
- 섹션 구성: Hero / Marquee / About / Projects / Skills / Contact / Footer
- 시맨틱 태그(`<header>` `<section>` `<footer>`)로 구조화
- CSS 변수로 색·폰트·여백 디자인 토큰화
- `@keyframes`로 Marquee·등장 애니메이션 구현 (JS 라이브러리 없이)
- `:hover` 오버레이로 프로젝트 문제/접근/결과 표시
- CSS Grid + `@media` 반응형 (데스크탑 3~4열 → 모바일 1열)

<!-- 여기 스크린샷 첨부 -->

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

- CSS 변수로 디자인 토큰 관리하는 법
- `mix-blend-mode: difference`로 배경 위 헤더 글자색 자동 반전
- `background-attachment: fixed`로 가벼운 패럴랙스 효과
- `@keyframes`로 JS 없이 애니메이션 구현
- System32 내부 파일은 Claude Code로 쓰기 불가 (보호 폴더라 권한 거부 → 작업 폴더를 밖으로 옮겨야 함)
