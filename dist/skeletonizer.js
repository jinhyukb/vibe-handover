import * as path from "path";
export class Skeletonizer {
    static skeletonize(filename, content) {
        const ext = path.extname(filename).toLowerCase();
        if ([".ts", ".tsx", ".js", ".jsx", ".go", ".rs", ".java", ".cpp", ".c", ".h", ".cs"].includes(ext)) {
            return this.skeletonizeBraces(content);
        }
        else if (ext === ".py") {
            return this.skeletonizePython(content);
        }
        // 기타 설정 파일 등은 원본 보존
        return content;
    }
    static skeletonizeBraces(code) {
        const lines = code.split("\n");
        const result = [];
        let skipUntilIndex = -1;
        for (let i = 0; i < lines.length; i++) {
            if (i < skipUntilIndex)
                continue;
            const line = lines[i];
            const hasBrace = line.includes("{");
            const hasParens = line.includes("(") && line.includes(")");
            // 클래스, 인터페이스, 구조체, 열거형 선언부는 본문 생략 안 함 (내부 탐색 필요)
            const isContainerKeyword = /\b(class|interface|type|struct|enum|union)\b/.test(line);
            // 함수 또는 메서드 본문인 경우만 생략 대상
            if (hasParens && !isContainerKeyword && (hasBrace || (i + 1 < lines.length && lines[i + 1].trim().startsWith("{")))) {
                let openBraceLine = hasBrace ? i : i + 1;
                let braceCount = 0;
                let foundMatching = false;
                let endLineIndex = openBraceLine;
                const startCol = lines[openBraceLine].indexOf("{");
                // 괄호 매칭 시작
                for (let j = openBraceLine; j < lines.length; j++) {
                    const currentLine = lines[j];
                    const startChar = j === openBraceLine ? startCol : 0;
                    for (let k = startChar; k < currentLine.length; k++) {
                        const char = currentLine[k];
                        if (char === "{")
                            braceCount++;
                        else if (char === "}") {
                            braceCount--;
                            if (braceCount === 0) {
                                foundMatching = true;
                                endLineIndex = j;
                                break;
                            }
                        }
                    }
                    if (foundMatching)
                        break;
                }
                if (foundMatching) {
                    if (openBraceLine === i) {
                        const prefix = line.substring(0, startCol + 1);
                        const suffix = lines[endLineIndex].substring(lines[endLineIndex].lastIndexOf("}"));
                        result.push(`${prefix} /* implementation omitted */ ${suffix}`);
                    }
                    else {
                        result.push(line);
                        const nextLine = lines[openBraceLine];
                        const nextLinePrefix = nextLine.substring(0, startCol + 1);
                        const suffix = lines[endLineIndex].substring(lines[endLineIndex].lastIndexOf("}"));
                        result.push(`${nextLinePrefix} /* implementation omitted */ ${suffix}`);
                    }
                    skipUntilIndex = endLineIndex + 1;
                    continue;
                }
            }
            result.push(line);
        }
        return result.join("\n");
    }
    static skeletonizePython(code) {
        const lines = code.split("\n");
        const result = [];
        let skipUntilIndex = -1;
        for (let i = 0; i < lines.length; i++) {
            if (i < skipUntilIndex)
                continue;
            const line = lines[i];
            const trimmed = line.trim();
            // class 는 스킵하지 않고 내부 탐색 유지, def 만 본문 생략 처리
            if (trimmed.startsWith("def ")) {
                const indentMatch = line.match(/^([ \t]*)/);
                const currentIndent = indentMatch ? indentMatch[1].length : 0;
                let bodyEndIndex = i;
                // 다음 줄부터 들여쓰기가 깊은 구간을 찾아 스킵 범위 지정
                for (let j = i + 1; j < lines.length; j++) {
                    const nextLine = lines[j];
                    if (nextLine.trim() === "") {
                        bodyEndIndex = j;
                        continue;
                    }
                    const nextIndentMatch = nextLine.match(/^([ \t]*)/);
                    const nextIndent = nextIndentMatch ? nextIndentMatch[1].length : 0;
                    if (nextIndent > currentIndent) {
                        bodyEndIndex = j;
                    }
                    else {
                        break;
                    }
                }
                if (bodyEndIndex > i) {
                    result.push(line);
                    const indentStr = " ".repeat(currentIndent + 4);
                    result.push(`${indentStr}pass`);
                    skipUntilIndex = bodyEndIndex + 1;
                    continue;
                }
            }
            result.push(line);
        }
        return result.join("\n");
    }
}
