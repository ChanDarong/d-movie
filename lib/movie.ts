import trendingMoviesData from "@/data/trending_movies.json";
import nowPlayingMoviesData from "@/data/nowplaying_movies.json";
import trendingTv from "@/data/trending_tvs.json";

export type Movie = {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate: string;
  rating: number;
};

export type Banner = {
  id: number;
  title: string;
  backdropUrl: string;
  releaseDate: string;
  rating: number;
};

async function getTrendingMovies(): Promise<Movie[]> {
  return trendingMoviesData.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    posterUrl: `https://image.tmdb.org/t/p/w440_and_h660_face${movie.poster_path}`,
    releaseDate: movie.release_date,
    rating: movie.vote_average,
  }));
}

async function getNowPlayingMovies(): Promise<Banner[]> {
    return nowPlayingMoviesData.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      backdropUrl: `https://image.tmdb.org/t/p/w1066_and_h600_face${movie.backdrop_path}`,
      releaseDate: movie.release_date,
      rating: movie.vote_average,
    }));
}

async function getTrendingTVShows(): Promise<Movie[]> {
    return trendingTv.results.map((tv) => ({
      id: tv.id,
      title: tv.name,
      posterUrl: `https://image.tmdb.org/t/p/w440_and_h660_face${tv.poster_path}`,
      releaseDate: tv.first_air_date,
      rating: tv.vote_average,
    }));
}

export { getTrendingMovies, getNowPlayingMovies, getTrendingTVShows };