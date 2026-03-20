import {generateMetadataFromPath} from "@/core/features/seo/generate-metadata"
import ProjectCard from "@/components/ProjectCard"
import Link from "next/link"

import {getProjects} from "@/core/database/projects"

export const metadata = generateMetadataFromPath("/projects")

export default async function ProjectsPage() {

    const projects = await getProjects()

    return (

        <main className="page">

            <div className="container-main">

                <div className="page-header fade-in">

                    <div className="flex justify-between items-center">

                        <div>
                            <h1 className="page-title">
                                Projets
                            </h1>

                            <p className="page-desc">
                                Gérez vos projets générés avec Arkanya AI.
                            </p>
                        </div>

                        <Link href="/generate" className="btn btn-primary">
                            Nouveau projet
                        </Link>

                    </div>

                </div>

                {projects.length === 0 ? (

                    <div className="card fade-in text-center">

                        <h2 className="text-lg font-semibold">
                            Aucun projet pour le moment
                        </h2>

                        <p className="mt-2 text-sm text-neutral-500">
                            Générez votre premier projet.
                        </p>

                    </div>

                ) : (

                    <div className="page-grid fade-in grid-2">

                        {projects.map((project) => (

                            <ProjectCard
                                key={project.id}
                                id={project.id}
                                slug={project.slug}
                                name={project.name}
                                repo={project.githubUrl ?? undefined}
                                deployment={project.vercelUrl ?? undefined}
                            />

                        ))}

                    </div>

                )}

            </div>

        </main>
    )
}