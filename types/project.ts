export type ProjectType =
    | "landing"
    | "website"
    | "ecommerce"
    | "webapp"

export type AppType =
    | "classic"
    | "pwa"

export type ProjectMode =
    | "client"
    | "template"

export type PageItem = {
    id: number
    name: string
}

export type CreateProjectInput = {
    name: string

    activity?: string
    city?: string
    description?: string

    projectType: ProjectType
    appType?: AppType

    pages: PageItem[]

    mode: ProjectMode

    deploy?: boolean
}

export type ProjectStatus =
    | "initializing"
    | "cloning"
    | "cleaning"
    | "injecting"
    | "generating"
    | "creating_repo"
    | "pushing"
    | "deploying"
    | "success"
    | "error"

export type Project = {
    id: string
    slug: string

    name: string

    projectType: ProjectType
    appType?: AppType

    activity?: string
    city?: string
    description?: string

    pages: PageItem[]

    githubUrl?: string
    vercelUrl?: string

    mode: ProjectMode

    status: ProjectStatus

    step?: string
    error?: {
        message: string
        step: string
    }

    createdAt: Date
    updatedAt: Date
}

export type ProjectData = {
    appType?: string
    activity?: string
    city?: string
    pages?: PageItem[]
    mode?: ProjectMode
}