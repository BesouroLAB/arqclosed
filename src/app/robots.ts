import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/admin",
                "/dashboard",
                "/api",
                "/login",
                "/v/",
            ],
        },
        sitemap: "https://arqclose.com/sitemap.xml",
    }
}
