import fs from "fs"
import path from "path"

export function cleanTemplate(projectPath: string) {

    const remove = [
        ".git",
        ".github",
        ".next",
        ".vercel",
        "node_modules"
    ]

    remove.forEach(file => {
        const target = path.join(projectPath, file)
        if (fs.existsSync(target)) {
            fs.rmSync(target, { recursive: true, force: true })
        }
    })
}

export function cleanPages(projectPath: string) {

    const appDir = path.join(projectPath, "app")

    if (!fs.existsSync(appDir)) return

    const keep = ["layout.tsx", "globals.css", "robots.ts", "sitemap.ts"]

    fs.readdirSync(appDir).forEach(entry => {

        if (keep.includes(entry)) return

        fs.rmSync(path.join(appDir, entry), {
            recursive: true,
            force: true
        })
    })
}