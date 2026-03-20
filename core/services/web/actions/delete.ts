import fs from "fs"

import {github} from "@/core/integrations/github"
import {vercel} from "@/core/integrations/vercel"
import {deleteProjectDB} from "@/core/integrations/database/project"
import {getProjectPath} from "@/core/project/path"

export async function deleteProject(slug: string) {

    const path = getProjectPath(slug)

    if (fs.existsSync(path)) {
        fs.rmSync(path, { recursive: true, force: true })
    }

    await github.deleteRepo(slug)
    await vercel.remove(slug)
    await deleteProjectDB(slug)

    return { success: true }
}