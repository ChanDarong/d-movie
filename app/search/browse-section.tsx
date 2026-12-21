import { getTrendingMovies } from "@/lib/movie";
import MovieCard from "@/components/movie-card";
import { getGeneres } from "@/lib/genre";

export default async function BrowseSection() {
    const genres = getGeneres();
    const trendingMovies = await getTrendingMovies();

    return (<>
        <section className="px-4 lg:px-10 xl:px-20 pt-5">
            <div className="flex gap-2 overflow-auto py-2 no-scrollbar">
                {genres.map((genre) => (
                    <div key={genre} className="px-4 py-2 bg-neutral-800 text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap">
                        {genre}
                    </div>
                ))}
            </div>
        </section>

        <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20 border-b border-neutral-400">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {trendingMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </section>
    </>);
}