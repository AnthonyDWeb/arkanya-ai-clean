import {webProjectService} from "@/core/services/web/project"

export async function POST(req: Request) {
    try {
        const { slug } = await req.json()

        const result = await webProjectService.delete(slug)

        return Response.json(result)
    } catch (error) {
        console.error("❌ delete error:", error)

        return Response.json(
            { error: "delete failed" },
            { status: 500 }
        )
    }
}