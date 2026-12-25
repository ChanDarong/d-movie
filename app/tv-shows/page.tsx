import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "../movie/loading";
import MovieBrowser from "@/components/movie-browser";
import PageBanner from "@/components/page-banner";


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
            <PageBanner 
                title="TV Series"
                subtitle="Explore and watch TV series online free on DHPlix — browse by genre, trending and new episodes."
                fromColor="from-indigo-900"
                bgColor="bg-indigo-900"
                backgroundImage="/dhplix_collage_16x9.jpg"
            />

            <Suspense fallback={<Loading />}>
                <TVResults searchParams={searchParams} />
            </Suspense>
        </div>
    )
}
