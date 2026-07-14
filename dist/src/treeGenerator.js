import * as fs from "fs";
import * as path from "path";
export class TreeGenerator {
    rootPath;
    ignorer;
    constructor(rootPath, ignorer) {
        this.rootPath = path.resolve(rootPath);
        this.ignorer = ignorer;
    }
    generate() {
        const rootName = path.basename(this.rootPath);
        let result = `${rootName}/\n`;
        result += this.buildTree(this.rootPath, "");
        return result;
    }
    buildTree(currentDir, prefix) {
        let output = "";
        try {
            const files = fs.readdirSync(currentDir);
            // 필터링 및 정렬
            const filteredFiles = files.filter((file) => {
                const absolutePath = path.join(currentDir, file);
                const rawRelativePath = path.relative(this.rootPath, absolutePath);
                // Windows 백슬래시를 POSIX 포맷인 슬래시(/)로 노멀라이즈
                let relativePath = rawRelativePath.split(path.sep).join("/");
                const isDir = fs.statSync(absolutePath).isDirectory();
                const checkPath = isDir ? `${relativePath}/` : relativePath;
                return !this.ignorer.shouldIgnore(checkPath);
            });
            filteredFiles.sort((a, b) => a.localeCompare(b));
            for (let i = 0; i < filteredFiles.length; i++) {
                const file = filteredFiles[i];
                const isLast = i === filteredFiles.length - 1;
                const absolutePath = path.join(currentDir, file);
                const isDirectory = fs.statSync(absolutePath).isDirectory();
                const marker = isLast ? "└── " : "├── ";
                output += `${prefix}${marker}${file}${isDirectory ? "/" : ""}\n`;
                if (isDirectory) {
                    const nextPrefix = prefix + (isLast ? "    " : "│   ");
                    output += this.buildTree(absolutePath, nextPrefix);
                }
            }
        }
        catch (e) {
            // 읽기 불가능한 경로는 조용히 무시
        }
        return output;
    }
}
