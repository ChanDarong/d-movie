import { searchMovies } from "@/lib/movie";
import { mediaHref } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export function SearchResultSkeleton() {
    return (
        <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex gap-3 items-center p-2">
                        <Skeleton className="w-[70px] h-[120px] rounded-md bg-neutral-800 shrink-0" />
                        <div className="flex flex-col gap-2">
                            <Skeleton className="h-5 w-48 bg-neutral-800" />
                            <Skeleton className="h-4 w-24 bg-neutral-800" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default async function SearchResult({ query }: { query: string }) {
    const movies = await searchMovies(query);

    if (movies.length === 0) {
        return (
            <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20">
                <p className="text-neutral-400">No results for &ldquo;{query}&rdquo;</p>
            </section>
        );
    }

    return (
        <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
                {movies.map((movie) => (
                    <Link href={mediaHref(movie.mediaType === "tv" ? "/tv-shows" : "/movie", movie)} key={movie.id} className="group flex gap-3 items-center p-2 rounded-md hover:bg-red-500 cursor-pointer">
                        {movie.posterUrl ? (
                            <Image
                                src={movie.posterUrl}
                                alt={movie.title}
                                width={70}
                                height={120}
                                className="rounded-md min-w-[70px] object-cover"
                            />
                        ) : (
                            <div className="w-[70px] h-[120px] min-w-[70px] rounded-md bg-neutral-800 flex items-center justify-center text-2xl font-bold text-neutral-600">
                                {movie.title.charAt(0)}
                            </div>
                        )}
                        <div>
                            <h2 className="text-md md:text-lg font-semibold group-hover:text-white">{movie.title}</h2>
                            <p className="text-sm text-gray-400 group-hover:text-gray-200">
                                {movie.releaseDate} • {movie.mediaType === "tv" ? "TV Series" : "Movie"}
                            </p>
                        </div>
                    </Link>
                ))}

            </div>
        </section>
    )
}
