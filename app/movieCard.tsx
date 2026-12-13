"use client";

import Image from "next/image";
import { Icon } from "@iconify/react";
import type { Movie } from "@/lib/movie";

type MovieCardProps = {
    movie: Movie;
};

export default function MovieCard({movie}: MovieCardProps) {
    return (<>
        <div className="flex flex-col gap-4">
            <div className="relative group overflow-hidden">
                <Image
                    src={movie.posterUrl}
                    alt={movie.title}
                    width={200}
                    height={300}
                    className="w-full h-auto"
                />
                <div className="h-[25%] bottom-0 top-auto absolute inset-0 bg-linear-to-b from-transparent to-black/25 pointer-events-none"></div>
                <span className="absolute bg-white text-[0.5rem] px-2 py-1 bottom-4 left-4 font-semibold tracking-widest">HD</span>
                <span className="absolute bg-red-600 text-white text-[0.5rem] p-4 right-4 bottom-4 md:-bottom-1 font-semibold tracking-widest opacity-100 md:opacity-0 group-hover:opacity-100 group-hover:bottom-4 transition-all duration-300 ease-in-out">
                    <Icon icon="bx:play" height="2em" />
                </span>
            </div>
            <div className="flex flex-col gap-0.5">
                <h4 className="text-sm font-plus-jakarta-sans font-semibold">{movie.title}</h4>
                <p className="text-xs text-gray-500">
                    {movie.releaseDate.slice(0, 4)}
                    <span className="mx-1">·</span>
                    {movie.rating.toFixed(1)}
                </p>
            </div>
        </div>
    </>)    
}