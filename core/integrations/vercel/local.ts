import {deleteVercelProject, deployProject} from "@/core/integrations/vercel/local-impl"

export const vercelLocal = {
    deploy: async (projectPath: string): Promise<string> => {
        return deployProject(projectPath)
    },

    remove: async (slug: string): Promise<void> => {
        return deleteVercelProject(slug)
    }
}