import ignore from "ignore";

export class Ignorer {
  private ig: any;

  constructor(gitignoreContent: string) {
    const igBuilder = (ignore as any).default || ignore;
    this.ig = igBuilder();

    // 자동 생성 gen 폴더 배제 추가
    this.ig.add([
      ".git/", 
      "node_modules/", 
      "dist/", 
      "target/",
      "gen/", // 타우리 자동 생성 차단
      "build/",
      ".next/",
      ".nuxt/",
      ".svelte-kit/",
      "*handover.md",
      "package-lock.json",
      "yarn.lock",
      "pnpm-lock.yaml",
      "bun.lockb",
      "Cargo.lock"
    ]);

    if (gitignoreContent && gitignoreContent.trim()) {
      const lines = gitignoreContent
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith("#"));
      this.ig.add(lines);
    }
  }

  shouldIgnore(filePath: string): boolean {
    const normalized = filePath.toLowerCase();
    
    if (
      normalized === ".git" || normalized === ".git/" ||
      normalized === "node_modules" || normalized === "node_modules/" ||
      normalized === "dist" || normalized === "dist/" ||
      normalized === "target" || normalized === "target/" ||
      normalized === "gen" || normalized === "gen/" || // gen 차단
      normalized === "build" || normalized === "build/" ||
      normalized === ".next" || normalized === ".next/" ||
      normalized === ".nuxt" || normalized === ".nuxt/" ||
      normalized === ".svelte-kit" || normalized === ".svelte-kit/" ||
      normalized.endsWith("handover.md") ||
      normalized === "package-lock.json" ||
      normalized === "yarn.lock" ||
      normalized === "pnpm-lock.yaml" ||
      normalized === "bun.lockb" ||
      normalized === "cargo.lock" ||
      normalized.startsWith(".git/") ||
      normalized.startsWith("node_modules/") ||
      normalized.startsWith("dist/") ||
      normalized.includes("/target/") ||
      normalized.startsWith("target/") ||
      normalized.startsWith("src-tauri/target/") ||
      normalized.includes("/gen/") || // 경로 중간의 gen 차단
      normalized.startsWith("gen/") ||
      normalized.startsWith("src-tauri/gen/") // 타우리 자동 생성 완전 차단
    ) {
      return true;
    }
    return this.ig.ignores(filePath);
  }
}
