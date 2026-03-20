import fs from "fs"
import crypto from "crypto"

import {slugify} from "@/lib/utils/slug"

import {cloneTemplate} from "@/core/modules/templates/clone"
import {getTemplate} from "@/core/modules/templates/get"

import {injectConfig} from "@/core/modules/generator/inject"
import {generatePages} from "@/core/modules/generator/pages"
import {cleanPages, cleanTemplate} from "@/core/modules/generator/clean"

import {github} from "@/core/integrations/github"
import {vercel} from "@/core/integrations/vercel"
import {saveProject} from "@/core/integrations/database/project"

import {getProjectPath} from "@/core/project/path"
import {getProjectTypeConfig} from "@/core/project/config"

import {CreateProjectInput} from "@/types/project"

export async function createProject(data: CreateProjectInput) {

    console.log("inside createProject", data)

    const slug = slugify(data.name)
    const id = crypto.randomUUID()
    const path = getProjectPath(slug)

    const config = getProjectTypeConfig(data.projectType)

    let repo: string | undefined
    let deployment: string | undefined

    if (fs.existsSync(path)) {
        fs.rmSync(path, { recursive: true, force: true })
    }

    const template = getTemplate(data.projectType)

    cloneTemplate(template.repo, path, template.branch)

    cleanTemplate(path)
    cleanPages(path)

    injectConfig(path, {
        ...data,
        id,
        slug,
        createdAt: new Date(),
        updatedAt: new Date()
    })

    generatePages(path, data.pages || [], data.name)

    // 🔥 GITHUB
    if (config.github) {
        repo = await github.createRepo(slug)
        await github.pushRepo(path, repo)
    }

    // 🔥 VERCEL
    if (config.vercel) {
        deployment = await vercel.deploy(path)
    }

    // 🔥 DATABASE
    if (config.database) {
        await saveProject({
            id,
            slug,
            name: data.name,
            projectType: data.projectType,
            appType: data.appType,
            githubUrl: repo,
            vercelUrl: deployment,
            status: "success"
        })
    }

    return { slug, repo, deployment }
}