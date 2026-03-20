import {execSync} from "child_process"

export function deployProject(path: string): string {
    try {
        const output = execSync(`vercel --prod --yes`, {
            cwd: path,
            encoding: "utf-8",
            stdio: "pipe"
        })

        console.log("🟢 Vercel output:\n", output)

        const match = output.match(/https:\/\/[^\s]+/)

        if (!match) {
            return ""
        }

        return match[0]
    } catch (error: unknown) {
        console.error("❌ Vercel deploy failed")

        if (error instanceof Error) {
            console.error(error.message)
        }

        const err = error as {
            stdout?: Buffer
            stderr?: Buffer
        }

        if (err.stdout) {
            console.error("STDOUT:\n", err.stdout.toString())
        }

        if (err.stderr) {
            console.error("STDERR:\n", err.stderr.toString())
        }

        return ""
    }
}

export function deleteVercelProject(slug: string) {
    try {
        execSync(`vercel remove ${slug} --yes`, {
            stdio: "inherit"
        })
    } catch {}
}