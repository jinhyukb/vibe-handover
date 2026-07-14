# vibe-handover

AI Studio 및 LLM 웹 챗 세션 전환 시, 코드베이스를 통째로 넘기는 대신 핵심 아키텍처 구조와 함수 시그니처만 고도로 압축(Skeletonize)하여 토큰 낭비를 90% 이상 차단하는 범용 CLI 도구입니다.

---

## 🌟 핵심 기능

1. **자동 무시 (Auto-Ignore)**:
   - `.gitignore` 자동 해석 연동.
   - `.git`, `node_modules`, `dist` 빌드 산출물, 패키지 락파일(`package-lock.json` 등), 자기 자신 및 다른 버전의 출력 파일(`*handover.md`)을 원천 배제하여 토큰 낭비와 자가 복제(Inception)를 방어합니다.
2. **디렉토리 트리 시각화**:
   - 프로젝트 전체 폴더 구조를 시각화한 트리 렌더러를 탑재하고 있습니다.
3. **듀얼 모드 코드 패키징 (Dual Mode Packager)**:
   - **스켈레톤 모드 (기본)**: 정규식 및 중괄호/들여쓰기 매칭 기반으로 함수 내부 구현부만 제거하고, 클래스/인터페이스 선언부 및 사양서만 보존합니다.
   - **풀 패키징 모드 (`--full`)**: 소형 프로젝트에 적합한 무손실 전체 원본 병합 모드입니다.
4. **클립보드 자동 복사 (Auto-Copy)**:
   - 합병된 단일 마크다운 파일을 시스템 클립보드에 자동 주입합니다 (macOS, Windows, Linux 지원, OS 커맨드 인젝션 취약점 원천 방지).

---

## 🚀 사용법

개발 중인 Node.js 프로젝트 루트 디렉토리에서 한 줄로 실행 가능합니다.

```bash
# 1. 경량 스켈레톤 압축 모드 (기본, 토큰 90% 절약)
npx vibe-handover

# 2. 무손실 전체 원본 팩킹 모드 (토큰 소모 증가하나 원본 전체 보존)
npx vibe-handover --full

# 3. 출력 파일명 커스터마이징
npx vibe-handover -o custom-handover.md

# 4. 클립보드 복사 생략
npx vibe-handover --no-copy

💡 권장하는 LLM 전환 흐름 (Best Practice)
npx vibe-handover 실행 (3~4천 토큰 수준의 구조 뼈대 클립보드 복사 완료).
새 LLM 세션 대화창에 복사한 마크다운을 그대로 붙여넣기.
AI가 프로젝트 아키텍처를 완벽 파악하면, 수정하려는 특정 파일의 원문 코드만 복사해서 주입 후 개발 요청 진행.
