"use client"

import {useState} from "react"

export default function DeleteProjectButton({ slug }: { slug: string }) {
    const [loading, setLoading] = useState(false)

    async function handleDelete() {
        if (!confirm("Supprimer ce projet ?")) return

        try {
            setLoading(true)

            const res = await fetch("/api/delete", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ slug })
            })

            if (!res.ok) {
                console.error("Delete failed")
                alert("Erreur lors de la suppression")
                return
            }

            window.location.reload()
        } catch (error) {
            console.error(error)
            alert("Erreur lors de la suppression")
        } finally {
            setLoading(false)
        }
    }

    return (
        <button
            onClick={handleDelete}
            className="icon-btn danger"
            disabled={loading}
        >
            {loading ? "..." : "🗑"}
        </button>
    )
}