"use client"

import {useState} from "react"
import type {AppType, PageItem, ProjectType} from "@/types/project"

export default function GenerateForm() {

    const [name, setName] = useState("")

    const [activity, setActivity] = useState("")
    const [city, setCity] = useState("")
    const [description, setDescription] = useState("")

    const [projectType, setProjectType] =
        useState<ProjectType>("website")

    const [appType, setAppType] =
        useState<AppType>("classic")

    const [mode, setMode] =
        useState<"client" | "template">("client")

    const [pages, setPages] = useState<PageItem[]>([
        {id: 1, name: "Accueil"},
        {id: 2, name: "Contact"}
    ])

    const [loading, setLoading] = useState(false)

    function addPage() {
        setPages(prev => [
            ...prev,
            {id: Date.now(), name: ""}
        ])
    }

    function updatePage(id: number, value: string) {
        setPages(prev =>
            prev.map(p =>
                p.id === id ? {...p, name: value} : p
            )
        )
    }

    function removePage(id: number) {
        setPages(prev =>
            prev.filter(p => p.id !== id)
        )
    }

    async function handleSubmit(e: React.FormEvent) {

        e.preventDefault()
        setLoading(true)

        try {

            const res = await fetch("/api/generate", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    name,
                    activity,
                    city,
                    description,
                    projectType,
                    appType,
                    pages,
                    mode
                })
            })

            const json = await res.json();
            console.log("json",json);
            if (!res.ok) {
                alert("Erreur génération")
            }

        } catch (err) {
            console.error(err)
            alert("Erreur serveur")
        }

        setLoading(false)
    }

    return (

        <form
            onSubmit={handleSubmit}
            className="card flex flex-col gap-8 max-w-xl"
        >

            <Input
                label="Nom du projet"
                value={name}
                onChange={setName}
            />

            <div className="flex flex-col gap-1">

                <label>Type de projet</label>

                <select
                    value={projectType}
                    onChange={(e) =>
                        setProjectType(
                            e.target.value as ProjectType
                        )
                    }
                    className="input"
                >

                    <option value="landing">Landing page</option>
                    <option value="website">Site vitrine</option>
                    <option value="ecommerce">Site e-commerce</option>
                    <option value="webapp">Application web</option>

                </select>

            </div>

            {projectType === "webapp" && (

                <div className="flex flex-col gap-2">

                    <label>Type d&apos;application</label>

                    <div className="flex gap-6">

                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                checked={appType === "classic"}
                                onChange={() => setAppType("classic")}
                            />
                            Classique
                        </label>

                        <label className="flex items-center gap-2">
                            <input
                                type="radio"
                                checked={appType === "pwa"}
                                onChange={() => setAppType("pwa")}
                            />
                            PWA
                        </label>

                    </div>

                </div>

            )}

            {projectType === "website" && (

                <>
                    <Input
                        label="Activité"
                        value={activity}
                        onChange={setActivity}
                    />

                    <Input
                        label="Ville"
                        value={city}
                        onChange={setCity}
                    />
                </>

            )}

            {(projectType === "webapp" ||
                projectType === "landing") && (

                <Input
                    label="Description"
                    value={description}
                    onChange={setDescription}
                />

            )}

            <div className="flex flex-col gap-3">

                <label>Pages du site</label>

                {pages.map(page => (

                    <div key={page.id} className="flex gap-2">

                        <input
                            value={page.name}
                            onChange={(e) =>
                                updatePage(page.id, e.target.value)
                            }
                            className="input flex-1"
                        />

                        <button
                            type="button"
                            onClick={() => removePage(page.id)}
                            className="btn btn-danger"
                        >
                            ✕
                        </button>

                    </div>

                ))}

                <button
                    type="button"
                    onClick={addPage}
                    className="btn btn-outline"
                >
                    Ajouter une page
                </button>

            </div>

            <div className="flex flex-col gap-2">

                <label>Mode</label>

                <div className="flex gap-6">

                    <label className="flex gap-2">
                        <input
                            type="radio"
                            checked={mode === "client"}
                            onChange={() => setMode("client")}
                        />
                        Client
                    </label>

                    <label className="flex gap-2">
                        <input
                            type="radio"
                            checked={mode === "template"}
                            onChange={() => setMode("template")}
                        />
                        Template
                    </label>

                </div>

            </div>

            <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
            >
                {loading ? "Génération..." : "Générer le site"}
            </button>

        </form>
    )
}

function Input({
                   label,
                   value,
                   onChange
               }: {
    label: string
    value: string
    onChange: (v: string) => void
}) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">
                {label}
            </label>
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="input"
            />
        </div>
    )
}