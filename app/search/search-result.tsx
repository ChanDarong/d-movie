import { getTrendingMovies } from "@/lib/movie";
import Image from "next/image";
import Link from "next/link";

export default async function SearchResult({ query }: { query: string }) {
    const movies = await getTrendingMovies();

    return (
        <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                {movies.map((movie) => (
                    <Link href={`/movie/${movie.title}`} key={movie.id} className="group flex gap-3 items-center p-2 rounded-md hover:bg-red-500 cursor-pointer">
                        <div>
                            <Image
                                src={movie.posterUrl}
                                alt={movie.title}
                                width={70}
                                height={120}
                                className="rounded-md min-w-[70px] object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-md md:text-lg font-semibold group-hover:text-white">{movie.title}</h2>
                            <p className="text-sm text-gray-400 group-hover:text-gray-200">
                                {movie.releaseDate} • Movie
                            </p>
                        </div>
                    </Link>
                ))}

            </div>
        </section>
    )
}