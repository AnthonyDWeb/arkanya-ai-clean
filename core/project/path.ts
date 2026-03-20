import path from "path"

export function getProjectPath(slug: string) {
    return path.join(process.cwd(), "storage", "generated", slug)
}