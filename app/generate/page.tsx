import {generateMetadataFromPath} from "@/core/features/seo/generate-metadata"
import GenerateForm from "@/components/GenerateForm"

export const metadata = generateMetadataFromPath("/generate")

export default function GeneratePage() {
    return (
        <main className="container-main py-16">

            <div className="page-header">
                <h1 className="page-title">
                    Générer un site
                </h1>

                <p className="page-desc">
                    Créez et déployez automatiquement un site professionnel.
                </p>
            </div>

            <GenerateForm />

        </main>
    )
}