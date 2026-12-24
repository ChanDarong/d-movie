import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "../movie/loading";
import MovieBrowser from "@/components/movie-browser";


export const metadata: Metadata = {
    title: "TV Series",
    description: "Explore and watch TV series online free on DHPlix — browse by genre, trending and new episodes.",
    alternates: { canonical: "/tv-shows" },
};

type TVShowsPageProps = { searchParams: Promise<{ genre?: string }> };

// Runtime data (searchParams + TMDB) lives here so the hero shell above can prerender
async function TVResults({ searchParams }: TVShowsPageProps) {
    const params = await searchParams;
    const genre = Number(params.genre) || undefined;
    return <MovieBrowser kind="tv" basePath="/tv-shows" genre={genre} />;
}

export default function TVShowsPage({ searchParams }: TVShowsPageProps) {
    return (
        <div className="relative flex flex-col">
            {/* h-[20vh] sm:h-[25vh] md:h-[30vh] */}
            <section className="px-4 lg:px-10 xl:px-20 pt-20 pb-7 bg-black">
                <div className="flex flex-col justify-end h-full">
                    <h1 className="text-[clamp(4rem,12vw,9rem)] font-semibold font-plus-jakarta-sans text-white">TV Series</h1>
                </div>
            </section>

            <Suspense fallback={<Loading />}>
                <TVResults searchParams={searchParams} />
            </Suspense>
        </div>
    )
}
