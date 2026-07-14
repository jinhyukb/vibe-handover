import { describe, it, expect } from "vitest";
import { Ignorer } from "./ignorer.js";
describe("Ignorer", () => {
    it("기본 제외 폴더(.git, node_modules) 매칭 확인", () => {
        const ignorer = new Ignorer("");
        expect(ignorer.shouldIgnore("node_modules/index.js")).toBe(true);
        expect(ignorer.shouldIgnore(".git/config")).toBe(true);
        expect(ignorer.shouldIgnore("src/index.ts")).toBe(false);
    });
    it("custom .gitignore 규칙 해석 확인", () => {
        const gitignoreContent = "dist/\n*.log\ntemp/test.txt";
        const ignorer = new Ignorer(gitignoreContent);
        expect(ignorer.shouldIgnore("dist/index.js")).toBe(true);
        expect(ignorer.shouldIgnore("error.log")).toBe(true);
        expect(ignorer.shouldIgnore("temp/test.txt")).toBe(true);
        expect(ignorer.shouldIgnore("src/index.ts")).toBe(false);
    });
});
