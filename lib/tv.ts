'use cache'

import { tmdb, toMovie, backdropUrl, posterUrl, type ListResponse, type Raw } from "./tmdb";
import { type Genre, type Movie, type MovieDetails } from "./movie";

export async function getTrendingTVShows(): Promise<Movie[]> {
    const data = await tmdb<ListResponse<Raw>>("/trending/tv/week");
    return data.results.map(toMovie);
}

// ponytail: fixed sort — wire sort/genre params when the pills become functional
export async function getTVShows(page = 1, genre?: number): Promise<Movie[]> {
    const data = await tmdb<ListResponse<Raw>>("/discover/tv", {
        page: String(page),
        sort_by: "first_air_date.desc",
        "vote_count.gte": "20",
        ...(genre ? { with_genres: String(genre) } : {}),
    });
    return data.results.map(toMovie);
}

// ponytail: first-episode runtime only — per-episode times arrive with a season/episode picker
export async function getTVShowDetails(id: number): Promise<MovieDetails | null> {
    try {
        const data = await tmdb<
            Raw & {
                name: string;
                first_air_date: string | null;
                overview: string;
                genres: Genre[];
                episode_run_time?: number[];
                created_by?: { name: string }[];
                external_ids?: { imdb_id: string | null };
            }
        >(`/tv/${id}`, { append_to_response: "external_ids" });

        return {
            id: data.id,
            title: data.name,
            posterUrl: posterUrl(data.poster_path),
            backdropUrl: backdropUrl(data.backdrop_path ?? null),
            releaseDate: data.first_air_date ?? "",
            rating: data.vote_average,
            runtime: data.episode_run_time?.[0] ?? 0,
            genres: data.genres.map((genre) => genre.name),
            overview: data.overview,
            director: null,
            createdBy: data.created_by?.[0]?.name ?? null,
            imdbId: data.external_ids?.imdb_id ?? null,
        };
    } catch {
        return null;
    }
}
