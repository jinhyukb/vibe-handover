import { describe, it, expect, beforeEach, afterEach } from "vitest";
import * as fs from "fs";
import * as path from "path";
import { TreeGenerator } from "./treeGenerator.js";
import { Ignorer } from "./ignorer.js";
const TEMP_DIR = path.join(process.cwd(), "temp-test-tree");
describe("TreeGenerator", () => {
    beforeEach(() => {
        if (fs.existsSync(TEMP_DIR)) {
            fs.rmSync(TEMP_DIR, { recursive: true, force: true });
        }
        fs.mkdirSync(TEMP_DIR);
    });
    afterEach(() => {
        if (fs.existsSync(TEMP_DIR)) {
            fs.rmSync(TEMP_DIR, { recursive: true, force: true });
        }
    });
    it("디렉토리 트리 빌드 및 출력 포맷 검증", () => {
        // 가상 파일 트리 생성
        fs.mkdirSync(path.join(TEMP_DIR, "src"));
        fs.mkdirSync(path.join(TEMP_DIR, "node_modules"));
        fs.writeFileSync(path.join(TEMP_DIR, "package.json"), "{}");
        fs.writeFileSync(path.join(TEMP_DIR, "src", "index.ts"), "");
        fs.writeFileSync(path.join(TEMP_DIR, "node_modules", "bad.js"), "");
        const ignorer = new Ignorer(""); // node_modules 기본 제외
        const generator = new TreeGenerator(TEMP_DIR, ignorer);
        const treeResult = generator.generate();
        // node_modules는 제외되고, src와 package.json은 보존되어야 함
        expect(treeResult).toContain("src");
        expect(treeResult).toContain("index.ts");
        expect(treeResult).toContain("package.json");
        expect(treeResult).not.toContain("node_modules");
        expect(treeResult).not.toContain("bad.js");
    });
});
