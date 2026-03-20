import {execSync} from "child_process"

const OWNER = "AnthonyDWeb"

export function createRepo(slug: string) {

    try {
        execSync(`gh repo create ${slug} --public --confirm`, {stdio: "inherit"})
    } catch {}

    return `https://github.com/${OWNER}/${slug}`
}

export function pushRepo(projectPath: string, repo: string) {

    execSync(`git init`, {cwd: projectPath, stdio: "inherit"})
    execSync(`git add .`, {cwd: projectPath, stdio: "inherit"})
    execSync(`git commit -m "init"`, {cwd: projectPath, stdio: "inherit"})
    execSync(`git branch -M main`, {cwd: projectPath, stdio: "inherit"})
    execSync(`git remote add origin ${repo}.git`, {cwd: projectPath, stdio: "inherit"})
    execSync(`git push -u origin main`, {cwd: projectPath, stdio: "inherit"})
}

export function deleteRepo(slug: string) {
    try {
        execSync(`gh repo delete ${OWNER}/${slug} --yes`, {stdio: "inherit"})
    } catch {}
}