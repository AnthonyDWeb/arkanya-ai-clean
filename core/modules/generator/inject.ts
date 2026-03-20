import fs from "fs"
import path from "path"

import {InjectConfigInput} from "@/types/generator"
import {buildProjectConfig} from "@/core/project/config"

export function injectConfig(projectPath: string, project: InjectConfigInput) {

    const config = buildProjectConfig(project)

    const configDir = path.join(projectPath, "config")

    if (!fs.existsSync(configDir)) {
        fs.mkdirSync(configDir, { recursive: true })
    }

    Object.entries(config).forEach(([key, value]) => {
        fs.writeFileSync(
            path.join(configDir, `${key}.json`),
            JSON.stringify(value, null, 2)
        )
    })
}