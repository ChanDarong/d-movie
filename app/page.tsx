import HeroSection from "./herosection";
import MovieCard from "../components/movie-card";
import { Icon } from "@iconify/react";
import { getTrendingMovies } from "@/lib/movie";
import { getTrendingTVShows } from "@/lib/tv";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import Link from "next/link";
import SeeAllLink from "./see-all";
import HomeSection from "./home-section";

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
        
        <HomeSection type="trending_movies" datas={trendingMovies} />

        <HomeSection type="trending_tv" datas={trendingTVShows} />
      </section>
    </>
  );
}
