# Design System — 이승현 자기소개 페이지

> NAVER 웹 디자인을 **참고(inspired by, not copied)**한 미니멀·클린 디자인 토큰.
> NAVER 로고/워드마크/브랜드 자산은 재현하지 않으며, 시그니처 그린은 **절제된 액센트**로만 사용한다.
> 출처(웹 서치): NAVER 브랜드 가이드 — 시그니처 그린 `#03C75A`, 본문 `#222222`, 보조 `#666666`, Gothic 계열 타이포.

## 1. 디자인 원칙 (NAVER 톤 차용)
- **여백 우선**: 넉넉한 화이트 스페이스로 정보 밀도를 낮추고 스캔성을 높인다.
- **그린은 액센트만**: `#03C75A`는 강조(버튼/구분선/하이라이트)에만. 본문 텍스트 색으로는 **사용 금지**(흰 배경 대비 약 2.3:1 → WCAG-AA 미달).
- **고대비 텍스트**: 본문은 `#222222`, 보조는 `#666666` (모두 흰 배경에서 AA 충족).
- **단정한 타이포**: 한국어 친화 시스템 고딕 스택. 외부 폰트/CDN 미사용.
- **카드/구획**: 미세한 라운드 + 옅은 보더/섀도로 섹션 구분.

## 2. Color Tokens
| 토큰 | 값 | 용도 | 비고 |
|------|-----|------|------|
| `--color-brand` | `#03C75A` | 액센트(버튼, 강조 보더, 칩 hover) | NAVER 시그니처 그린, 절제 사용 |
| `--color-brand-dark` | `#02A94B` | 액센트 hover/active(배경/대형) | |
| `--color-brand-text` | `#017A37` | 작은 그린 텍스트 라벨(eyebrow/tag) | 흰 배경 AA ≥4.5:1 |
| `--color-brand-soft` | `#E7F9EF` | 칩/배지 배경(연한 그린) | 그린 위 흰 텍스트 또는 진한 텍스트 |
| `--color-text` | `#222222` | 본문 기본 텍스트 | 흰 배경 대비 AA+ |
| `--color-text-sub` | `#666666` | 보조 텍스트/캡션 | 흰 배경 대비 AA |
| `--color-bg` | `#FFFFFF` | 페이지 배경 | |
| `--color-bg-alt` | `#F7F8FA` | 섹션 교차 배경 | 미세 대비 |
| `--color-border` | `#EAEBEE` | 카드/구분선 | |
| `--color-on-brand` | `#FFFFFF` | 그린 배경 위 텍스트 | 대비 충족 |

## 3. Typography
- **Font stack (시스템 전용, CDN 없음)**:
  `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Segoe UI", Roboto, sans-serif`
- **Scale (clamp 반응형)**:
  | 토큰 | 값 | 용도 |
  |------|-----|------|
  | `--fs-hero` | `clamp(2rem, 6vw, 3.5rem)` | Hero 이름 |
  | `--fs-h2` | `clamp(1.5rem, 3.5vw, 2rem)` | 섹션 제목 |
  | `--fs-body` | `clamp(1rem, 2.2vw, 1.125rem)` | 본문 |
  | `--fs-small` | `0.875rem` | 캡션/칩 |
- **Weight**: 본문 400, 강조/제목 700. **Line-height**: 본문 1.7, 제목 1.25.

## 4. Spacing Scale
| 토큰 | 값 |
|------|-----|
| `--space-1` | `0.5rem` |
| `--space-2` | `1rem` |
| `--space-3` | `1.5rem` |
| `--space-4` | `2.5rem` |
| `--space-5` | `4rem` |
| `--space-section` | `clamp(3rem, 8vw, 6rem)` (섹션 상하 패딩) |
| `--maxw` | `880px` (콘텐츠 최대 너비, 중앙 정렬) |

## 5. Radius / Border / Shadow / Motion
- `--radius`: `12px` (카드), `999px` (칩/버튼).
- `--border`: `1px solid var(--color-border)`.
- `--shadow`: `0 2px 12px rgba(0,0,0,0.05)` (옅게, 미니멀).
- **Motion**: `transition: 0.2s ease;` (hover/focus). `scroll-behavior: smooth;` (앵커 네비). JS 없음.

## 6. 접근성 규칙
- 본문/링크 텍스트 대비 ≥ 4.5:1. `#03C75A`는 텍스트 색으로 금지(배경/대형 액센트만).
- 모든 포커스 가능한 요소에 가시적 `:focus-visible` 윤곽(`outline: 2px solid var(--color-brand); outline-offset: 2px`).
- `lang="ko"`, 이미지 `alt`, 시맨틱 태그(`header`/`nav`/`section`/`footer`).

## 7. 컴포넌트 가이드
- **Nav**: 상단 앵커 링크(`#about` 등) + `scroll-behavior: smooth`. `:target`/체크박스 핵 금지.
- **Hero**: 이름(`--fs-hero`) + 태그라인(`--color-text-sub`), 좌측 그린 액센트 바.
- **Skill chip**: `--color-brand-soft` 배경 + `--color-text`, 라운드 `999px`, hover 시 그린 보더.
- **Card**: `--color-bg` + `--border` + `--radius` + `--shadow`.
- **Button/Link(Contact)**: 그린 배경 + 흰 텍스트 또는 그린 보더 아웃라인.
