import type { Metadata } from "next";
import { getTrendingMovies } from "@/lib/movie";
import MovieCard from "@/components/movie-card";
import { getGeneres } from "@/lib/genre";
import { getTrendingTVShows } from "@/lib/movie";


export const metadata: Metadata = {
    title: "TV Shows",
    description: "Explore you favorite TV shows",
};

export default async function TVShowsPage() {
    const genres = getGeneres();
    const trendingTVShows = await getTrendingTVShows();
    return (
        <div className="relative flex flex-col">
            {/* h-[20vh] sm:h-[25vh] md:h-[30vh] */}
            <section className="px-4 lg:px-10 xl:px-20 pt-20 pb-7 bg-black">
                <div className="flex flex-col justify-end h-full">
                    <h1 className="text-[clamp(4rem,12vw,9rem)] font-semibold font-plus-jakarta-sans text-white">TV Shows</h1>
                </div>
            </section>

            <section className="px-4 lg:px-10 xl:px-20 pt-5">
                <div className="flex gap-2 overflow-x-auto py-2 no-scrollbar">
                    {genres.map((genre) => (
                        <div key={genre} className="px-4 py-2 bg-neutral-800 text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap">
                            {genre}
                        </div>
                    ))}
                </div>
            </section>

            <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20 border-b border-neutral-400">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {trendingTVShows.map((tvShow) => (
                        <MovieCard key={tvShow.id} movie={tvShow} />
                    ))}
                </div>
            </section>
        </div>
    )
}