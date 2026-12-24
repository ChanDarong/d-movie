import type { Metadata } from "next";
import { Suspense } from "react";
import Loading from "../movie/loading";
import MovieBrowser from "@/components/movie-browser";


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
            <section className="px-4 lg:px-10 xl:px-20 pt-20 pb-7 bg-black">
                <div className="flex flex-col justify-end h-full">
                    <h1 className="text-[clamp(4rem,12vw,9rem)] font-semibold font-plus-jakarta-sans text-white">Animation</h1>
                </div>
            </section>

            <Suspense fallback={<Loading />}>
                <AnimationSearchResult searchParams={searchParams} />
            </Suspense>
        </div>
    )
}
