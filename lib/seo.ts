import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMovieDetails, type MovieDetails } from "./movie";
import { getTVShowDetails } from "./tv";
import { mediaHref } from "./utils";

export const SITE_URL = "https://dhplix.cc";
export const SITE_NAME = "DHPlix";

const kindPath = { movie: "/movie", tv: "/tv-shows" } as const;

export function mediaPath(kind: "movie" | "tv", media: { id: number; title: string }): string {
    return mediaHref(kindPath[kind], media);
}

// Shared generateMetadata for detail pages — uses the same cached loaders the page renders with
export async function detailMetadata(kind: "movie" | "tv", slug: string): Promise<Metadata> {
    const id = Number(slug.match(/^\d+/)?.[0]);
    const media: MovieDetails | null = Number.isInteger(id)
        ? kind === "tv" ? await getTVShowDetails(id) : await getMovieDetails(id)
        : null;
    if (!media) notFound();

    const year = media.releaseDate.slice(0, 4);
    const path = mediaPath(kind, media);
    const image = media.backdropUrl || media.posterUrl;
    const description = media.overview.length > 160
        ? `${media.overview.slice(0, 157)}...`
        : media.overview || `Watch ${media.title}${year ? ` (${year})` : ""} online free in HD on ${SITE_NAME}.`;

    return {
        title: `${media.title}${year ? ` (${year})` : ""}`,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: kind === "tv" ? "video.tv_show" : "video.movie",
            url: path,
            title: `${media.title}${year ? ` (${year})` : ""}`,
            description,
            siteName: SITE_NAME,
            images: [{ url: image }],
        },
        twitter: { card: "summary_large_image", title: media.title, description, images: [image] },
    };
}
