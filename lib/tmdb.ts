const BASE = "https://api.themoviedb.org/3";

// Raw list-entry shape shared by movie and tv endpoints
export type Raw = {
  id: number;
  media_type?: "movie" | "tv" | "person";
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  genre_ids?: number[];
  vote_average: number;
  vote_count?: number;
};

export type ListResponse<T> = { results: T[] };

type MovieItem = {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate: string;
  rating: number;
  mediaType: "movie" | "tv";
};

export const posterUrl = (path: string | null) => (path ? `https://image.tmdb.org/t/p/w440_and_h660_face${path}` : "");
export const backdropUrl = (path: string | null) => (path ? `https://image.tmdb.org/t/p/w1066_and_h600_face${path}` : "");

export function toMovie(raw: Raw, type?: "movie" | "tv"): MovieItem {
  return {
    id: raw.id,
    title: raw.title ?? raw.name ?? "Untitled",
    posterUrl: posterUrl(raw.poster_path),
    releaseDate: raw.release_date ?? raw.first_air_date ?? "",
    rating: raw.vote_average,
    // list endpoints (/discover, /trending/{kind}) omit media_type — caller pins it
    mediaType: type ?? (raw.media_type === "tv" ? "tv" : "movie"),
  };
}

export async function tmdb<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error("Missing TMDB_API_KEY — add it to .env.local");

  const url = new URL(BASE + path);
  url.searchParams.set("language", "en-US");
  for (const [name, value] of Object.entries(params)) url.searchParams.set(name, value);

  // v4 read access token (JWT) goes in a header, v3 key goes in the query string
  const headers = key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : undefined;
  if (!headers) url.searchParams.set("api_key", key);

  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`TMDB ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}
