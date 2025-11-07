## 프로젝트 개요

GitHub 이슈를 “게시글”로 간주해 목록/상세/작성/수정/삭제를 제공하는 대시보드형 웹앱입니다. Next.js(App Router) 기반이며, React Query로 서버 상태를 관리하고, Zustand로 전역 UI 상태(모달/드롭다운/보기모드 등)를 다룹니다. Tailwind v4의 @theme 토큰을 사용해 일관된 디자인을 제공합니다.

## 주요 기능

- 게시글 목록/검색: 오픈 이슈 목록 조회 + 키워드 필터
- 게시글 상세: 제목/작성자/작성일/본문 표시
- 게시글 작성/수정/삭제: 이슈 생성/수정, 삭제는 close 처리
- 보기 모드 전환: 리스트/카드 토글(전역 저장)
- 전역 오버레이: `openModal`, `openDropdown`으로 어디서든 모달/드롭다운 호출

## 기술 스택

- Next.js 16 (App Router), React 19
- @tanstack/react-query 5 (캐싱/무효화)
- Zustand 5 (UI 전역 상태)
- Tailwind CSS v4 (@theme 토큰)

## 실행 방법

1) 의존성 설치

```bash
pnpm install
```

2) 개발 서버 실행

```bash
pnpm dev
```

3) 프로덕션 빌드/실행

```bash
pnpm build && pnpm start
```

## 환경 변수

루트 `homework/.env.local`에 다음을 설정하세요(Repo 권한 PAT 필요).

```
NEXT_PUBLIC_GITHUB_PAT=ghp_xxx
NEXT_PUBLIC_OWNER=your-github-id-or-org
NEXT_PUBLIC_REPO=your-repo
```

## 폴더 구조(발췌)

- `src/app` — 레이아웃/페이지/전역 스타일(`globals.css`), API 라우트
- `src/features/board` — 게시판 도메인 컴포넌트/훅
  - `components/BoardListTable.tsx`, `BoardDetail.tsx`, `BoardCreate.tsx`, `BoardModify.tsx`
  - `hooks/useBoardList.ts`, `useBoardDetail.ts`, `useCreateIssue.ts`, `useDeleteIssue.ts`
- `src/components/common` — 공통 UI(버튼/인풋/드롭다운/모달 등)
- `src/store` — Zustand 스토어(모달/드롭다운/보기모드 등)

## API 라우트

- `GET /api/board?search=keyword` — 오픈 이슈 목록
- `POST /api/board` — 이슈 생성
- `PATCH /api/board` — 이슈 수정
- `DELETE /api/board?issue_number=123` — 이슈 close(목록에서 제거)
- `GET /api/board/:id` — 이슈 상세

모든 응답은 `Cache-Control: no-store`로 캐시 영향 없이 최신 상태를 반환합니다.

## 상태/캐시 전략

- React Query
  - 목록: `useBoardList`가 `cache: 'no-store'`, `staleTime: 0`로 최신화
  - 상세: `useBoardDetail`은 유효한 숫자 id일 때만 실행(`enabled: Number.isFinite(id) && id > 0`)
  - 삭제 후: 훅에서 `invalidateQueries` 또는 화면에서 `await refetch()`로 즉시 갱신

## UI/테마 가이드

- Tailwind @theme 토큰 사용: `bg-bg`, `text-text`, `bg-brand-yellow` 등
- 전역 오버레이 레이어: ModalLayer/DropdownLayer를 통해 일관된 UX(ESC/외부클릭 닫기, z-index, 포커스 관리)에 유리

## 트러블슈팅

- GitHub 반영 지연: 이슈 close 직후 짧은 지연으로 동일 목록이 보일 수 있습니다. `refetch()`를 재호출하거나 낙관적 업데이트를 고려하세요.
- 한글 깨짐: 에디터/저장 인코딩을 UTF-8로 유지하세요.
- 400 Invalid issue number: 상세 페이지 첫 렌더에서 id가 NaN일 수 있습니다. `useBoardDetail`의 enabled 조건과 id 파싱(배열/undefined 대비)을 확인하세요.

## 라이선스

내부 과제/학습 목적의 예제 프로젝트입니다.

## AI 활용

이 프로젝트에서는 다음과 같은 범위로 AI를 보조적으로 활용했습니다.

- 디자인 추천: 레이아웃 구조, 여백/타이포 크기, Tailwind @theme 토큰 구성, 드롭다운/모달 상호작용 패턴에 대한 아이디어 제안
- 검색/조사: Next.js App Router API 사용법, React Query 최신 옵션, GitHub Issues API 엔드포인트 및 예외 상황 탐색 등 레퍼런스 확인
- 품질 개선 힌트: 접근성(ARIA, 포커스 트랩)과 캐싱/무효화 전략에 대한 베스트 프랙티스 제안

유의사항

- AI 제안은 의사결정 참고용으로만 사용했고, 실제 반영 시 코드/UX 일관성에 맞게 수동 검토·수정했습니다.
- 개인정보나 비밀 키는 입력하지 않았으며, 환경 변수(PAT 등)는 로컬 .env 파일에서만 관리했습니다.
