import { MetadataRoute } from "next"
import { getAllSlugs } from "@/lib/blog-data"

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://arqclose.com"
    const blogSlugs = getAllSlugs()

    const staticPages = [
        "",
        "/blog",
        "/precos",
        "/sobre",
        "/contato",
        "/termos",
        "/privacidade",
    ].map((p) => ({
        url: `${baseUrl}${p}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: p === "" ? 1 : 0.8,
    }))

    const blogPages = blogSlugs.map((slug) => ({
        url: `${baseUrl}/blog/${slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.6,
    }))

    return [...staticPages, ...blogPages]
}
