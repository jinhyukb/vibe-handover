import { describe, it, expect } from "vitest";
import { Skeletonizer } from "./skeletonizer.js";
describe("Skeletonizer", () => {
    it("중괄호 언어 (TypeScript/JavaScript) 파싱 검증", () => {
        const inputCode = `
import { something } from "lib";

export class MyClass {
  constructor() {
    this.init();
  }

  public getData(id: string): Data {
    const result = fetch(id);
    return result;
  }
}

export function helper(): void {
  console.log("doing work");
}
`;
        const skeleton = Skeletonizer.skeletonize("test.ts", inputCode);
        // 클래스 정의는 유지되어야 함
        expect(skeleton).toContain("export class MyClass");
        // 메서드와 생성자 본문은 축소되어야 함
        expect(skeleton).toContain("constructor() { /* implementation omitted */ }");
        expect(skeleton).toContain("public getData(id: string): Data { /* implementation omitted */ }");
        // 일반 함수 본문도 축소되어야 함
        expect(skeleton).toContain("export function helper(): void { /* implementation omitted */ }");
    });
    it("인덴트 언어 (Python) 파싱 검증", () => {
        const inputCode = `
class MyCalculator:
    """This is docstring"""
    def add(self, a, b):
        result = a + b
        return result

def global_func():
    print("hello")
    return 42
`;
        const skeleton = Skeletonizer.skeletonize("test.py", inputCode);
        expect(skeleton).toContain("class MyCalculator:");
        expect(skeleton).toContain("def add(self, a, b):");
        expect(skeleton).toContain("pass"); // 인덴트 블록이 pass로 대체되었는지 확인
        expect(skeleton).toContain("def global_func():");
    });
});
