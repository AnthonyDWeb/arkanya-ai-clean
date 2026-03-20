import {CreateProjectInput} from "./project"

export type InjectConfigInput = CreateProjectInput & {
    id: string
    slug: string
    createdAt: Date
    updatedAt: Date
    phone?: string
    siret?: string
    rcs?: string
}