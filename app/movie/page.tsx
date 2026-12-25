import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "./loading";
import MovieBrowser from "@/components/movie-browser";
import Image from "next/image";
import PageBanner from "@/components/page-banner";


export const metadata: Metadata = {
    title: "Movies",
    description: "Explore and watch movies online free on DHPlix — browse by genre, trending and new releases.",
    alternates: { canonical: "/movie" },
};

type MoviesPageProps = { searchParams: Promise<{ genre?: string }> };

// Runtime data (searchParams + TMDB) lives here so the hero shell above can prerender
async function MovieResults({ searchParams }: MoviesPageProps) {
    const params = await searchParams;
    const genre = Number(params.genre) || undefined;
    return <MovieBrowser genre={genre} />;
}

export default function MoviesPage({ searchParams }: MoviesPageProps) {
    return (
        <div className="relative flex flex-col">
            {/* h-[20vh] sm:h-[25vh] md:h-[30vh] */}
            <PageBanner
                title="Movies"
                subtitle="Explore and watch movies online free on DHPlix — browse by genre, trending and new releases." backgroundImage="/dhplix_collage_16x9.jpg"
            />

            <Suspense fallback={<Loading />}>
                <MovieResults searchParams={searchParams} />
            </Suspense>
        </div>
    )
}
