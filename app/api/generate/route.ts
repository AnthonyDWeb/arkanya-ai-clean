import {webProjectService} from "@/core/services/web/project"

export async function POST(req: Request) {
    try {
        const data = await req.json()

        console.log("inside api/generate data ->", data)

        const result = await webProjectService.create(data)
        console.log("inside api/generate result ->", Response.json(result))
        return Response.json(result)
    } catch (error) {
        console.error("❌ generate error:", error)

        return Response.json(
            { error: "generation failed" },
            { status: 500 }
        )
    }
}