import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { tmdb, toMovie, type ListResponse, type Raw } from "@/lib/tmdb";
import { mediaHref } from "@/lib/utils";
import { SITE_URL } from "@/lib/seo";

// ponytail: top 5 pages (~100 titles) per kind — sitemap is a discovery hint; extend pages or add generateSitemaps when the catalog matters
const PAGES = 5;

async function list(path: string, basePath: string): Promise<MetadataRoute.Sitemap> {
    const responses = await Promise.all(
        Array.from({ length: PAGES }, (_, i) =>
            tmdb<ListResponse<Raw>>(path, { page: String(i + 1), sort_by: "popularity.desc", "vote_count.gte": "50" })
        )
    );
    return responses.flatMap((response) =>
        response.results
            .filter((raw) => raw.poster_path)
            .map((raw) => ({ url: `${SITE_URL}${mediaHref(basePath, toMovie(raw))}`, lastModified: new Date() }))
    );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    "use cache";
    cacheLife("max");

    const staticPages = ["", "/movie", "/tv-shows", "/about", "/terms"].map((path) => ({
        url: `${SITE_URL}${path}`,
        lastModified: new Date(),
    }));

    const [movies, shows] = await Promise.all([
        list("/discover/movie", "/movie"),
        list("/discover/tv", "/tv-shows"),
    ]);

    return [...staticPages, ...movies, ...shows];
}
