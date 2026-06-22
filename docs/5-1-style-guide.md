# TodoList Style Guide

이 문서는 첨부된 GitHub 저장소 화면 스크린샷의 UI 스타일을 분석해 TodoList 앱에 맞게 재해석한 스타일 가이드다.  
기준 문서:

- [1-prd.md](C:\_vibe\todolist\docs\1-prd.md)
- [5-wireframe.md](C:\_vibe\todolist\docs\5-wireframe.md)

## 스타일 방향

스크린샷의 핵심 특징은 아래와 같다.

- 밝은 회백색 캔버스 위에 흰색 표면을 얹는 구조
- `1px` 경계선으로 영역을 구분하는 방식
- 과한 그림자보다 정돈된 정보 밀도와 선명한 위계
- 작은 radius, 절제된 인터랙션, 기능 중심 색상
- neutral 중심 UI 위에 제한된 강조색만 사용하는 패턴

TodoList 앱에는 이를 아래처럼 적용한다.

- 전체 분위기: `GitHub Utility` 계열의 실용적이고 정돈된 UI
- 핵심 액션: 빠른 할 일 입력과 저장이 가장 먼저 보이도록 설계
- 표면 구분: 그림자보다 보더와 배경 톤 차이를 우선
- 강조색: Primary는 GitHub식 녹색 CTA, Secondary는 GitHub식 파란 포커스/링크 계열
- 완료 상태: 색상만이 아니라 체크 아이콘, 취소선, 명도 감소를 함께 사용

---

## 1. 색상 팔레트

### 의미별 팔레트

| 분류 | Light | Dark | 용도 |
|---|---|---|---|
| Primary | `#2da44e` | `#2ea043` | 주요 CTA, 저장, 추가 |
| Primary Hover | `#2c974b` | `#238636` | Primary hover |
| Secondary | `#0969da` | `#2f81f7` | 링크, 포커스, 선택 상태 |
| Secondary Soft | `#ddf4ff` | `#0c2d6b` | 선택 배경, 정보 강조 |
| Neutral Canvas | `#f6f8fa` | `#0d1117` | 페이지 배경 |
| Neutral Surface | `#ffffff` | `#161b22` | 카드, 패널, 폼 배경 |
| Neutral Subtle | `#f6f8fa` | `#21262d` | hover, 보조 배경 |
| Neutral Border | `#d0d7de` | `#30363d` | 기본 보더 |
| Neutral Border Strong | `#8c959f` | `#6e7681` | 강한 구분선 |
| Text Primary | `#1f2328` | `#e6edf3` | 기본 본문 |
| Text Secondary | `#656d76` | `#8d96a0` | 메타데이터 |
| Text Subtle | `#8c959f` | `#6e7681` | placeholder, disabled |
| Success | `#1a7f37` | `#3fb950` | 완료, 성공 메시지 |
| Error | `#cf222e` | `#f85149` | 삭제, 오류 |
| Warning | `#9a6700` | `#d29922` | 마감 임박, 주의 |

### Tailwind 커스텀 색상 설정

권장 전략은 의미 기반 토큰을 Tailwind에서 직접 사용하는 것이다.

```js
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2da44e',
          hover: '#2c974b',
          dark: '#2ea043',
          darkHover: '#238636',
        },
        secondary: {
          DEFAULT: '#0969da',
          soft: '#ddf4ff',
          dark: '#2f81f7',
          darkSoft: '#0c2d6b',
        },
        neutral: {
          canvas: '#f6f8fa',
          surface: '#ffffff',
          subtle: '#f6f8fa',
          border: '#d0d7de',
          borderStrong: '#8c959f',
          text: '#1f2328',
          textSecondary: '#656d76',
          textSubtle: '#8c959f',
        },
        success: {
          DEFAULT: '#1a7f37',
          dark: '#3fb950',
        },
        error: {
          DEFAULT: '#cf222e',
          dark: '#f85149',
        },
        warning: {
          DEFAULT: '#9a6700',
          dark: '#d29922',
        },
      },
      boxShadow: {
        overlay: '0 8px 24px rgba(140, 149, 159, 0.2)',
        dialog: '0 16px 32px rgba(31, 35, 40, 0.2)',
      },
      borderRadius: {
        sm: '4px',
        md: '6px',
        lg: '8px',
        xl: '12px',
      },
    },
  },
  plugins: [],
};
```

### 색상 사용 원칙

- Primary는 `저장`, `추가`, `계정 만들기` 같은 확정 액션에만 사용한다.
- Secondary는 링크, 선택 탭, 포커스 링, 강조 텍스트에 사용한다.
- Neutral은 대부분의 화면 구조를 담당한다.
- Success는 완료 상태와 성공 메시지에만 사용한다.
- Error는 삭제와 검증 오류에만 사용한다.

---

## 2. 타이포그래피

### 폰트 패밀리

GitHub 화면의 실용적인 시스템 UI 톤을 유지하기 위해 웹폰트보다 시스템 폰트를 우선한다.

```text
font-sans:
-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans KR", Helvetica, Arial, sans-serif
```

Tailwind 기준:

```html
class="font-sans"
```

### 사이즈 스케일

| 용도 | Tailwind 클래스 | 비고 |
|---|---|---|
| 페이지 타이틀 | `text-2xl` | 데스크톱 상단 제목 |
| 섹션 타이틀 | `text-lg` | 카드/패널 제목 |
| 주요 액션 라벨 | `text-sm` | 버튼, 탭 |
| 기본 본문 | `text-sm` | 목록 본문, 입력 |
| 메타데이터 | `text-xs` | 마감일, 우선순위, 힌트 |
| 보조 설명 | `text-xs` | 폼 안내문 |

### 굵기

| 용도 | Tailwind 클래스 |
|---|---|
| 페이지 타이틀 | `font-semibold` |
| 섹션 타이틀 | `font-semibold` |
| 할 일 제목 | `font-medium` |
| 일반 본문 | `font-normal` |
| 메타데이터 | `font-normal` |
| 오류 메시지 | `font-medium` |

### 줄간격

| 용도 | Tailwind 클래스 |
|---|---|
| 제목 | `leading-7` |
| 섹션 제목 | `leading-6` |
| 본문 | `leading-5` |
| 메타/힌트 | `leading-4` |

### 권장 타이포 조합

- 앱 타이틀: `text-xl font-semibold leading-7 text-neutral-text dark:text-neutral-100`
- 섹션 헤더: `text-base font-semibold leading-6`
- Todo 제목: `text-sm font-medium leading-5`
- 메타데이터: `text-xs leading-4 text-neutral-textSecondary`
- 오류 텍스트: `text-xs font-medium leading-4 text-error`

---

## 3. 공통 컴포넌트 스타일

### 버튼

#### Primary Button

용도:

- 로그인
- 회원가입
- 할 일 추가
- 저장

Tailwind 클래스:

```html
class="inline-flex min-h-10 items-center justify-center rounded-md border border-primary bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:border-primary-dark dark:bg-primary-dark dark:hover:bg-primary-darkHover"
```

#### Secondary Button

용도:

- 취소
- 세부 정보 펼치기
- 일반 보조 액션

Tailwind 클래스:

```html
class="inline-flex min-h-10 items-center justify-center rounded-md border border-neutral-border bg-neutral-surface px-4 py-2 text-sm font-medium text-neutral-text transition-colors hover:bg-neutral-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
```

#### Danger Button

용도:

- 삭제
- 계정 제거

Tailwind 클래스:

```html
class="inline-flex min-h-10 items-center justify-center rounded-md border border-error bg-error px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:bg-error-dark dark:border-error-dark"
```

### 입력폼

#### 기본 상태

```html
class="min-h-10 w-full rounded-md border border-neutral-border bg-neutral-surface px-3 py-2 text-base text-neutral-text placeholder:text-neutral-textSubtle focus:outline-none md:text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-400"
```

#### 포커스 상태

```html
class="focus:border-secondary focus:ring-2 focus:ring-secondary/20"
```

#### 에러 상태

```html
class="border-error focus:border-error focus:ring-error/20"
```

#### 라벨 / 힌트 / 에러 텍스트

- 라벨: `block text-sm font-medium text-neutral-text mb-1.5`
- 힌트: `mt-1 text-xs text-neutral-textSecondary`
- 에러: `mt-1.5 text-xs font-medium text-error`

### 카드 / 리스트 아이템

#### 카드

용도:

- 인증 카드
- 수정 패널
- 다이얼로그

```html
class="rounded-lg border border-neutral-border bg-neutral-surface shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
```

#### 리스트 아이템

GitHub 화면처럼 각 row를 강하게 띄우기보다, 구분선 기반 리스트를 우선 사용한다.

```html
class="flex gap-3 border-b border-neutral-border px-3 py-3 last:border-b-0 hover:bg-neutral-subtle/70 dark:border-neutral-700 dark:hover:bg-neutral-800/80"
```

#### 완료된 리스트 아이템

```html
class="text-neutral-textSecondary opacity-80"
```

완료 제목:

```html
class="line-through decoration-neutral-textSubtle"
```

### 헤더 / 네비게이션

헤더는 GitHub 스크린샷처럼 얕은 배경, 하단 보더, 좌우 정렬 구조를 따른다.

#### 앱 헤더

```html
class="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-neutral-border bg-neutral-surface/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-neutral-surface/80 dark:border-neutral-700 dark:bg-neutral-900/90"
```

#### 상단 네비게이션 액션

```html
class="inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-neutral-textSecondary transition-colors hover:bg-neutral-subtle hover:text-neutral-text dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
```

#### 활성 탭 / 필터

```html
class="inline-flex min-h-8 items-center rounded-md border border-neutral-border bg-neutral-surface px-2.5 text-sm font-medium text-neutral-text shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
```

비활성 필터:

```html
class="inline-flex min-h-8 items-center rounded-md border border-transparent px-2.5 text-sm text-neutral-textSecondary hover:bg-neutral-subtle hover:text-neutral-text dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
```

---

## 4. 반응형 브레이크포인트 적용 기준 (sm / md / lg)

PRD의 최소 지원 해상도와 와이어프레임 구조를 반영해 아래 기준으로 사용한다.

### 기본 원칙

- 모바일 퍼스트
- 기본 클래스는 `360px ~ 639px`
- `sm`, `md`, `lg`는 구조 전환 지점으로 사용

### 브레이크포인트 기준

| 브레이크포인트 | Tailwind | 적용 기준 |
|---|---|---|
| Mobile Base | 기본 | 360px 이상, 단일 열 |
| Small | `sm:` | 640px 이상, 여백 증가 / 카드 폭 확장 |
| Medium | `md:` | 768px 이상, 빠른 입력 가로 배치 / 태블릿 구조 |
| Large | `lg:` | 1024px 이상, 생성 패널 + 목록 2열 |

### 적용 규칙

- `sm:`
  - 인증 카드 폭 확장
  - 버튼과 입력의 좌우 여백 증가
- `md:`
  - 메인 화면의 빠른 입력을 세로에서 가로 구조로 변경
  - 메타데이터를 좌우 배치
  - 수정 UI를 중앙 모달 또는 넓은 패널로 변경
- `lg:`
  - 좌측 생성 패널, 우측 목록의 2열 레이아웃 적용
  - 수정 UI를 우측 사이드 패널로 변경
  - 목록 폭을 제한해 가독성 유지

### 예시 클래스

메인 레이아웃:

```html
class="mx-auto w-full max-w-screen-2xl lg:grid lg:grid-cols-[320px_minmax(0,1fr)]"
```

빠른 입력 섹션:

```html
class="flex flex-col gap-3 md:flex-row md:items-start"
```

---

## 5. 다크모드 지원 여부 및 기준 색상

### 지원 여부

- 지원: `예`
- 전략: `class` 기반 다크모드
- 권장 설정:

```js
darkMode: 'class'
```

### 다크모드 기준

GitHub식 다크모드를 참고하되, 순수 검정보다 표면 단계와 경계선 유지에 집중한다.

### 다크모드 기준 색상

| 토큰 | Dark |
|---|---|
| Canvas | `#0d1117` |
| Surface | `#161b22` |
| Surface Subtle | `#21262d` |
| Border | `#30363d` |
| Border Strong | `#6e7681` |
| Text Primary | `#e6edf3` |
| Text Secondary | `#8d96a0` |
| Text Subtle | `#6e7681` |
| Primary | `#2ea043` |
| Secondary | `#2f81f7` |
| Success | `#3fb950` |
| Error | `#f85149` |

### 다크모드 컴포넌트 적용 기준

- 배경:
  - `dark:bg-neutral-900` 또는 의미 토큰 기반 `dark:bg-[#0d1117]`
- 카드:
  - `dark:bg-neutral-800 dark:border-neutral-700`
- 텍스트:
  - `dark:text-neutral-100`
- 보조 텍스트:
  - `dark:text-neutral-400`
- 포커스 링:
  - `dark:ring-secondary`

### 다크모드 사용 원칙

- 라이트 모드의 정보 구조를 그대로 유지한다.
- 그림자로 구분하지 말고 표면 색과 보더로 구분한다.
- 완료 상태는 너무 흐리게 만들지 않는다.
- 오류/완료/포커스 색은 라이트와 동일한 의미를 유지한다.

---

## 권장 공통 클래스 세트

반복 사용을 줄이기 위한 실전용 조합이다.

```css
@layer components {
  .ui-card {
    @apply rounded-lg border border-neutral-border bg-neutral-surface shadow-sm dark:border-neutral-700 dark:bg-neutral-800;
  }

  .ui-input {
    @apply min-h-10 w-full rounded-md border border-neutral-border bg-neutral-surface px-3 py-2 text-base text-neutral-text placeholder:text-neutral-textSubtle focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 md:text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-400;
  }

  .ui-input-error {
    @apply border-error focus:border-error focus:ring-error/20;
  }

  .ui-button-primary {
    @apply inline-flex min-h-10 items-center justify-center rounded-md border border-primary bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:border-primary-dark dark:bg-primary-dark dark:hover:bg-primary-darkHover;
  }

  .ui-button-secondary {
    @apply inline-flex min-h-10 items-center justify-center rounded-md border border-neutral-border bg-neutral-surface px-4 py-2 text-sm font-medium text-neutral-text transition-colors hover:bg-neutral-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700;
  }

  .ui-button-danger {
    @apply inline-flex min-h-10 items-center justify-center rounded-md border border-error bg-error px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 dark:bg-error-dark dark:border-error-dark;
  }

  .ui-list-row {
    @apply flex gap-3 border-b border-neutral-border px-3 py-3 last:border-b-0 hover:bg-neutral-subtle/70 dark:border-neutral-700 dark:hover:bg-neutral-800/80;
  }
}
```

## 최종 요약

- 스크린샷의 스타일은 `중립색 기반`, `얇은 보더`, `작은 radius`, `절제된 강조색`, `실용적 위계`로 요약된다.
- TodoList 앱은 그 패턴을 유지하되, 빠른 입력과 저장 액션을 더 선명하게 드러내야 한다.
- 따라서 `Neutral + Green Primary + Blue Secondary` 조합이 가장 적합하다.
- 다크모드는 지원하되, 색상 반전이 아니라 표면 단계 유지 방식으로 설계한다.
