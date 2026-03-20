import templates from "@/config/templates.json"

export type Template = {
    name: string
    repo: string
    branch?: string
}

const map = templates as unknown as Record<string, Template>

export function getTemplate(type: string): Template {

    if (!map[type]) {
        return map["default"]
    }

    return map[type]
}