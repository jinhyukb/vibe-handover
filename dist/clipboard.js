import { spawn } from "child_process";
export function copyToClipboard(content) {
    return new Promise((resolve) => {
        let proc;
        const platform = process.platform;
        if (platform === "darwin") {
            proc = spawn("pbcopy");
        }
        else if (platform === "win32") {
            proc = spawn("clip");
        }
        else {
            proc = spawn("xclip", ["-selection", "clipboard"]);
        }
        proc.on("error", () => {
            // 리눅스 등 xclip 미설치 시 xsel 로 백업 시도
            if (platform !== "darwin" && platform !== "win32") {
                const fallbackProc = spawn("xsel", ["--clipboard", "--input"]);
                fallbackProc.on("error", () => resolve(false));
                if (fallbackProc.stdin) {
                    fallbackProc.stdin.write(content);
                    fallbackProc.stdin.end();
                }
                fallbackProc.on("exit", (code) => resolve(code === 0));
                return;
            }
            resolve(false);
        });
        if (proc.stdin) {
            proc.stdin.write(content);
            proc.stdin.end();
        }
        proc.on("exit", (code) => {
            resolve(code === 0);
        });
    });
}
