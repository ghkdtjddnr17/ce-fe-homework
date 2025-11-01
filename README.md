# 카카오클라우드 웹서비스 개발자 영입 과제

# 📌 과제 개요

아래에서 설명하고 있는 요구사항을 반영하여 간단한 Dashboard를 구현 합니다.

면접 평가 진행 시, 제출한 과제에 대한 코드 리뷰 및 질의 응답을 진행합니다.
(모든 요구사항을 구현하는 것이 평가 기준은 아닙니다.)

# 📌 과제 진행 및 제출 방식

- homework 폴더 하위에 개발할 프로젝트를 자유롭게 구성해주세요.
- homework/README.md 파일의 정해진 항목에 따라 과제에 대한 설명을 기재해주세요.
- `git`을 사용해주세요.
  - 과제는 homework 폴더 하위에서 ```git init```을 실행하여 `git`으로 관리해주세요.
  - 로컬에서 `git commit` 하시면서 구현해주세요. 평소 commit 하시는 단위와 방식을 확인하기 위함입니다.
- 과제가 완료되면 압축한 파일을 제출해주세요.
  - homework 하위 폴더만 압축해서 제출하시면 됩니다.
  - homework/README.md 파일은 반드시 포함되어야 합니다.
  - git 정보를 평가자가 확인할 수 있게 `.git` 폴더를 포함해주세요.
  - node_modules 등 불필요한 파일은 "**반드시**" 삭제해주세요.

# 📌 사용 기술 및 구현

- Next.js & TypeScript
  - Pages Router 와 App Router 중 원하시는 형태로 사용 가능합니다.
- 모든 UI 구현 (모달 포함)은 직접 구현하며 별도의 UI 관련 라이브러리는 **사용할 수 없습니다.**
  - (ex) material ui, shadcn, etc
- 그 외 라이브러리는 자유롭게 **사용 가능합니다.**
  - (ex) react-query, react-hook-form, react-table, etc…
- 스타일링 기술 및 패턴 또한 자유롭게 **선택 가능합니다.**
  - 디자인 요소는 평가하지 않습니다.
- eslint 등의 코드 품질 관리 도구를 자유롭게 추가해주세요.
- 로컬 실행과 빌드에 문제가 없어야합니다.
- homework/README.md에 구현과 관련된 내용을 정리해주세요.
- 과제 진행 시 원하는 AI의 도움을 받을 수 있습니다.
  - 어떤 AI를 사용했는지, 그리고 과제 진행 시 어떻게 활용했는지 homework/README.md에 기재해주세요.

# 📌 개발 API

- 아래 가이드 문서를 참고하여 GitHub issues API를 사용합니다.
  - [https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api?apiVersion=2022-11-28](https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api?apiVersion=2022-11-28)
  - [https://docs.github.com/en/rest/issues/issues?apiVersion=2022-11-28#list-repository-issues](https://docs.github.com/en/rest/issues/issues?apiVersion=2022-11-28#list-repository-issues)
  - [https://github.com/octokit/octokit.js?tab=readme-ov-file#octokit-api-client](https://github.com/octokit/octokit.js?tab=readme-ov-file#octokit-api-client)
  - [https://github.com/octokit/octokit.js?tab=readme-ov-file#rest-api](https://github.com/octokit/octokit.js?tab=readme-ov-file#rest-api)
- API 호출에 필요한 토큰, ORG, REPO 정보를 homework/.env.sample에 정의된 키값을 참고하여 설정해주세요.
  - 실제 구현 시에는 `.env` 파일을 사용하여 관리 및 사용해주세요.
  - 파일 위치는 homework/.env 입니다.
  - `.env` 파일은 제출하지 않으셔도 됩니다.
- github api 사용을 위해서 공개 github.com에 응시자 자신이 소유한 Repository를 생성해주세요. 
  - Repository의 issue 정보를 Dashboard의 서비스 게시판에서 API로 호출하여 사용합니다.

# 📌 서비스 요구사항

## ✏️ 기본 페이지 및 레이아웃 구성

![홈페이지_-_기본.png](assets/readme/homepage-layout.png)

- 대시보드의 기본 레이아웃은 빨간색 박스 GNB, 파란색 박스 LNB, 녹색 박스 콘텐츠 영역으로 구성되어 있습니다.
  - 편의를 위해 와이어프레임상에 색상을 표시한 것이며, 색상은 실제 구현 항목 대상이 아닙니다.
- 만약 콘텐츠 영역의 내용이 많아질 경우, 스크롤은 콘텐츠 영역에서만 나타납니다.
- LNB 영역에는 홈, 서비스게시판 2개의 메뉴 아이템이 존재하며 클릭 시 해당하는 페이지로 이동합니다.
- 메뉴아이템에는 현재 어느 페이지에 있는지를 판단하여 선택된 상태를 표시해줍니다.
  - “홈” 페이지일 경우, 홈에 표시
  - “서비스게시판”, “게시글 상세”, “게시글 생성 및 수정” 페이지일 경우, 서비스게시판에 표시
- 대시보드에서 제공하는 전체 페이지는 아래와 같습니다.
  - 홈
  - 서비스게시판
  - 게시글 상세
  - 게시글 등록 및 수정 (페이지 분리 혹은 통합은 자유롭게 선택)

## ✏️ 공통

### 모달 관련 스팩

- 여러 개의 중첩 모달이 노출될 수 있는 형태로 구현합니다.
  - 모달이 열린 순서대로 닫힐 수 있도록 구현되어야 합니다. (First In Last Out 방식)
  - (선택) 필요에 따라 열려 있는 모든 모달을 닫을 수 있어야 합니다.
- 모달은 뒷 배경을 가리는 반투명의 백드롭 레이어를 함께 마운트해야 합니다.
  - (선택) 중첩 모달이 노출되는 경우, 백드롭 레이어가 중첩되지 않도록 합니다. (첫 모달만 백드롭 마운트)
  - (선택) 모달 안의 컨텐츠가 화면 높이보다 길어지면 모달 내부가 아니라 백드롭 내에서 모달 레이어가 스크롤될 수 있도록 합니다.  
- 기본적인 모달 노출과 관련된 인터페이스를 커스텀 훅으로 작성해주세요.
  - 모달을 사용하는 대략적인 예시 코드는 아래와 같습니다. 

    ```jsx
    const { isOpen, openModal, closeModal } = useModal();
    ```

### 페이징 관련 스팩

- 페이지는 한번에 최대 7개의 페이지 숫자를 표시합니다.
  - 7개보다 많아지면 처음 혹은 마지막 번호를 표시하고 중간에 표시되는 숫자를 '...'으로 표시합니다.
  - 좌우 화살표 클릭 시 페이징 상의 선택된 페이지 숫자는 1씩 증가합니다.
  - 현재 선택된 페이지 번호는 활성화 상태를 표시해야 합니다.
  - 좌우 화살표 또는 숫자 버튼을 누를 경우 해당 페이지 데이터를 요청합니다.
- 페이징 케이스 예시
  - 총 7 페이지인 경우

    ![pagination-1.png](assets/readme/pagination-1.png)

  - 총 8 페이지인 경우

    ![pagination-2.png](assets/readme/pagination-2.png)

  - 총 10 페이지

    ![pagination-3.png](assets/readme/pagination-3.png)

## ✏️ 홈 페이지

### 기본

![homepage-list-type.png](assets/readme/homepage-list-type.png)

- 콘텐츠 영역에는 이미지 컴포넌트가 2x2 배열로 배치됩니다.
  - 사용할 이미지는 “assets/homework” 폴더 하위에 있는 이미지를 진행 프로젝트로 복사하여 사용해주세요.
- 각 이미지 컴포넌트의 넓이는 동일한 비율을 가져가며 브라우저 넓이만큼 늘어납니다.
- GNB 영역 우측 아이콘을 클릭하면, 게시글을 보여주는 컴포넌트의 타입을 변경할 수 있는 드롭다운 메뉴가 노출됩니다.
- "리스트 보기", "카드 보기" 두 가지 선택지를 제공하며 브라우저 스토리지에 현재 사용하는 타입의 정보가 저장됩니다.
- 디폴트 값은 "리스트 보기"입니다.
  - 리스트 보기
    - 좌측 스크린샷 형태로 배열됩니다.
  - 카드 보기
    - 우측 스크린샷 형태로 배열됩니다.

## ✏️ 서비스 게시판

### 기본

![service-board-basic.png](assets/readme/service-board-basic.png)

- 검색어 입력 후 엔터 또는 검색 버튼을 클릭하면 게시글 타이틀에 검색어가 포함된 데이터만 요청하여 필터링된 데이터만 표시합니다.
  - 검색 조건이나 처리 방식은 응시자가 구현 가능한 방법으로 자유롭게 구현하시고, README에 구현 스팩을 작성해주세요.
- 테이블 표시되는 한 페이지 당 최대 데이터는 10개입니다.
- 테이블 row의 타이틀을 클릭하면 상세 화면으로 이동합니다.
- 등록 버튼을 누르면 게시글 등록 페이지로 이동합니다.

### 예외처리 관련

![service-board-empty.png](assets/readme/service-board-empty.png)

- 등록된 게시글이 없는 경우, 적절한 문구를 표시해야 합니다.
- API 요청 데이터를 이용해 보여주는 모든 페이지에서는 “로딩”, “에러”, “데이터 없음”에 대한 적절한 처리가 추가되어야 합니다.

### 게시글 더보기 버튼 액션

![service-board-modal.png](assets/readme/service-board-modal.png)

- 게시글 가장 우측 더보기 버튼을 클릭하면 해당 게시글을 수정 또는 삭제할 수 있는 드롭다운 메뉴가 노출됩니다.
- 수정을 클릭하면 게시글 수정 페이지로 이동합니다.
- 삭제를 클릭하면 삭제 진행 여부를 확인하는 모달이 노출됩니다.
  - 모달 내 삭제 버튼을 클릭하면 해당 게시글 삭제를 요청합니다.

### 게시글 UI 타입 변경

![service-board-type.png](assets/readme/service-board-type.png)

- GNB 영역 우측 아이콘을 클릭하면, 게시글을 보여주는 컴포넌트의 타입을 변경할 수 있는 드롭다운 메뉴가 노출됩니다.
- "리스트 보기", "카드 보기" 두 가지 선택지를 제공하며 브라우저 스토리지에 현재 사용하는 타입의 정보가 저장됩니다.
- 디폴트 값은 "리스트 보기" 입니다.
  - 리스트 보기
    - 최근 게시글 리스트 컴포넌트는 테이블 UI 형태로 표시됩니다.
  - 카드 보기
    - 최근 게시글 컴포넌트가 카드 UI 형태로 표시됩니다.
    - 테이블 UI 와 동일하게 더보기 버튼 클릭 시, 해당 게시글을 수정 또는 삭제할 수 있는 드롭다운 메뉴가 노출됩니다.

## ✏️ 게시글 상세

### 기본

![board-detail-basic.png](assets/readme/board-detail-basic.png)

- 게시글 타이틀 및 내용 정보를 표시합니다.
- 목록 버튼을 클릭 시, 서비스 게시판 페이지로 이동합니다.
- 우측 상단 더보기 버튼을 클릭하면 해당 게시글을 수정 또는 삭제할 수 있는 드롭다운 메뉴가 노출됩니다.

### 수정/삭제

![board-detail-modal.png](assets/readme/board-detail-modal.png)

- 모달 내에서 삭제 버튼을 클릭하면 삭제 요청 후, 서비스 게시판 페이지로 이동합니다.

## ✏️ 게시글 등록 및 수정

### 등록

![form-create-validation.png](assets/readme/form-create-validation.png)

- 게시글 타이틀과 내용을 입력할 수 있는 기능을 제공합니다.
  - 빈 값이 입력되지 않도록 유효성 체크를 추가합니다.
- 등록하기 버튼을 클릭하면 게시글 등록을 요청하고 서비스 게시판 페이지로 이동합니다.

### 수정

![form-update.png](assets/readme/form-update.png)

- 게시글 수정 페이지의 경우, 콘텐츠 영역 상단 타이틀만 '게시글 수정'으로 표시하고, 나머지 기능은 동일하게 구현합니다.

# 📌 추가 요구사항

필수 구현 사항은 아니며 구현 시, 가산점이 있는 항목입니다.

## ✏️ (추가 1) 게시글 등록 및 수정 페이지 이탈 관련 처리

### 게시글 작성 중, 페이지 이동

![form-page-move.png](assets/readme/form-page-move.png)

- 게시글을 작성하는 과정에서 페이지 이탈이 발생하게 될 경우, 페이지 이동을 막고 안내 메시지가 포함된 모달을 노출시킵니다.
- 직접 구현된 모달을 이용할 수 없는 케이스는 브라우저 기본 alert을 이용합니다.
- 위 로직은 별도의 라이브러리 사용없이 직접 구현해야합니다.

## ✏️ (추가 2) 도커 구성

- 완료된 결과물을 도커 이미지로 빌드하고 실행할 수 있는 환경을 구성합니다.
- 이미지를 빌드하고 실행하는데 필요한 가이드 및 정보를 README에 작성합니다.
  - 이미지 실행 이후, 브라우저 상에서 [http://localhost:3000](http://localhost:3000) 로 접근이 가능해야합니다.
  - README에 빌드 명령어와 실행 명령어를 같이 기재해주세요.

## ✏️ (추가 3) Module Federation 적용

![remote-module.png](assets/readme/remote-module.png)

- LNB 마지막 아이템에 신규 메뉴를 추가합니다.
  - 이동 될 path 및 메뉴 명 등은 자유롭게 선정합니다.
- 메뉴를 클릭하면 콘텐츠 영역에는 Module Federation 을 이용한 런타임 UI 가 노출됩니다.
- Module Federation 을 이용하는 것 이외에 화면 구성, 방식 등은 자유롭게 구현 가능합니다. (static 페이지)
