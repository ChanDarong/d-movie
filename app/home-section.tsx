"use client";

import MovieCard from "../components/movie-card";
import { Icon } from "@iconify/react";
import Link from "next/link";
import SeeAllLink from "./see-all";
import ScrollRow from "@/components/scroll-row";
import { Movie } from "@/lib/movie";

type HomeSectionProps = {
    type: "trending_movies" | "trending_tv";
    datas: Movie[];
};

export default function HomeSection({ type, datas }: HomeSectionProps) {
    let title = "";
    let seeAll = "";
    if (type === "trending_movies") {
        title = "Trending Movies";
        seeAll = "/movie";
    } else if (type === "trending_tv") {
        title = "Trending TV Series";
        seeAll = "/tv-shows";
    }

    return (
        <section className="px-4 lg:px-10 xl:px-20 py-10 md:py-15 lg:py-20 border-b border-neutral-400">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[clamp(1.5rem,5vw,4rem)] font-extrabold font-plus-jakarta-sans">
              {title}
            </h3>
            <Link href={seeAll} className="flex items-center gap-2 text-sm border-b border-black py-2 tracking-widest">
              View All
              <Icon icon="bi:arrow-right" />
            </Link>
          </div>
          <ScrollRow label={title}>
            {datas.map((data) => (
              <div key={data.id} className="snap-start shrink-0">
                <MovieCard movie={data} className="w-[clamp(170px,50vw,250px)]" />
              </div>
            ))}
            <SeeAllLink href={seeAll} />
          </ScrollRow>
        </section>
    )
}
