'use cache'

import { tmdb, toMovie, backdropUrl, posterUrl, type ListResponse, type Raw } from "./tmdb";
import { type Genre, type Movie, type MovieDetails, type Season } from "./movie";

// one detail fetch per card for runtime — same tradeoff as movie.ts withRuntime
async function withRuntime(shows: Movie[]): Promise<Movie[]> {
    return Promise.all(shows.map(async (show) => {
        try {
            const details = await getTVShowDetails(show.id);
            return { ...show, runtime: details?.runtime ?? 0 };
        } catch {
            return { ...show, runtime: 0 };
        }
    }));
}

export async function getTrendingTVShows(): Promise<Movie[]> {
    const data = await tmdb<ListResponse<Raw>>("/trending/tv/week");
    return withRuntime(data.results.map((raw) => toMovie(raw, "tv")));
}

// ponytail: fixed sort — wire sort/genre params when the pills become functional
export async function getTVShows(page = 1, genre?: number): Promise<Movie[]> {
    const data = await tmdb<ListResponse<Raw>>("/discover/tv", {
        page: String(page),
        sort_by: "first_air_date.desc",
        "vote_count.gte": "20",
        ...(genre ? { with_genres: String(genre) } : {}),
    });
    return withRuntime(data.results.map((raw) => toMovie(raw, "tv")));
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
                seasons?: { season_number: number; episode_count: number; name: string }[];
            }
        >(`/tv/${id}`, { append_to_response: "external_ids" });

        const seasons = (data.seasons?.filter((s) => s.season_number > 0) ?? []).map(
            (s): Season => ({ number: s.season_number, episodeCount: s.episode_count, name: s.name, episodes: [] })
        );
        // one request per season for episode titles — cached alongside the show
        await Promise.all(seasons.map(async (season) => {
            try {
                const seasonData = await tmdb<{ episodes: { episode_number: number; name: string | null }[] }>(`/tv/${id}/season/${season.number}`);
                season.episodes = seasonData.episodes.map((ep) => ({ number: ep.episode_number, name: ep.name ?? "" }));
            } catch {
                // titles unavailable — picker falls back to bare episode numbers
            }
        }));

        return {
            id: data.id,
            title: data.name,
            posterUrl: posterUrl(data.poster_path),
            backdropUrl: backdropUrl(data.backdrop_path ?? null),
            releaseDate: data.first_air_date ?? "",
            rating: data.vote_average,
            voteCount: data.vote_count ?? 0,
            runtime: data.episode_run_time?.[0] ?? 0,
            genres: data.genres.map((genre) => genre.name),
            overview: data.overview,
            director: null,
            createdBy: data.created_by?.[0]?.name ?? null,
            imdbId: data.external_ids?.imdb_id ?? null,
            seasons,
        };
    } catch {
        return null;
    }
}
