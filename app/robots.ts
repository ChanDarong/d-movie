import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/", disallow: ["/api/"] },
            // AI answer engines: let them crawl so DHPlix can be cited in AI answers
            {
                userAgent: [
                    "GPTBot", "OAI-SearchBot", "ChatGPT-User",
                    "ClaudeBot", "Claude-User", "Claude-SearchBot",
                    "PerplexityBot", "Perplexity-User",
                    "Google-Extended", "Applebot-Extended",
                    "Bytespider", "meta-externalagent", "CCBot", "Amazonbot",
                ],
                allow: "/",
                disallow: ["/api/"],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
