import fs from "fs"
import path from "path"

import {PageItem} from "@/types/project"

export function generatePages(
    projectPath: string,
    pages: PageItem[],
    company: string
) {
    const appDir = path.join(projectPath, "app")

    if (pages.length === 0) {
        pages.push({ id: Date.now(), name: company })
    }

    pages.forEach((page, index) => {
        const isHome = index === 0

        const slug = isHome
            ? ""
            : page.name.toLowerCase().replace(/\s+/g, "-")

        const route = isHome ? "/" : `/${slug}`

        const dir = path.join(appDir, slug)

        if (!isHome) fs.mkdirSync(dir, { recursive: true })

        const file = isHome
            ? path.join(appDir, "page.tsx")
            : path.join(dir, "page.tsx")

        fs.writeFileSync(file, `
import { generateMetadataFromPath } from "@/core/features/seo/generate-metadata"

export const metadata = generateMetadataFromPath("${route}")

export default function Page() {
  return (
    <div className="container-main">
      <h1>${isHome ? company : page.name}</h1>
    </div>
  )
}
`)
    })
}