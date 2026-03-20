import {generateMetadataFromPath} from "@/core/features/seo/generate-metadata"
import Link from "next/link";

export const metadata = generateMetadataFromPath("/")

export default function TemplatesPage() {
    return (
        <div className="flex flex-col gap-6">

            <h1 className="text-3xl font-bold">
                Arkanya AI
            </h1>

            <p>
                Generate complete websites automatically.
            </p>

            <Link
                href="/generate"
                className="w-fit rounded bg-black px-4 py-2 text-white"
            >
                Generate a site
            </Link>

        </div>
    )
}