// ArqClose Blog — MDX Loader
// Reads .mdx files from content/blog/ and parses frontmatter

import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"

const BLOG_DIR = path.join(process.cwd(), "content", "blog")

export interface BlogPostMeta {
    slug: string
    title: string
    excerpt: string
    cluster: string
    type: "pillar" | "satellite"
    publishedAt: string
    updatedAt?: string
    readTime: string
    tags: string[]
    relatedSlugs: string[]
    cover: string
    author: {
        name: string
        role: string
        avatar: string
    }
    seo?: {
        metaTitle?: string
        metaDescription?: string
        canonical?: string
    }
}

export interface BlogPost extends BlogPostMeta {
    contentHtml: string
}

export interface BlogCluster {
    id: string
    name: string
    description: string
    icon: string
    color: string
    pillarSlug: string
}

// ─── CLUSTER DEFINITIONS ────────────────────────────────────

export const blogClusters: BlogCluster[] = [
    {
        id: "propostas",
        name: "Propostas que Fecham",
        description: "Tudo sobre criar propostas de arquitetura irresistíveis que convertem clientes.",
        icon: "FileText",
        color: "#FF4D00",
        pillarSlug: "guia-completo-propostas-arquitetura",
    },
    {
        id: "gestao",
        name: "Gestão de Escritório",
        description: "Estratégias para gerenciar e escalar seu escritório de arquitetura.",
        icon: "Building2",
        color: "#2563EB",
        pillarSlug: "gestao-escritorio-arquitetura-guia",
    },
    {
        id: "tecnologia",
        name: "Tecnologia & IA",
        description: "Como a tecnologia e inteligência artificial estão transformando a arquitetura.",
        icon: "Cpu",
        color: "#8B5CF6",
        pillarSlug: "tecnologia-ia-arquitetura-moderna",
    },
    {
        id: "marketing",
        name: "Marketing para Arquitetos",
        description: "Atraia clientes qualificados com estratégias de marketing digital.",
        icon: "Megaphone",
        color: "#059669",
        pillarSlug: "marketing-digital-arquitetos-guia",
    },
]

// ─── FILE SYSTEM OPERATIONS ─────────────────────────────────

function getMdxFiles(): string[] {
    if (!fs.existsSync(BLOG_DIR)) return []
    return fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"))
}

function parseMdxFile(filename: string): { meta: BlogPostMeta; content: string } {
    const filePath = path.join(BLOG_DIR, filename)
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(fileContent)
    const slug = filename.replace(/\.mdx$/, "")

    return {
        meta: {
            slug,
            title: data.title || "",
            excerpt: data.excerpt || "",
            cluster: data.cluster || "",
            type: data.type || "satellite",
            publishedAt: data.publishedAt || "",
            updatedAt: data.updatedAt,
            readTime: data.readTime || "5 min",
            tags: data.tags || [],
            relatedSlugs: data.relatedSlugs || [],
            cover: data.cover || "",
            author: data.author || { name: "ArqClose", role: "Equipe", avatar: "" },
            seo: data.seo,
        },
        content,
    }
}

// ─── PUBLIC API ──────────────────────────────────────────────

export function getAllPostsMeta(): BlogPostMeta[] {
    const files = getMdxFiles()
    const posts = files.map((f) => parseMdxFile(f).meta)
    return posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function getAllSlugs(): string[] {
    return getMdxFiles().map((f) => f.replace(/\.mdx$/, ""))
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    const filename = `${slug}.mdx`
    const filePath = path.join(BLOG_DIR, filename)

    if (!fs.existsSync(filePath)) return null

    const { meta, content } = parseMdxFile(filename)

    const result = await remark().use(html, { sanitize: false }).process(content)

    return {
        ...meta,
        contentHtml: result.toString(),
    }
}

export function getPostsByCluster(clusterId: string): BlogPostMeta[] {
    return getAllPostsMeta().filter((p) => p.cluster === clusterId)
}

export function getPillarPost(clusterId: string): BlogPostMeta | undefined {
    return getAllPostsMeta().find((p) => p.cluster === clusterId && p.type === "pillar")
}

export function getSatellitePosts(clusterId: string): BlogPostMeta[] {
    return getAllPostsMeta().filter((p) => p.cluster === clusterId && p.type === "satellite")
}

export function getRelatedPosts(post: BlogPostMeta): BlogPostMeta[] {
    const allPosts = getAllPostsMeta()
    return post.relatedSlugs
        .map((slug) => allPosts.find((p) => p.slug === slug))
        .filter(Boolean) as BlogPostMeta[]
}

export function getClusterForPost(post: BlogPostMeta): BlogCluster | undefined {
    return blogClusters.find((c) => c.id === post.cluster)
}
