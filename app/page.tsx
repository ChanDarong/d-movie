import HeroSection from "./herosection";
import MovieCard from "../components/movie-card";
import { Icon } from "@iconify/react";
import { getTrendingMovies } from "@/lib/movie";
import { getTrendingTVShows } from "@/lib/tv";
import Header from "../components/layouts/header";
import Link from "next/link";

export default async function Home() {
  const trendingMovies = await getTrendingMovies();
  const trendingTVShows = await getTrendingTVShows();

  return (
    <>
      <section className="relative flex flex-col">

        <HeroSection />
        
        <section className="px-4 lg:px-10 xl:px-20 py-10 md:py-15 lg:py-20 border-b border-neutral-400">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[clamp(1.5rem,5vw,4rem)] font-extrabold font-plus-jakarta-sans">
              Trending Movies
            </h3>
            <Link href="/movie" className="flex items-center gap-2 text-sm border-b border-black py-2 tracking-widest">
              View All
              <Icon icon="bi:arrow-right" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

        <section className="px-4 lg:px-10 xl:px-20 py-10 md:py-15 lg:py-20">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[clamp(1.5rem,5vw,4rem)] font-extrabold font-plus-jakarta-sans">
              Trending TV Shows
            </h3>
            <Link href="/tv-shows" className="flex items-center gap-2 text-sm border-b border-black py-2 tracking-widest">
              View All
              <Icon icon="bi:arrow-right" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {trendingTVShows.map((tv) => (
              <MovieCard key={tv.id} movie={tv} basePath="/tv-shows" />
            ))}
          </div>
        </section>
      </section>
    </>
  );
}
