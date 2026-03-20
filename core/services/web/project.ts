import {createProject} from "./actions/create"
import {deleteProject} from "./actions/delete"
import {readProject, readProjects} from "./actions/read"
import {updateProject} from "./actions/update"

export const webProjectService = {
    create: createProject,
    delete: deleteProject,
    read: readProject,
    list: readProjects,
    update: updateProject,
}