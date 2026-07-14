import { Ignorer } from "./ignorer.js";
export declare class TreeGenerator {
    private rootPath;
    private ignorer;
    constructor(rootPath: string, ignorer: Ignorer);
    generate(): string;
    private buildTree;
}
