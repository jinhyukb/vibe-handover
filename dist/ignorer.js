import ignore from "ignore";
export class Ignorer {
    ig;
    constructor(gitignoreContent) {
        const igBuilder = ignore.default || ignore;
        this.ig = igBuilder();
        // 기본 무시 항목 등록 (*handover.md 출력물 차단 추가)
        this.ig.add([
            ".git/",
            "node_modules/",
            "dist/",
            "*handover.md",
            "package-lock.json",
            "yarn.lock",
            "pnpm-lock.yaml",
            "bun.lockb"
        ]);
        if (gitignoreContent && gitignoreContent.trim()) {
            const lines = gitignoreContent
                .split("\n")
                .map((line) => line.trim())
                .filter((line) => line && !line.startsWith("#"));
            this.ig.add(lines);
        }
    }
    shouldIgnore(filePath) {
        const normalized = filePath.toLowerCase();
        // 하드코딩 완전 방어 패턴 확장
        if (normalized === ".git" || normalized === ".git/" ||
            normalized === "node_modules" || normalized === "node_modules/" ||
            normalized === "dist" || normalized === "dist/" ||
            normalized.endsWith("handover.md") || // 자가 재귀 복제 원천 차단
            normalized === "package-lock.json" ||
            normalized === "yarn.lock" ||
            normalized === "pnpm-lock.yaml" ||
            normalized === "bun.lockb" ||
            normalized.startsWith(".git/") ||
            normalized.startsWith("node_modules/") ||
            normalized.startsWith("dist/")) {
            return true;
        }
        return this.ig.ignores(filePath);
    }
}
