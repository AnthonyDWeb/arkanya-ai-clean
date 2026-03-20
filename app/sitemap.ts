import {getNavigation} from "@/core/config/getNavigation"
import {getSite} from "@/core/config/getSite"

export default function sitemap() {

    const { all } = getNavigation()
    const site = getSite()

    const pages = all.filter(p => p.sitemap !== false)

    return pages.map((page) => ({

        url: `${site.url}${page.href}`,
        lastModified: new Date(),

    }))

}