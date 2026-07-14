import ignore from "ignore";
export class Ignorer {
    ig;
    constructor(gitignoreContent) {
        // ESM/CJS 호환성 대응
        const igBuilder = ignore.default || ignore;
        this.ig = igBuilder();
        // 기본 무시 항목 등록
        this.ig.add([".git/", "node_modules/", "vibe-handover.md"]);
        if (gitignoreContent && gitignoreContent.trim()) {
            const lines = gitignoreContent
                .split("\n")
                .map((line) => line.trim())
                .filter((line) => line && !line.startsWith("#"));
            this.ig.add(lines);
        }
    }
    shouldIgnore(filePath) {
        return this.ig.ignores(filePath);
    }
}
