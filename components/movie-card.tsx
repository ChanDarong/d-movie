"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import type { Movie } from "@/lib/movie";
import Link from "next/link";
import { mediaHref } from "@/lib/utils";

type MovieCardProps = {
    movie: Movie;
    basePath?: string;
    className?: string;
};

export default function MovieCard({movie, basePath = "/movie", className = ""}: MovieCardProps) {
    return (<>
        <Link href={mediaHref(basePath, movie)} className={`flex flex-col gap-4 ${className}`}>
            <div className="relative group overflow-hidden">
                <Image
                    src={movie.posterUrl}
                    alt={movie.title}
                    width={200}
                    height={300}
                    className="w-full h-auto"
                />
                <div className="h-[25%] top-0 bottom-auto absolute inset-0 bg-linear-to-t from-transparent to-black/25 pointer-events-none"></div>
                {/* <span className="absolute bg-white text-[0.5rem] px-2 py-1 top-4 left-4 font-semibold tracking-widest">HD</span> */}
                <span className="absolute bg-red-700 text-white text-[0.5rem] p-4 right-4 top-4 md:-top-1 font-semibold tracking-widest opacity-0 group-hover:opacity-100 group-hover:top-4 transition-all duration-300 ease-in-out">
                    <Icon icon="bx:play" height="2em" />
                </span>
            </div>
            <div className="flex flex-col gap-0.5">
                <h4 className="text-sm font-plus-jakarta-sans font-semibold">{movie.title}</h4>
                <p className="text-xs text-gray-500">
                    {movie.releaseDate.slice(0, 4)}
                    {movie.mediaType === "movie" && movie.runtime && movie.runtime >= 60 ? (
                        <>
                            <span className="mx-1">·</span>
                            {movie.runtime >= 60 ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : `${movie.runtime}m`}
                        </>
                    ) : null}
                    <span className="mx-1">·</span>
                    {movie.mediaType === "tv" ? "TV Series" : "Movie"}
                </p>
            </div>
        </Link>
    </>)    
}