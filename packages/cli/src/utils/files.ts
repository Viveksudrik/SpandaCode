import fs from "fs";
import path from "path";

/**
 * Recursively scans a directory and returns relative paths of all files.
 * Ignores common build, dependency, and version control directories.
 */
export function getWorkspaceFiles(dir: string, baseDir = dir): string[] {
    let files: string[] = [];
    try {
        if (!fs.existsSync(dir)) return [];
        const list = fs.readdirSync(dir);
        for (const file of list) {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);
            const relPath = path.relative(baseDir, filePath);
            
            if (stat.isDirectory()) {
                if (
                    file !== "node_modules" && 
                    file !== ".git" && 
                    file !== ".bun" && 
                    file !== "dist" &&
                    file !== ".antigravity-ide" &&
                    file !== ".gemini"
                ) {
                    files = files.concat(getWorkspaceFiles(filePath, baseDir));
                }
            } else {
                files.push(relPath);
            }
        }
    } catch (e) {
        // Silent catch for permission errors or missing paths
    }
    return files;
}
