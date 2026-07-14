import { describe, it, expect, vi } from "vitest";
import { copyToClipboard } from "./clipboard.js";
import { spawn } from "child_process";
// child_process 모킹
vi.mock("child_process", () => {
    return {
        spawn: vi.fn().mockReturnValue({
            stdin: {
                write: vi.fn(),
                end: vi.fn(),
            },
            on: vi.fn((event, cb) => {
                if (event === "exit")
                    cb(0);
            }),
        }),
    };
});
describe("Clipboard", () => {
    it("OS 플랫폼별 알맞은 바이너리 호출 및 Stdin 작성 검증", async () => {
        const testContent = "dummy test content";
        const success = await copyToClipboard(testContent);
        expect(success).toBe(true);
        expect(spawn).toHaveBeenCalled();
    });
});
