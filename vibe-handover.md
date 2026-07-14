# VIBE HANDOVER DOCUMENT
- Generated at: 2026-07-14T23:39:15.566Z
- Mode: 경량 스켈레톤 모드

## Directory Tree
```
vibe-handover-dev/
├── docs/
│   └── superpowers/
│       ├── plans/
│       │   └── vibe-handover-plan.md
│       └── specs/
│           └── vibe-handover-spec.md
├── package.json
├── src/
│   ├── clipboard.test.ts
│   ├── clipboard.ts
│   ├── ignorer.test.ts
│   ├── ignorer.ts
│   ├── index.ts
│   ├── skeletonizer.test.ts
│   ├── skeletonizer.ts
│   ├── treeGenerator.test.ts
│   └── treeGenerator.ts
└── tsconfig.json
```

## Files Content

## File: docs/superpowers/plans/vibe-handover-plan.md
```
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
```

## File: docs/superpowers/specs/vibe-handover-spec.md
```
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
```

## File: package.json
```json
{
  "name": "vibe-handover-dev",
  "version": "1.0.0",
  "main": "index.js",
  "directories": {
    "doc": "docs"
  },
  "scripts": {
    "build": "tsc",
    "test": "vitest run"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "devDependencies": {
    "@types/node": "^26.1.1",
    "ts-node": "^10.9.2",
    "typescript": "^7.0.2",
    "vitest": "^4.1.10"
  },
  "dependencies": {
    "acorn": "^8.17.0",
    "acorn-walk": "^8.3.5",
    "arg": "^4.1.3",
    "assertion-error": "^2.0.1",
    "chai": "^6.2.2",
    "convert-source-map": "^2.0.0",
    "create-require": "^1.1.1",
    "detect-libc": "^2.1.2",
    "diff": "^4.0.4",
    "es-module-lexer": "^2.3.1",
    "estree-walker": "^3.0.3",
    "expect-type": "^1.4.0",
    "fdir": "^6.5.0",
    "ignore": "^7.0.6",
    "lightningcss": "^1.32.0",
    "lightningcss-win32-x64-msvc": "^1.32.0",
    "magic-string": "^0.30.21",
    "make-error": "^1.3.6",
    "nanoid": "^3.3.16",
    "obug": "^2.1.3",
    "pathe": "^2.0.3",
    "picocolors": "^1.1.1",
    "picomatch": "^4.0.5",
    "postcss": "^8.5.19",
    "rolldown": "^1.1.5",
    "siginfo": "^2.0.0",
    "source-map-js": "^1.2.1",
    "stackback": "^0.0.2",
    "std-env": "^4.2.0",
    "tinybench": "^2.9.0",
    "tinyexec": "^1.2.4",
    "tinyglobby": "^0.2.17",
    "tinyrainbow": "^3.1.0",
    "undici-types": "^8.3.0",
    "v8-compile-cache-lib": "^3.0.1",
    "vite": "^8.1.4",
    "why-is-node-running": "^2.3.0",
    "yn": "^3.1.1"
  },
  "description": "",
  "type": "module",
  "bin": {
    "vibe-handover": "./dist/index.js"
  }
}
```

## File: src/clipboard.test.ts
```typescript
import { describe, it, expect, vi } from "vitest";
import { copyToClipboard } from "./clipboard.js";
import { spawn } from "child_process";

// child_process 모킹
vi.mock("child_process", () => { /* implementation omitted */ });

describe("Clipboard", () => { /* implementation omitted */ });
```

## File: src/clipboard.ts
```typescript
import { spawn } from "child_process";

export function copyToClipboard(content: string): Promise<boolean> { /* implementation omitted */ }
```

## File: src/ignorer.test.ts
```typescript
import { describe, it, expect } from "vitest";
import { Ignorer } from "./ignorer.js";

describe("Ignorer", () => { /* implementation omitted */ });
```

## File: src/ignorer.ts
```typescript
import ignore from "ignore";

export class Ignorer {
  private ig: any;

  constructor(gitignoreContent: string) { /* implementation omitted */ }

  shouldIgnore(filePath: string): boolean { /* implementation omitted */ }
}
```

## File: src/index.ts
```typescript
#!/usr/bin/env node

import * as fs from "fs";
import * as path from "path";
import { Ignorer } from "./ignorer.js";
import { TreeGenerator } from "./treeGenerator.js";
import { Skeletonizer } from "./skeletonizer.js";
import { copyToClipboard } from "./clipboard.js";

const ALLOWED_EXTENSIONS = [
  ".ts", ".tsx", ".js", ".jsx", ".py", ".go", ".rs", 
  ".java", ".cpp", ".c", ".h", ".cs", ".html", ".css", 
  ".json", ".yaml", ".yml", ".md", ".txt", ".sh"
];

const MAX_FILE_SIZE = 1024 * 1024;

function getMarkdownLanguage(filename: string): string { /* implementation omitted */ }

function getFilesContent(dir: string, baseDir: string, ignorer: Ignorer, fullMode: boolean): string { /* implementation omitted */ }

async function main() { /* implementation omitted */ }

main();
```

## File: src/skeletonizer.test.ts
```typescript
import { describe, it, expect } from "vitest";
import { Skeletonizer } from "./skeletonizer.js";

describe("Skeletonizer", () => { /* implementation omitted */ });
```

## File: src/skeletonizer.ts
```typescript
import * as path from "path";

export class Skeletonizer {
  public static skeletonize(filename: string, content: string): string { /* implementation omitted */ }

  private static skeletonizeBraces(code: string): string { /* implementation omitted */ }
```

## File: src/treeGenerator.test.ts
```typescript
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import * as fs from "fs";
import * as path from "path";
import { TreeGenerator } from "./treeGenerator.js";
import { Ignorer } from "./ignorer.js";

const TEMP_DIR = path.join(process.cwd(), "temp-test-tree");

describe("TreeGenerator", () => { /* implementation omitted */ });
```

## File: src/treeGenerator.ts
```typescript
import * as fs from "fs";
import * as path from "path";
import { Ignorer } from "./ignorer.js";

export class TreeGenerator {
  private rootPath: string;
  private ignorer: Ignorer;

  constructor(rootPath: string, ignorer: Ignorer) { /* implementation omitted */ }

  public generate(): string { /* implementation omitted */ }

  private buildTree(currentDir: string, prefix: string): string { /* implementation omitted */ }
}
```

## File: tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "declaration": true,
    "types": ["node"]
  },
  "include": ["src/**/*"]
}
```

