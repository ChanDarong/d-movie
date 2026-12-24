import HeroSection from "./herosection";
import MovieCard from "../components/movie-card";
import { Icon } from "@iconify/react";
import { getTrendingMovies } from "@/lib/movie";
import { getTrendingTVShows } from "@/lib/tv";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import Header from "../components/layouts/header";
import Link from "next/link";
import SeeAllLink from "./see-all";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: "Watch free movies and TV series online — no sign-up needed.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/search?query={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default async function Home() {
  const trendingMovies = await getTrendingMovies();
  const trendingTVShows = await getTrendingTVShows();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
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
            <SeeAllLink href="/movie" />
          </div>
        </section>

        <section className="px-4 lg:px-10 xl:px-20 py-10 md:py-15 lg:py-20">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[clamp(1.5rem,5vw,4rem)] font-extrabold font-plus-jakarta-sans">
              Trending TV Series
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
            <SeeAllLink href="/tv-shows" />
          </div>
        </section>
      </section>
    </>
  );
}
