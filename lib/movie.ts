'use cache'

import { tmdb, toMovie, backdropUrl, posterUrl, type ListResponse, type Raw } from "./tmdb";

export type Movie = {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate: string;
  rating: number;
  mediaType: "movie" | "tv";
};

export type Banner = {
  id: number;
  title: string;
  backdropUrl: string;
  releaseDate: string;
  rating: number;
};

export type Genre = { id: number; name: string };

export type MovieDetails = {
  id: number;
  title: string;
  posterUrl: string;
  backdropUrl: string;
  releaseDate: string;
  rating: number;
  runtime: number;
  genres: string[];
  overview: string;
  director: string | null;
  createdBy: string | null;
  imdbId: string | null;
};


export async function getTrendingMovies(): Promise<Movie[]> {
  const data = await tmdb<ListResponse<Raw>>("/trending/movie/week");
  return data.results.map(toMovie);
}

export async function getNowPlayingMovies(): Promise<Banner[]> {
  const data = await tmdb<ListResponse<Raw>>("/movie/now_playing");
  return data.results.map((raw) => ({ ...toMovie(raw), backdropUrl: backdropUrl(raw.backdrop_path ?? null) }));
}

// ponytail: fixed sort — wire sort/genre params when the pills become functional
export async function getMovies(page = 1, genre?: number): Promise<Movie[]> {
  const data = await tmdb<ListResponse<Raw>>("/discover/movie", {
    page: String(page),
    sort_by: "primary_release_date.desc",
    // newest first surfaces unreleased announcements without this filter
    "vote_count.gte": "20",
    ...(genre ? { with_genres: String(genre) } : {}),
  });
  return data.results.map(toMovie);
}

export async function getGenres(kind: "movie" | "tv" = "movie"): Promise<Genre[]> {
  const data = await tmdb<{ genres: Genre[] }>(`/genre/${kind}/list`);
  return data.genres;
}

// /search/multi also returns people — dropped; only movies and TV shows surface
export async function searchMovies(query: string): Promise<Movie[]> {
  const data = await tmdb<ListResponse<Raw>>("/search/multi", { query, include_adult: "false" });
  return data.results.filter((raw) => raw.media_type === "movie" || raw.media_type === "tv").map(toMovie);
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
