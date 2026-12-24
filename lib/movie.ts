'use cache'

import { tmdb, toMovie, backdropUrl, posterUrl, type ListResponse, type Raw } from "./tmdb";

export type Movie = {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate: string;
  rating: number;
  mediaType: "movie" | "tv";
  runtime?: number; // minutes
};

export type Banner = {
  id: number;
  title: string;
  backdropUrl: string;
  releaseDate: string;
  rating: number;
  genres: string[];
};

export type Genre = { id: number; name: string };

export type Episode = { number: number; name: string };
export type Season = { number: number; episodeCount: number; name: string; episodes: Episode[] };

export type MovieDetails = {
  id: number;
  title: string;
  posterUrl: string;
  backdropUrl: string;
  releaseDate: string;
  rating: number;
  voteCount: number;
  runtime: number;
  genres: string[];
  overview: string;
  director: string | null;
  createdBy: string | null;
  imdbId: string | null;
  seasons?: Season[];
};


export async function getTrendingMovies(): Promise<Movie[]> {
  const data = await tmdb<ListResponse<Raw>>("/trending/movie/week");
  return withRuntime(data.results.map((raw) => toMovie(raw, "movie")));
}

export async function getNowPlayingMovies(): Promise<Banner[]> {
  const [data, genreList] = await Promise.all([
    tmdb<ListResponse<Raw>>("/movie/now_playing"),
    getGenres(),
  ]);
  const names = new Map(genreList.map((g) => [g.id, g.name]));
  return data.results.map((raw) => ({
    ...toMovie(raw),
    backdropUrl: backdropUrl(raw.backdrop_path ?? null),
    genres: (raw.genre_ids ?? []).map((id) => names.get(id) ?? "").filter(Boolean),
  }));
}

// ponytail: fixed sort — wire sort/genre params when the pills become functional
// ponytail: one detail fetch per card for runtime (list endpoints omit it) — 'use cache' makes repeats free
async function withRuntime(movies: Movie[]): Promise<Movie[]> {
  return Promise.all(movies.map(async (movie) => {
    try {
      const details = await getMovieDetails(movie.id);
      return { ...movie, runtime: details?.runtime ?? 0 };
    } catch {
      return { ...movie, runtime: 0 };
    }
  }));
}

export async function getMovies(page = 1, genre?: number): Promise<Movie[]> {
  const data = await tmdb<ListResponse<Raw>>("/discover/movie", {
    page: String(page),
    sort_by: "primary_release_date.desc",
    // newest first surfaces unreleased announcements without this filter
    "vote_count.gte": "20",
    ...(genre ? { with_genres: String(genre) } : {}),
  });
  return withRuntime(data.results.map((raw) => toMovie(raw, "movie")));
}

export async function getGenres(kind: "all" | "movie" | "tv" = "movie"): Promise<Genre[]> {
  if (kind === "all") {
    return [];
  }
  const data = await tmdb<{ genres: Genre[] }>(`/genre/${kind}/list`);
  return data.genres;
}

// /search/multi also returns people — dropped; only movies and TV shows surface
export async function searchMovies(query: string, type: string): Promise<Movie[]> {
  const data = await tmdb<ListResponse<Raw>>("/search/multi", { query, include_adult: "false" });
  return data.results.filter((raw) => {
    if (type === "all") {
      return raw.media_type === "movie" || raw.media_type === "tv";
    }
    return raw.media_type === type;
  }).map((raw) => toMovie(raw));
}

// ponytail: no certification (PG-13 etc.) — needs the /release_dates append when wanted
export async function getMovieDetails(id: number): Promise<MovieDetails | null> {
  try {
    const data = await tmdb<
      Raw & {
        title: string;
        runtime: number | null;
        overview: string;
        imdb_id: string | null;
        genres: Genre[];
        credits?: { crew: { job: string; name: string }[] };
      }
    >(`/movie/${id}`, { append_to_response: "credits" });

    return {
      id: data.id,
      title: data.title,
      posterUrl: posterUrl(data.poster_path),
      backdropUrl: backdropUrl(data.backdrop_path ?? null),
      releaseDate: data.release_date ?? "",
      rating: data.vote_average,
      voteCount: data.vote_count ?? 0,
      runtime: data.runtime ?? 0,
      genres: data.genres.map((genre) => genre.name),
      overview: data.overview,
      director: data.credits?.crew.find((crew) => crew.job === "Director")?.name ?? null,
      createdBy: null,
      imdbId: data.imdb_id,
    };
  } catch {
    return null;
  }
}
