import {InjectConfigInput} from "@/types/generator"
import projectTypes from "@/config/project-types.json"

type ProjectTypeConfig = {
    local: boolean
    github: boolean
    vercel: boolean
    database: boolean
}

export function getProjectTypeConfig(type: string): ProjectTypeConfig {

    const map = projectTypes as Record<string, ProjectTypeConfig>

    return map[type] || map["landing"]
}

export function buildProjectConfig(project: InjectConfigInput) {

    const baseUrl = `https://${project.slug}.vercel.app`

    const description =
        project.description ||
        [project.activity, project.city && `à ${project.city}`]
            .filter(Boolean)
            .join(" ")

    return {
        site: {
            name: project.name,
            description: description || "Site web professionnel",
            url: baseUrl,
            author: project.name,
            locale: "fr_FR",
            logo: "/logo.webp",
            logoMono: "/logo-mono.webp",
            logoSize: 36,
            ogImage: "/og-image.webp"
        },

        seo: {
            title: project.name,
            description: description,
            image: "/og-image.webp",
            index: true
        },

        navigation: [
            ...((project.pages ?? []).map((p, i) => ({
                name: p.name,
                href: i === 0 ? "/" : "/" + p.name.toLowerCase().replace(/\s+/g, "-"),
                title: p.name,
                description: p.name,
                index: true,
                sitemap: true,
                visible: true,
                type: "main"
            }))),

            {
                name: "Mentions légales",
                href: "/mentions-legales",
                type: "legal"
            },
            {
                name: "Politique de confidentialité",
                href: "/politique-confidentialite",
                type: "legal"
            },
            {
                name: "CGV",
                href: "/cgv",
                type: "legal"
            }
        ],

        legal: {
            companyName: project.name,
            ownerName: project.name,
            legalStatus: "Auto-entrepreneur",
            address: project.city || "France",
            email: `contact@${project.slug}.com`,
            phone: project.phone ?? "",
            website: baseUrl,

            siret: project.siret ?? "",
            rcs: project.rcs ?? "",

            hostName: "Vercel",
            hostAddress: "San Francisco, USA",
            hostWebsite: "https://vercel.com",
            dataController: project.name,
            dataEmail: `contact@${project.slug}.com`
        }
    }
}