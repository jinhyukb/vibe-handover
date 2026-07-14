# Spec: vibe-handover

## 1. 목적
- AI 세션 리셋 시 컨텍스트 전송 최적화.
- 선언부만 남겨 토큰 90% 이상 절약.

## 2. 핵심 기능
### 2.1. Auto-Ignore
- `.gitignore` 자동 해석.
- `.git`, `node_modules` 등 기본 디렉토리 무조건 제외.

### 2.2. Directory Tree Gen
- 제외 파일 필터링 후 텍스트 기반 폴더 구조 트리 생성.

### 2.3. Code Skeletonizer
- **중괄호 기반 언어 (JS, TS, Go, Rust 등)**:
  - 클래스, 인터페이스, 함수 선언 감지.
  - 중괄호 `{}` 내부 구현부를 `/* implementation omitted */` 처리.
- **들여쓰기 기반 언어 (Python)**:
  - `def`, `class` 선언 감지.
  - 하위 인덴트 구현부를 `...` 또는 `pass` 처리. Docstring 유지.
- **비코드 파일 (JSON, YAML 등)**:
  - 축소 제외 혹은 통째 생략 옵션 제공.

### 2.4. One-File Handover
- `vibe-handover.md` 단일 마크다운 파일로 결과 합병.
- 생성 완료 즉시 시스템 클립보드 복사.

## 3. CLI 스펙
- `npx vibe-handover [options]`
- `-o, --output <file>`: 출력 파일 경로 지정 (기본값: vibe-handover.md)
- `--no-copy`: 클립보드 자동 복사 생략

## 4. 데이터 플로우
1. 소스 디렉토리 스캔 및 `.gitignore` 필터링.
2. 트리 구조 렌더링 및 기록.
3. 각 파일 분석 -> Skeletonizer 거쳐 코드 블록으로 변환.
4. 마크다운 포맷팅 및 파일 기록.
5. OS별 전용 명령(pbcopy, clip 등) 또는 라이브러리 사용해 클립보드 주입.

## ## ADR (결정 사유)
- **런타임: Node.js (TypeScript)**
  - 이유: npx 활용성 극대화. 다국어 환경 프로젝트에서도 개발용 Node.js가 깔려있을 확률이 매우 높아 의존성 추가 최소화 가능.
- **파서 아키텍처: 정규식 + 문자열 스캐너 (Brace / Indent)**
  - 이유: AST(Abstract Syntax Tree) 분석 방식은 다국어 지원 시 바이너리 용량이 커지고 무거워짐. 속도와 범용성 측면에서 경량 괄호/인덴트 스캐너가 유리.
- **클립보드 라이브러리: 최우선 네이티브 쉘 호출, 실패 시 `clipboardy` 대비**
  - 이유: 의존성 설치 에러 방지를 위해 Node 내장 `child_process`로 OS별 도구 실행 우선 시도.
