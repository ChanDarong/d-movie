import { searchMovies } from "@/lib/movie";
import { mediaHref } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import clsx from "clsx";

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

type SearchResultProps = {
    query: string;
    type: string;
};

export default async function SearchResult({ query, type }: SearchResultProps) {
    const movies = await searchMovies(query, type);

    const types = ["movie", "tv"]

    if (movies.length === 0) {
        return (
            <>
                <section className="px-4 lg:px-10 xl:px-20 pt-5">
                    <div className="flex gap-2 overflow-auto py-2 no-scrollbar">
                        <Link href={`/search?query=${query}&type=all`} className={clsx(
                            "px-4 py-2  text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap",
                            {
                                "bg-red-700": !type || type === "all",
                                "bg-neutral-800": type !== "all",
                            }
                        )}>
                            All
                        </Link>
                        {types.map((t) => (
                            <Link href={`/search?query=${query}&type=${t}`} key={t} className={clsx(
                                "px-4 py-2 text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap",
                                {
                                    "bg-red-700": t === type,
                                    "bg-neutral-800": t !== type,
                                }
                            )}>
                                {t === "movie" ? "Movies" : "TV Series"}
                            </Link>
                        ))}
                    </div>
                </section>
                <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20">
                    <h3 className="text-4xl font-bold mb-5">Not Found</h3>
                    <p className="text-neutral-600">No results for &ldquo;{query}&rdquo;</p>
                    <p className="text-neutral-600">
                        <span>You may correct your word or find latest movies </span> 
                        <Link href="/movie" className="text-red-500 underline">
                            here
                        </Link>
                    </p>
                </section>
            </>
        );
    }

    return (
        <>
            <section className="px-4 lg:px-10 xl:px-20 pt-5">
                <div className="flex gap-2 overflow-auto py-2 no-scrollbar">
                    <Link href={`/search?query=${query}&type=all`} className={clsx(
                        "px-4 py-2  text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap",
                        {
                            "bg-red-700": !type || type === "all",
                            "bg-neutral-800": type !== "all",
                        }
                    )}>
                        All
                    </Link>
                    {types.map((t) => (
                        <Link href={`/search?query=${query}&type=${t}`} key={t} className={clsx(
                            "px-4 py-2 text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap",
                            {
                                "bg-red-700": t === type,
                                "bg-neutral-800": t !== type,
                            }
                        )}>
                            {t === "movie" ? "Movies" : "TV Series"}
                        </Link>
                    ))}
                </div>
            </section>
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
                                    {movie.releaseDate.slice(0, 4)} • {movie.mediaType === "tv" ? "TV Series" : "Movie"}
                                </p>
                            </div>
                        </Link>
                    ))}

                </div>
            </section>
        </>
    )
}
