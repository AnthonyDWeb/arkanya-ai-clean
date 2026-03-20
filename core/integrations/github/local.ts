import {createRepo, deleteRepo, pushRepo} from "@/core/integrations/github/local-impl"

export const githubLocal = {
    createRepo: async (slug: string): Promise<string> => {
        return createRepo(slug)
    },

    pushRepo: async (projectPath: string, repo: string): Promise<void> => {
        return pushRepo(projectPath, repo)
    },

    deleteRepo: async (slug: string): Promise<void> => {
        return deleteRepo(slug)
    }
}