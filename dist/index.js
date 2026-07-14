#!/usr/bin/env node
import * as fs from "fs";
import * as path from "path";
import { Ignorer } from "./ignorer.js";
import { TreeGenerator } from "./treeGenerator.js";
import { Skeletonizer } from "./skeletonizer.js";
import { copyToClipboard } from "./clipboard.js";
const ALLOWED_EXTENSIONS = [
    ".ts", ".tsx", ".js", ".jsx", ".py", ".go", ".rs",
    ".java", ".cpp", ".c", ".h", ".cs", ".html", ".css",
    ".json", ".yaml", ".yml", ".md", ".txt", ".sh"
];
const MAX_FILE_SIZE = 1024 * 1024;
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
function getFilesContent(dir, baseDir, ignorer, fullMode) {
    let content = "";
    let entries = [];
    try {
        entries = fs.readdirSync(dir);
    }
    catch (e) {
        return "";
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
            content += getFilesContent(absolutePath, baseDir, ignorer, fullMode);
        }
        else {
            const ext = path.extname(entry).toLowerCase();
            if (!ALLOWED_EXTENSIONS.includes(ext)) {
                continue;
            }
            try {
                const stats = fs.statSync(absolutePath);
                if (stats.size > MAX_FILE_SIZE) {
                    content += `\n## File: ${relativePath}\n`;
                    content += `\n/* Omitted: File too large (${(stats.size / 1024 / 1024).toFixed(1)} MB) */\n`;
                    continue;
                }
                const rawContent = fs.readFileSync(absolutePath, "utf-8");
                // --full 모드일 경우 skeletonize 스킵하고 원본 그대로 대입
                const finalCode = fullMode ? rawContent : Skeletonizer.skeletonize(entry, rawContent);
                content += `\n## File: ${relativePath}\n`;
                content += "```" + getMarkdownLanguage(entry) + "\n";
                content += finalCode;
                if (!finalCode.endsWith("\n"))
                    content += "\n";
                content += "```\n";
            }
            catch (e) {
                // ignore
            }
        }
    }
    return content;
}
async function main() {
    const args = process.argv.slice(2);
    let outputFilename = "vibe-handover.md";
    let copyEnabled = true;
    let fullMode = false;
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
        else if (args[i] === "--full" || args[i] === "--no-skeleton") {
            fullMode = true;
        }
    }
    const rootDir = process.cwd();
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
    const modeText = fullMode ? "無손실 전체 원본 모드" : "경량 스켈레톤 모드";
    console.log(`Analyzing project structure (${modeText})...`);
    const tree = treeGen.generate();
    const filesContent = getFilesContent(rootDir, rootDir, ignorer, fullMode);
    const timestamp = new Date().toISOString();
    const handoverMarkdown = `# VIBE HANDOVER DOCUMENT
- Generated at: ${timestamp}
- Mode: ${modeText}

## Directory Tree
\`\`\`
${tree}\`\`\`

## Files Content
${filesContent}
`;
    try {
        fs.writeFileSync(outputFilename, handoverMarkdown, "utf-8");
        console.log(`Saved to: ${outputFilename}`);
    }
    catch (err) {
        console.error(`Error saving file: ${err.message}`);
        process.exit(1);
    }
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
main();
