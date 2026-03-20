"use client"

import Link from "next/link"
import {Eye, Github, Globe} from "lucide-react"
import DeleteProjectButton from "./DeleteProjectButton"

type Props = {
    id: string
    slug: string
    name: string
    repo?: string
    deployment?: string
}

export default function ProjectCard({ slug, name, repo, deployment }: Props) {

    const status =
        deployment ? "deployed" :
            repo ? "github" :
                "local"

    return (
        <div className="project-card hover-lift">

            <div className="project-card-left">
                <h3>{name}</h3>

                <span className={`project-status status-${status}`}>
                    {status}
                </span>
            </div>

            <div className="project-card-actions">

                <Link
                    href={`/projects/${slug}`}
                    className="icon-btn button-press"
                    title="Voir"
                >
                    <Eye size={18} />
                </Link>

                {deployment && (
                    <Link
                        href={deployment}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-btn button-press"
                        title="Site"
                    >
                        <Globe size={18}/>
                    </Link>
                )}

                {repo && (
                    <Link
                        href={repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-btn button-press"
                        title="GitHub"
                    >
                        <Github size={18}/>
                    </Link>
                )}

                <DeleteProjectButton slug={slug}/>

            </div>

        </div>
    )
}