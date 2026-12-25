import { Suspense } from "react";
import Link from "next/link";
import clsx from "clsx";
import { getGenres, getMovies } from "@/lib/movie";
import { getTVShows } from "@/lib/tv";
import MovieGrid, { MovieGridSkeleton } from "@/components/movie-grid";
import ScrollRow from "@/components/scroll-row";

// Shared browse block: genre pills + infinite-scroll grid (used by /movie and /search)
export default async function MovieBrowser({ genre, basePath = "/movie", kind = "movie" }: { genre?: number; basePath?: string; kind?: "all" | "movie" | "tv" }) {
    const kinds = ["movie", "tv"];
    const genres = await getGenres(kind);
    const key = `${basePath}-${genre ?? "all"}-${kind}`;

    return (
        <>
            <section className="px-4 lg:px-10 xl:px-20 pt-5">
                <ScrollRow label="genres" inset="4" gapClassName="gap-2">
                    {basePath !== "/animation" && (
                        <Link href={basePath} className={clsx(
                            "px-4 py-2 text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap shrink-0 snap-start",
                            {
                                "bg-red-700": !genre,
                                "bg-neutral-800": genre,
                            }
                        )}>
                            All
                        </Link>
                    )}
                    
                    {basePath !== "/animation" ? genres.map((g) => (
                        <Link href={`${basePath}?genre=${g.id}`} key={g.id} className={clsx(
                            "px-4 py-2 text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap shrink-0 snap-start",
                            {
                                "bg-red-700": g.id === genre,
                                "bg-neutral-800": g.id !== genre,
                            }
                        )}>
                            {g.name}
                        </Link>
                    )) :
                        kinds.map((k) => (
                            <Link href={`${basePath}?genre=${genre}&kind=${k}`} key={k} className={clsx(
                                "px-4 py-2 text-white rounded-full text-sm font-semibold cursor-pointer text-nowrap shrink-0 snap-start",
                                {
                                    "bg-red-700": k === kind,
                                    "bg-neutral-800": k !== kind,
                                }
                            )}>
                                {k === "movie" ? "Movies" : "TV Series"}
                            </Link>
                        )) 
                    }
                </ScrollRow>
            </section>

            <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20 border-b border-neutral-400">
                {/* keyed by genre: switching genres remounts the boundary so the skeleton shows */}
                <Suspense key={key} fallback={<MovieGridSkeleton />}>
                    <MovieList genre={genre} kind={kind} />
                </Suspense>
            </section>
        </>
    );
}

async function MovieList({ genre, kind }: { genre?: number; kind: "all" | "movie" | "tv" }) {
    const movies = kind === "tv" ? await getTVShows(1, genre) : await getMovies(1, genre);
    return <MovieGrid 
            initialMovies={movies}
            genre={genre}
            endpoint={`/api/${kind === "tv" ? "tv-shows" : "movies"}`}
            basePath={kind === "tv" ? "/tv-shows" : "/movie"}
        />;
}
