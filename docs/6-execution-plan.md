# TodoList 앱 개발 실행계획

이 문서는 `docs/` 폴더의 산출물 전체를 기준으로 TodoList 앱 MVP를 실제 구현하기 위한 실행계획이다.  
참고 문서:

- [1-prd.md](C:\_vibe\todolist\docs\1-prd.md)
- [2-erd.md](C:\_vibe\todolist\docs\2-erd.md)
- [3-api-spec.yaml](C:\_vibe\todolist\docs\3-api-spec.yaml)
- [5-wireframe.md](C:\_vibe\todolist\docs\5-wireframe.md)
- [5-1-style-guide.md](C:\_vibe\todolist\docs\5-1-style-guide.md)

## 구현 기준

문서 간 불일치가 있는 부분은 아래 기준으로 확정한다.

- 인증은 MVP에 포함한다.
  - 이유: API 명세와 와이어프레임이 모두 JWT 인증을 전제로 하고 있다.
- DB는 `Supabase Postgres`를 사용한다.
  - 이번 MVP에서는 `Supabase Auth` 대신 `Express + bcrypt + JWT`로 인증을 직접 구현한다.
- ERD의 `users` 테이블은 인증 구현을 위해 `password_hash` 컬럼을 추가해서 사용한다.
- 프론트엔드는 `React + TypeScript + Vite + TailwindCSS`
- 백엔드는 `Express + TypeScript`
- 배포는 `Vercel`에 프론트엔드와 백엔드를 각각 별도 프로젝트로 배포한다.

## 권장 프로젝트 구조

```text
/
├─ apps/
│  ├─ web/                 # React + Vite + TailwindCSS
│  └─ api/                 # Express API
├─ packages/
│  ├─ config/              # 공통 tsconfig/eslint/prettier 설정
│  └─ types/               # 공통 타입, API DTO 타입
├─ docs/
├─ .env.example
├─ package.json
└─ pnpm-workspace.yaml
```

## 권장 환경변수

```text
# Root / shared
NODE_ENV=

# API
PORT=
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=
CORS_ORIGIN=

# Web
VITE_API_BASE_URL=
```

## 전체 일정 요약

- Task 0: `0.5 ~ 1일`
- Task 1: `2 ~ 3일`
- Task 2: `2 ~ 3일`
- Task 3: `1.5 ~ 2일`
- Task 4: `0.5 ~ 1일`

총 예상: `6.5 ~ 10일`

---

## Task 0: 환경 세팅

예상 소요 시간: `0.5 ~ 1일`

### 세부 작업 목록

- [x] 모노레포 구조 생성
  - `apps/web`
  - `apps/api`
  - `packages/config`
  - `packages/types`
- [x] 패키지 매니저 확정
  - 권장: `pnpm`
- [x] 루트 `package.json`과 워크스페이스 설정 작성
- [x] 프론트엔드 초기화
  - `Vite + React + TypeScript`
- [x] 백엔드 초기화
  - `Express + TypeScript`
- [x] 공통 개발 도구 설치
  - `typescript`
  - `eslint`
  - `prettier`
  - `dotenv`
- [x] 프론트엔드 패키지 설치
  - `react`
  - `react-dom`
  - `react-router-dom`
  - `tailwindcss`
  - `postcss`
  - `autoprefixer`
  - `@tanstack/react-query` 또는 동등한 API 상태 관리 도구
- [x] 백엔드 패키지 설치
  - `express`
  - `cors`
  - `zod`
  - `bcrypt`
  - `jsonwebtoken`
  - `pg`
  - `dotenv`
- [x] 테스트 도구 설치
  - 프론트: `vitest`, `@testing-library/react`
  - 백엔드: `vitest` 또는 `jest`, `supertest`
  - E2E: `playwright`
- [x] `.env.example` 작성
- [x] `apps/api/.env.local`, `apps/web/.env.local` 로컬 템플릿 작성
- [x] Tailwind 초기 설정 추가
- [x] [5-1-style-guide.md](C:\_vibe\todolist\docs\5-1-style-guide.md)의 토큰 기준으로 `tailwind.config.js` 초안 반영
- [x] 실행 스크립트 작성
  - `dev:web`
  - `dev:api`
  - `build:web`
  - `build:api`
  - `test`
- [x] API 명세를 구현 기준 계약으로 고정

### 완료 기준 (Definition of Done)

- `pnpm install` 후 프론트엔드와 백엔드가 각각 로컬에서 실행된다.
- `.env.example`만 보고 필요한 환경변수를 이해할 수 있다.
- Tailwind와 TypeScript가 정상 동작한다.
- 프로젝트 폴더 구조가 이후 Task를 수용할 수 있는 상태다.

### 다음 Task로 넘어가기 전 확인사항

- [x] `apps/web`, `apps/api`가 독립적으로 실행된다.
- [x] `.env`에 비밀값이 하드코딩되지 않았다.
- [x] 테스트 명령이 빈 테스트라도 실행된다.
- [x] API 베이스 URL, 포트, DB 연결 방식이 확정됐다.

---

## Task 1: DB & 백엔드

예상 소요 시간: `2 ~ 3일`

### 세부 작업 목록

- [ ] Supabase 프로젝트 생성
- [ ] Supabase Postgres 연결 문자열 확보
- [ ] DB 마이그레이션 방식 확정
  - SQL 파일 또는 마이그레이션 도구
- [ ] `users` 테이블 생성
  - `id`
  - `email`
  - `name`
  - `password_hash`
  - `created_at`
- [ ] `tasks` 테이블 생성
  - `id`
  - `user_id`
  - `title`
  - `description`
  - `due_date`
  - `priority`
  - `completed_at`
  - `created_at`
  - `updated_at`
- [ ] 제약조건 반영
  - 이메일 UNIQUE
  - title 공백-only 금지
  - priority 1~3 제한
  - `completed_at >= created_at`
  - `updated_at >= created_at`
- [ ] FK 및 삭제 정책 반영
  - `tasks.user_id -> users.id`
  - `ON DELETE CASCADE`
- [ ] 권장 인덱스 생성
  - `user_id + created_at DESC`
  - active/completed partial index
- [ ] `updated_at` 자동 갱신 트리거 구현
- [ ] DB 접근 레이어 작성
  - user repository
  - task repository
- [ ] Express 서버 기본 구조 작성
  - app
  - router
  - controller
  - service
  - middleware
  - validator
- [ ] 공통 에러 응답 포맷 구현
- [ ] 입력 검증 스키마 작성
  - register
  - login
  - createTask
  - updateTask
  - updateTaskCompletion
- [ ] 인증 기능 구현
  - `POST /auth/register`
  - `POST /auth/login`
  - `GET /auth/me`
- [ ] JWT 인증 미들웨어 구현
- [ ] Todo API 구현
  - `GET /tasks`
  - `POST /tasks`
  - `GET /tasks/{taskId}`
  - `PATCH /tasks/{taskId}`
  - `PATCH /tasks/{taskId}/completion`
  - `DELETE /tasks/{taskId}`
- [ ] 소유권 검증 구현
  - 다른 사용자의 task 접근 시 `404`
- [ ] OpenAPI 명세 기준 성공/오류 응답 맞춤
- [ ] 백엔드 테스트 작성
  - 인증 테스트
  - CRUD 테스트
  - 필터 테스트
  - 소유권 테스트
  - 검증 실패 테스트

### 완료 기준 (Definition of Done)

- Supabase DB에 필요한 테이블과 제약조건이 생성되어 있다.
- Express 서버가 OpenAPI 명세대로 동작한다.
- 인증과 Task CRUD/필터 API가 모두 구현되어 있다.
- 사용자 소유권이 보장된다.
- 자동 테스트가 통과한다.

### 다음 Task로 넘어가기 전 확인사항

- [ ] `POST /auth/register`, `POST /auth/login`, `GET /auth/me`가 정상 동작한다.
- [ ] `GET /tasks?status=all|active|completed`가 명세대로 동작한다.
- [ ] 잘못된 title, priority, status 값에 대한 오류가 정상 반환된다.
- [ ] 다른 사용자 task 접근 시 데이터가 노출되지 않는다.
- [ ] 프론트엔드가 사용할 테스트 계정과 API URL이 준비되어 있다.

---

## Task 2: 프론트엔드

예상 소요 시간: `2 ~ 3일`

### 세부 작업 목록

- [ ] 앱 라우팅 구성
  - `/login`
  - `/register`
  - `/`
- [ ] 인증 상태 관리 구현
  - token 저장
  - 세션 복원
  - 보호 라우트 처리
- [ ] API 클라이언트 작성
  - base URL 설정
  - Authorization 헤더 주입
  - 공통 에러 파싱
- [ ] [5-wireframe.md](C:\_vibe\todolist\docs\5-wireframe.md)의 `WF-01` 로그인 화면 구현
- [ ] `WF-02` 회원가입 화면 구현
- [ ] `WF-03` 메인 Todo 화면 구현
  - 헤더
  - 빠른 생성 영역
  - 세부 정보 펼치기
  - 필터 탭
  - 목록
  - 사용자 메뉴
- [ ] `WF-04` Todo 수정 화면 구현
  - 모바일 전체 화면
  - 데스크톱 우측 패널 또는 모달
- [ ] `WF-05` 삭제 확인 다이얼로그 구현
- [ ] 빈 목록 상태 구현
- [ ] 빈 필터 결과 상태 구현
- [ ] 로딩 상태 구현
- [ ] 저장 중 상태 구현
- [ ] 401 세션 만료 상태 구현
- [ ] 404, 409, 422 오류 UI 반영
- [ ] [5-1-style-guide.md](C:\_vibe\todolist\docs\5-1-style-guide.md) 기준 Tailwind 스타일 적용
  - 색상 토큰
  - 버튼 variants
  - 입력 상태
  - 리스트 row
  - 헤더/네비게이션
- [ ] 반응형 레이아웃 구현
  - 기본 모바일
  - `sm`
  - `md`
  - `lg`
- [ ] 다크모드 구현
  - `class` 기반
  - 토글 UI 또는 기본 시스템 추종
- [ ] 접근성 반영
  - label
  - focus ring
  - keyboard interaction
  - dialog focus management
- [ ] 프론트엔드 테스트 작성
  - 인증 폼
  - 빠른 생성
  - 필터
  - 수정 패널
  - 삭제 다이얼로그

### 완료 기준 (Definition of Done)

- PRD 사용자 스토리 기준 핵심 화면이 모두 구현되어 있다.
- API와 실제로 통신하는 UI가 완성되어 있다.
- 스타일 가이드와 와이어프레임 기준이 반영되어 있다.
- 모바일부터 데스크톱까지 핵심 화면이 깨지지 않는다.
- 기본 접근성과 다크모드가 동작한다.

### 다음 Task로 넘어가기 전 확인사항

- [ ] 로그인/회원가입/메인/수정/삭제 확인 화면이 모두 구현되어 있다.
- [ ] 빠른 생성, 완료 처리, 필터 전환이 UI에서 동작한다.
- [ ] 360px, 768px, 1024px에서 육안 점검이 끝났다.
- [ ] 라이트/다크 모드 색상 대비가 무너지지 않는다.
- [ ] 키보드만으로 핵심 흐름 사용이 가능하다.

---

## Task 3: 연동 & 테스트

예상 소요 시간: `1.5 ~ 2일`

### 세부 작업 목록

- [ ] 프론트엔드와 실제 Express API 연동
- [ ] 회원가입 → 로그인 → 메인 진입 흐름 검증
- [ ] Todo 생성 → 목록 반영 검증
- [ ] Todo 수정 → 즉시 반영 검증
- [ ] 완료 처리 → 필터 반영 검증
- [ ] 삭제 → 목록 제거 검증
- [ ] 새로고침 후 세션 유지 검증
- [ ] 새로고침 후 서버 데이터 유지 검증
- [ ] 빈 상태 UI 검증
- [ ] 에러 처리 검증
  - 401
  - 404
  - 409
  - 422
  - 500
- [ ] 중복 제출 방지 검증
- [ ] 다중 사용자 데이터 격리 검증
- [ ] Playwright E2E 테스트 작성
- [ ] 주요 백엔드/프론트엔드 테스트 CI 기준 정리
- [ ] 성능 목표 점검
  - 주요 화면 2초 이내
  - 변경 반영 1초 이내
- [ ] 접근성 점검
  - focus order
  - keyboard-only flow
  - 완료 상태 비색상 구분
- [ ] 범위 외 기능 미포함 확인
  - 검색
  - 태그
  - 반복 일정
  - 협업

### 완료 기준 (Definition of Done)

- 전체 사용자 핵심 흐름이 프론트-백엔드 통합 상태에서 동작한다.
- 주요 에러 상황이 UI에 정상 반영된다.
- E2E 테스트가 통과한다.
- PRD의 P0 범위가 기능적으로 검증되었다.

### 다음 Task로 넘어가기 전 확인사항

- [ ] 회원가입부터 삭제까지 전체 시나리오가 수동/자동 테스트 모두 통과한다.
- [ ] 다른 사용자 데이터 접근 차단이 검증되었다.
- [ ] 세션 만료 처리와 재로그인 흐름이 동작한다.
- [ ] 알려진 이슈 목록이 정리되었다.
- [ ] 배포 가능한 빌드 산출물이 준비되었다.

---

## Task 4: 배포

예상 소요 시간: `0.5 ~ 1일`

### 세부 작업 목록

- [ ] Vercel에 프론트엔드 프로젝트 생성
- [ ] Vercel에 백엔드 프로젝트 생성
- [ ] Supabase 운영 프로젝트 또는 운영 DB 준비
- [ ] 운영 환경변수 등록
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `JWT_EXPIRES_IN`
  - `CORS_ORIGIN`
  - `VITE_API_BASE_URL`
- [ ] 백엔드 빌드/런타임 설정
  - Express를 Vercel 런타임에 맞게 배포
- [ ] 프론트엔드 빌드/배포 설정
- [ ] 운영 DB 마이그레이션 적용
- [ ] 프론트엔드가 운영 API URL을 사용하도록 연결
- [ ] CORS 및 HTTPS 확인
- [ ] 배포 후 스모크 테스트
  - 회원가입
  - 로그인
  - Todo 생성
  - 필터
  - 수정
  - 완료
  - 삭제
- [ ] 로그와 에러 모니터링 최소 설정
- [ ] 롤백 방법 문서화

### 완료 기준 (Definition of Done)

- 프론트엔드와 백엔드가 각각 Vercel에서 정상 서비스된다.
- 운영 DB와 연결된 상태에서 전체 핵심 흐름이 동작한다.
- 환경변수와 보안 설정이 정상 반영되어 있다.
- 배포 후 스모크 테스트가 통과한다.

### 다음 Task로 넘어가기 전 확인사항

- [ ] 운영 URL에서 회원가입부터 삭제까지 직접 검증했다.
- [ ] 로그에 비밀번호나 토큰 원문이 남지 않는다.
- [ ] 운영 환경변수가 누락되지 않았다.
- [ ] 롤백 절차를 실제로 실행 가능한 수준으로 정리했다.

---

## 최종 완료 기준

아래 조건이 충족되면 MVP 개발 완료로 본다.

- [ ] PRD의 `FR-1 ~ FR-7`이 모두 구현되었다.
- [ ] API 명세의 인증/Task 엔드포인트가 실제 구현과 일치한다.
- [ ] 와이어프레임 기준 핵심 화면이 모두 구현되었다.
- [ ] 스타일 가이드 기준 공통 UI 패턴이 적용되었다.
- [ ] 반응형, 다크모드, 접근성 기준이 최소 수준 충족되었다.
- [ ] Vercel 운영 배포까지 완료되었다.
