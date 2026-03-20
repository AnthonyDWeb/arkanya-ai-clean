import {json, pgTable, text, timestamp} from "drizzle-orm/pg-core"

export const projects = pgTable("projects", {

    id: text("id").primaryKey(),

    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),

    projectType: text("project_type").notNull(),
    appType: text("app_type"),

    githubUrl: text("github_url"),
    vercelUrl: text("vercel_url"),

    status: text("status").notNull(),

    step: text("step"),
    error: json("error"),

    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow()
})