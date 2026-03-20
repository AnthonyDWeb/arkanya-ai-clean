import {execSync} from "child_process"

export function cloneTemplate(
    repo: string,
    dest: string,
    branch?: string
) {

    try {

        const branchOption = branch ? `-b ${branch}` : ""

        execSync(
            `git clone ${branchOption} ${repo} ${dest}`,
            { stdio: "inherit" }
        )

    } catch (error) {

        console.error("❌ Template clone failed:", error)
        throw new Error("Failed to clone template")
    }
}