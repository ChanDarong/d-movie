"use client";

import { useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import MovieCard from "@/components/movie-card";
import type { Movie } from "@/lib/movie";
import { Icon } from "@iconify/react";

const PAGE_SIZE = 20;

export function MovieGridSkeleton() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-2">
                    <Skeleton className="aspect-[2/3] w-full bg-neutral-800" />
                    <Skeleton className="h-3 w-3/4 bg-neutral-800" />
                    <Skeleton className="h-2 w-1/3 bg-neutral-800" />
                </div>
            ))}
        </div>
    );
}

export default function MovieGrid({ initialMovies, genre, endpoint = "/api/movies", basePath = "/movie" }: { initialMovies: Movie[]; genre?: number; endpoint?: string; basePath?: string }) {
    const [movies, setMovies] = useState(initialMovies);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(initialMovies.length >= PAGE_SIZE);
    const [loading, setLoading] = useState(false);
    const inFlight = useRef(false);
    const sentinelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel || !hasMore) return;

        const observer = new IntersectionObserver(async ([entry]) => {
            if (!entry.isIntersecting || inFlight.current) return;
            inFlight.current = true;
            setLoading(true);
            try {
                const res = await fetch(`${endpoint}?page=${page + 1}${genre ? `&genre=${genre}` : ""}`);
                const next = (await res.json()) as Movie[];
                setMovies((prev) => {
                    // TMDB date-sorted pages drift between requests — skip ids already shown
                    const seen = new Set(prev.map((p) => p.id));
                    return [...prev, ...next.filter((m) => !seen.has(m.id))];
                });
                setPage(page + 1);
                if (next.length < PAGE_SIZE) setHasMore(false);
            } finally {
                inFlight.current = false;
                setLoading(false);
            }
        }, { rootMargin: "600px" });

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [page, hasMore, genre, endpoint]);

    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} basePath={basePath} />
                ))}
            </div>
            <div ref={sentinelRef} className="h-10 flex justify-center items-center">
                {loading &&
                    <span className="text-sm text-neutral-400">
                        <Icon icon="line-md:loading-twotone-loop" height="48px" />
                    </span>
                }
            </div>
        </>
    );
}
