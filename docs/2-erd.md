# Todo App ERD

이 문서는 [1-prd.md](C:\_vibe\todolist\docs\1-prd.md)의 기능 요구사항과 기존 ERD를 대조한 뒤 보완한 결과다.  
결론은 다음과 같다.

- 할 일 기능 자체만 보면 `tasks` 단일 테이블로도 구현 가능하다.
- 하지만 `웹 앱 + 데이터베이스` 전제를 두고 배포한다면, 사용자 소유권 구분 없이 하나의 `tasks` 테이블만 두는 설계는 안전하지 않다.
- 따라서 현재 문서는 `DB-backed 웹 MVP` 기준의 권장 ERD로 수정한다.
- 단, 정말로 브라우저 로컬 저장만 사용하는 MVP라면 `users` 테이블과 FK는 생략할 수 있다.

## 1. Mermaid `erDiagram` 코드

```mermaid
erDiagram
    USERS ||--o{ TASKS : owns

    USERS {
        BIGINT id PK
        TEXT email
        TEXT name
        TIMESTAMPTZ created_at
    }

    TASKS {
        BIGINT id PK
        BIGINT user_id FK
        TEXT title
        TEXT description
        DATE due_date
        SMALLINT priority
        TIMESTAMPTZ completed_at
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
```

## 2. 각 테이블의 역할 설명

- `users`: 할 일 데이터의 소유자를 구분하고 사용자별 조회·수정·삭제 권한의 기준이 되는 테이블이다.
- `tasks`: 사용자가 생성한 할 일의 제목, 메모, 마감일, 우선순위, 완료 여부와 생성/수정 시각을 저장하는 핵심 테이블이다.

## 3. 각 컬럼의 타입·제약조건·역할 설명

### `users`

- `id`
  - 타입: `BIGINT`
  - 제약조건: `PRIMARY KEY`, `GENERATED ALWAYS AS IDENTITY`, `NOT NULL`
  - 역할: 각 사용자를 고유하게 식별한다.

- `email`
  - 타입: `TEXT`
  - 제약조건: `NOT NULL`, `UNIQUE`
  - 역할: 로그인 또는 계정 식별 기준으로 사용할 수 있는 사용자 식별자다.
  - 비고: 실제 인증 방식이 정해지면 소셜 로그인 식별자 등으로 대체될 수 있다.

- `name`
  - 타입: `TEXT`
  - 제약조건: `NULL 허용`
  - 역할: 사용자 표시 이름이다.

- `created_at`
  - 타입: `TIMESTAMPTZ`
  - 제약조건: `NOT NULL`, `DEFAULT now()`
  - 역할: 사용자 계정 생성 시각을 저장한다.

### `tasks`

- `id`
  - 타입: `BIGINT`
  - 제약조건: `PRIMARY KEY`, `GENERATED ALWAYS AS IDENTITY`, `NOT NULL`
  - 역할: 각 할 일을 고유하게 식별한다.

- `user_id`
  - 타입: `BIGINT`
  - 제약조건: `NOT NULL`, `FOREIGN KEY REFERENCES users(id) ON DELETE CASCADE`
  - 역할: 할 일의 소유자를 가리킨다.
  - 비고: 사용자별 데이터 분리와 권한 제어의 핵심 컬럼이다.

- `title`
  - 타입: `TEXT`
  - 제약조건: `NOT NULL`, `CHECK (title ~ '[^[:space:]]')`
  - 역할: 할 일의 핵심 제목이다. PRD 기준 필수 입력값이다.
  - 비고: 공백만 있는 제목, 탭만 있는 제목, 줄바꿈만 있는 제목 저장을 막는다.

- `description`
  - 타입: `TEXT`
  - 제약조건: `NULL 허용`
  - 역할: 선택 입력인 메모를 저장한다. UI의 `메모` 필드와 대응된다.

- `due_date`
  - 타입: `DATE`
  - 제약조건: `NULL 허용`
  - 역할: 선택 입력인 마감일을 저장한다.
  - 비고: MVP에는 시간 단위 알림 요구사항이 없으므로 `DATE`면 충분하다.

- `priority`
  - 타입: `SMALLINT`
  - 제약조건: `NULL 허용`, `CHECK (priority BETWEEN 1 AND 3)`
  - 역할: 선택 입력인 우선순위를 저장한다.
  - 값 규칙:
    - `1`: 낮음
    - `2`: 보통
    - `3`: 높음
    - `NULL`: 미지정

- `completed_at`
  - 타입: `TIMESTAMPTZ`
  - 제약조건: `NULL 허용`, `CHECK (completed_at IS NULL OR completed_at >= created_at)`
  - 역할: 완료 처리 시각을 저장한다.
  - 설계 의도:
    - `NULL`이면 진행 중
    - 값이 있으면 완료
  - 비고: 별도의 `status` 컬럼은 두지 않는다. PRD의 상태 필터는 `completed_at`으로 파생 가능하며, 이 방식이 중복 상태 저장을 피한다.

- `created_at`
  - 타입: `TIMESTAMPTZ`
  - 제약조건: `NOT NULL`, `DEFAULT now()`
  - 역할: 할 일 생성 시각을 저장한다.
  - 비고: 기본 목록 정렬은 `ORDER BY created_at DESC, id DESC`를 권장한다.

- `updated_at`
  - 타입: `TIMESTAMPTZ`
  - 제약조건: `NOT NULL`, `DEFAULT now()`, `CHECK (updated_at >= created_at)`
  - 역할: 마지막 수정 시각을 저장한다.
  - 비고: 애플리케이션 로직보다 DB `BEFORE UPDATE` 트리거로 관리하는 편이 더 안전하다.

### 권장 구현 제약 및 인덱스

- 권장 체크 제약:
  - `CHECK (title ~ '[^[:space:]]')`
  - `CHECK (priority BETWEEN 1 AND 3)`
  - `CHECK (completed_at IS NULL OR completed_at >= created_at)`
  - `CHECK (updated_at >= created_at)`

- 권장 인덱스:
  - `INDEX tasks_user_created_at_idx (user_id, created_at DESC, id DESC)`
  - `INDEX tasks_user_active_created_at_idx (user_id, created_at DESC, id DESC) WHERE completed_at IS NULL`
  - `INDEX tasks_user_completed_created_at_idx (user_id, created_at DESC, id DESC) WHERE completed_at IS NOT NULL`

## 4. 테이블 간 관계 설명

### `users 1 : N tasks`

- 한 명의 사용자는 여러 개의 할 일을 가질 수 있다.
- 하나의 할 일은 정확히 한 명의 사용자에게 속한다.

### 왜 이 관계가 필요한가

- PRD는 웹 기반 앱을 전제로 하고 있고, 데이터가 DB에 저장된다면 사용자별 데이터 분리가 필요하다.
- `tasks` 단일 테이블만 두면 여러 사용자가 같은 테이블을 공유하게 되고, 사용자 소유권과 접근 제어 기준이 없다.
- `tasks.user_id` FK가 있어야 아래 기능 흐름이 안전하게 성립한다.
  - 내 할 일만 조회
  - 내 할 일만 수정
  - 내 할 일만 삭제
  - 내 할 일만 완료 처리

### FK 동작 이유

- `FOREIGN KEY (user_id) REFERENCES users(id)`는 존재하는 사용자에게만 할 일이 연결되도록 보장한다.
- `ON DELETE CASCADE`는 사용자 삭제 시 그 사용자의 할 일도 함께 정리되도록 한다.
- 이 관계는 협업 기능을 위한 것이 아니라, 개인용 웹 앱에서도 최소한 필요한 데이터 소유권 경계다.

### 왜 다른 관계는 아직 없는가

- `lists`, `tags`, `attachments`, `recurring_rules`, `comments` 같은 테이블은 현재 PRD MVP 범위에 없다.
- `전체 / 진행 중 / 완료` 필터는 별도 상태 테이블 없이 `tasks.completed_at`만으로 구현 가능하다.
- `메모`, `마감일`, `우선순위`는 모두 `tasks` 단일 row 속성으로 충분하다.

### 로컬 저장 MVP인 경우의 예외

- 만약 이번 MVP가 브라우저 로컬 저장만 사용하는 정말 단일 사용자 앱이라면:
  - `users` 테이블은 생략 가능하다.
  - `tasks.user_id`도 필요 없다.
  - 그 경우 이 문서의 관계형 ERD는 서버 DB 설계안이 아니라 확장 대비안으로 보면 된다.
