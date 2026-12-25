import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "../movie/loading";
import MovieBrowser from "@/components/movie-browser";
import PageBanner from "@/components/page-banner";


export const metadata: Metadata = {
    title: "Animation",
    description: "Explore and watch animation movie and tv online free on DHPlix ",
    alternates: { canonical: "/animation" },
};

type AnimationPageProps = { searchParams: Promise<{ genre?: string, kind?: "movie" | "tv" }> };

// Runtime data (searchParams + TMDB) lives here so the hero shell above can prerender
async function AnimationSearchResult({ searchParams }: AnimationPageProps) {
    const params = await searchParams;
    const genre = 16; // Animation genre ID
    const kind = params.kind ?? "movie"; // default to movie if not specified
    return <MovieBrowser kind={kind} basePath="/animation" genre={genre} />;
}

export default function AnimationPage({ searchParams }: AnimationPageProps) {
    return (
        <div className="relative flex flex-col">
            {/* h-[20vh] sm:h-[25vh] md:h-[30vh] */}
            <PageBanner 
                title="Animation"
                subtitle="Explore and watch animation movies and TV shows online free on DHPlix — browse by genre, trending and new releases."
                fromColor="from-yellow-900"
                bgColor="bg-yellow-900"
                backgroundImage="/dhplix_collage_16x9.jpg"
            />

            <Suspense fallback={<Loading />}>
                <AnimationSearchResult searchParams={searchParams} />
            </Suspense>
        </div>
    )
}
