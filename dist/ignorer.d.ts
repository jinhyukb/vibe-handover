export declare class Ignorer {
    private ig;
    constructor(gitignoreContent: string);
    shouldIgnore(filePath: string): boolean;
}
