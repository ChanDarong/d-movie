import type { Metadata } from "next";
import { getTrendingMovies } from "@/lib/movie";
import MovieCard from "@/components/movie-card";


export const metadata: Metadata = {
    title: "Movies",
    description: "Explore the latest movies",
};

export default async function MoviesPage() {
    const trendingMovies = await getTrendingMovies();
    return (
        <div className="relative flex flex-col">
            {/* h-[20vh] sm:h-[25vh] md:h-[30vh] */}
            <section className="px-4 lg:px-10 xl:px-20 pt-20 pb-7 bg-black">
                <div className="flex flex-col justify-end h-full">
                    <h1 className="text-[clamp(4rem,12vw,10rem)] font-plus-jakarta-sans text-white">Movies</h1>
                </div>
            </section>
            <section className="px-4 lg:px-10 xl:px-20 py-10 md:py-15 lg:py-20 border-b border-neutral-400">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {trendingMovies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </section>
        </div>
    )
}