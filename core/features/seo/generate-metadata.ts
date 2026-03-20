import {getNavigation} from "@/core/config/getNavigation"
import {getSite} from "@/core/config/getSite"
import {getSEO} from "@/core/config/getSEO"

export function generateMetadataFromPath(path: string) {

    const { all } = getNavigation()
    const site = getSite()
    const seo = getSEO()

    const page = all.find((p) => p.href === path)

    const title = page?.title ?? seo.title ?? site.name
    const description = page?.description ?? seo.description ?? site.description
    const index = page?.index ?? true

    const url = `${site.url}${path}`

    return {
        title: {
            default: title,
            template: `%s | ${site.name}`,
        },

        description,

        metadataBase: new URL(site.url),

        openGraph: {
            title,
            description,
            url,
            siteName: site.name,
            locale: site.locale,
            type: "website",
            images: [
                {
                    url: site.ogImage ?? "/og-image.webp",
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [site.ogImage ?? "/og-image.webp"],
        },

        robots: {
            index,
            follow: true,
        },

        authors: [
            {
                name: site.author,
            },
        ],
    }
}