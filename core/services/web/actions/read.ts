import {getProject, getProjects} from "@/core/integrations/database/project"

export async function readProject(slug: string) {
    return getProject(slug)
}

export async function readProjects() {
    return getProjects()
}