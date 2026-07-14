#!/usr/bin/env node
import * as fs from "fs";
import * as path from "path";
import { Ignorer } from "./ignorer.js";
import { TreeGenerator } from "./treeGenerator.js";
import { Skeletonizer } from "./skeletonizer.js";
import { copyToClipboard } from "./clipboard.js";
function getMarkdownLanguage(filename) {
    const ext = path.extname(filename).toLowerCase();
    switch (ext) {
        case ".ts":
        case ".tsx":
            return "typescript";
        case ".js":
        case ".jsx":
            return "javascript";
        case ".py":
            return "python";
        case ".go":
            return "go";
        case ".rs":
            return "rust";
        case ".json":
            return "json";
        case ".yaml":
        case ".yml":
            return "yaml";
        default:
            return "";
    }
}
function getFilesContent(dir, baseDir, ignorer) {
    let content = "";
    let entries = [];
    try {
        entries = fs.readdirSync(dir);
    }
    catch (e) {
        return ""; // 읽기 권한 없음 등 처리
    }
    for (const entry of entries) {
        const absolutePath = path.join(dir, entry);
        const rawRelativePath = path.relative(baseDir, absolutePath);
        const relativePath = rawRelativePath.split(path.sep).join("/");
        const isDir = fs.statSync(absolutePath).isDirectory();
        const checkPath = isDir ? `${relativePath}/` : relativePath;
        if (ignorer.shouldIgnore(checkPath)) {
            continue;
        }
        if (isDir) {
            content += getFilesContent(absolutePath, baseDir, ignorer);
        }
        else {
            try {
                const rawContent = fs.readFileSync(absolutePath, "utf-8");
                const skeleton = Skeletonizer.skeletonize(entry, rawContent);
                content += `\n## File: ${relativePath}\n`;
                content += "```" + getMarkdownLanguage(entry) + "\n";
                content += skeleton;
                if (!skeleton.endsWith("\n"))
                    content += "\n";
                content += "```\n";
            }
            catch (e) {
                // 이진 파일 혹은 인코딩 오류 시 스킵
            }
        }
    }
    return content;
}
async function main() {
    const args = process.argv.slice(2);
    let outputFilename = "vibe-handover.md";
    let copyEnabled = true;
    for (let i = 0; i < args.length; i++) {
        if (args[i] === "-o" || args[i] === "--output") {
            if (args[i + 1]) {
                outputFilename = args[i + 1];
                i++;
            }
        }
        else if (args[i] === "--no-copy") {
            copyEnabled = false;
        }
    }
    const rootDir = process.cwd();
    // .gitignore 파일 해석 로드
    let gitignoreContent = "";
    const gitignorePath = path.join(rootDir, ".gitignore");
    if (fs.existsSync(gitignorePath)) {
        try {
            gitignoreContent = fs.readFileSync(gitignorePath, "utf-8");
        }
        catch (e) {
            // ignore
        }
    }
    const ignorer = new Ignorer(gitignoreContent);
    const treeGen = new TreeGenerator(rootDir, ignorer);
    console.log("Analyzing project structure...");
    const tree = treeGen.generate();
    const filesContent = getFilesContent(rootDir, rootDir, ignorer);
    const timestamp = new Date().toISOString();
    const handoverMarkdown = `# VIBE HANDOVER DOCUMENT
- Generated at: ${timestamp}

## Directory Tree
\`\`\`
${tree}\`\`\`

## Files Skeleton
${filesContent}
`;
    // 파일 쓰기
    try {
        fs.writeFileSync(outputFilename, handoverMarkdown, "utf-8");
        console.log(`Saved skeleton to: ${outputFilename}`);
    }
    catch (err) {
        console.error(`Error saving file: ${err.message}`);
        process.exit(1);
    }
    // 클립보드 복사
    if (copyEnabled) {
        console.log("Copying to clipboard...");
        const success = await copyToClipboard(handoverMarkdown);
        if (success) {
            console.log("Copied to clipboard successfully!");
        }
        else {
            console.warn("Failed to copy to clipboard automatically.");
        }
    }
}
// 직접 실행 검증
main();
