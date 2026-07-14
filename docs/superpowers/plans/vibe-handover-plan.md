# Plan: vibe-handover

## Phase 1: Environment Setup
- [ ] Node.js TypeScript 프로젝트 초기화.
- [ ] Vitest 및 필수 의존성 설정.
- [ ] 진입점 `src/index.ts` 골격 작성.

## Phase 2: Core Components Implementation (TDD)
- [ ] **Component 1: Ignorer**
  - Test: `.gitignore` 패턴 일치 여부 검증.
  - Code: ignore 파서 구현.
- [ ] **Component 2: Tree Generator**
  - Test: 트리 구조 텍스트 출력 검증.
  - Code: 디렉토리 재귀 탐색 및 트리 빌더 구현.
- [ ] **Component 3: Skeletonizer**
  - Test: JS/TS 중괄호 언어 스켈레톤 추출 검증.
  - Test: Python 인덴트 언어 스켈레톤 추출 검증.
  - Code: 정규식 + 괄호/인덴트 스캐너 엔진 구현.
- [ ] **Component 4: Clipboard & Writer**
  - Test: 파일 쓰기 및 OS 클립보드 복사 모킹 검증.
  - Code: 파일 생성 및 `child_process` 기반 클립보드 연동.

## Phase 3: Integration & CLI Packaging
- [ ] `src/index.ts`에 컴포넌트 결합.
- [ ] CLI 아규먼트 파싱 추가.
- [ ] `package.json` bin 설정 및 빌드 스크립트 작성.

## Phase 4: Security & QA Audit
- [ ] 디렉토리 루프, OS 권한 부재, 초대형 소스 파일 처리 대응 (QA).
- [ ] Command Injection 및 악성 파일명 체크 (CSO 보안 감사).
