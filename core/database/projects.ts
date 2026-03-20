import {db} from "./db"
import {projects} from "./schema"
import {eq} from "drizzle-orm"

type SaveInput = {
    id?: string
    slug: string
    name?: string

    projectType?: string
    appType?: string

    githubUrl?: string
    vercelUrl?: string

    status?: string
    step?: string

    error?: {
        message: string
        step: string
    }
}

/*
--------------------------------
SAVE / UPDATE
--------------------------------
*/
export async function saveProject(input: SaveInput) {

    const existing = await db
        .select()
        .from(projects)
        .where(eq(projects.slug, input.slug))

    if (existing.length === 0) {

        await db.insert(projects).values({
            id: input.id!,
            slug: input.slug,
            name: input.name!,
            projectType: input.projectType!,
            appType: input.appType,
            githubUrl: input.githubUrl,
            vercelUrl: input.vercelUrl,
            status: input.status || "initializing",
            step: input.step,
            error: input.error
        })

        return
    }

    await db
        .update(projects)
        .set({
            ...(input.name && { name: input.name }),
            ...(input.projectType && { projectType: input.projectType }),
            ...(input.appType && { appType: input.appType }),
            ...(input.githubUrl && { githubUrl: input.githubUrl }),
            ...(input.vercelUrl && { vercelUrl: input.vercelUrl }),
            ...(input.status && { status: input.status }),
            ...(input.step && { step: input.step }),
            ...(input.error && { error: input.error }),
            updatedAt: new Date()
        })
        .where(eq(projects.slug, input.slug))
}

/*
--------------------------------
GET ALL
--------------------------------
*/
export async function getProjects() {
    return db.select().from(projects)
}

/*
--------------------------------
GET ONE
--------------------------------
*/
export async function getProject(slug: string) {

    const result = await db
        .select()
        .from(projects)
        .where(eq(projects.slug, slug))

    return result[0] || null
}

/*
--------------------------------
DELETE
--------------------------------
*/
export async function deleteProjectDB(slug: string) {
    await db.delete(projects).where(eq(projects.slug, slug));
}