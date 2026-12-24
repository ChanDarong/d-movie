import Image from "next/image";
import { Search, MoveRight } from "lucide-react";
import { Icon } from "@iconify/react";
// import { useState } from "react";
import clsx from "clsx";
import Header from "../components/layouts/header";
import Link from "next/link";

import {
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import HeroCarousel from "../components/hero-carousel";
import { mediaHref } from "@/lib/utils";
import { getNowPlayingMovies } from "@/lib/movie";

export default async function HeroSection() {
    const nowPlayingMovies = await getNowPlayingMovies();

    return (<>
        <h1 className="sr-only">Watch Movies &amp; TV Series Online Free on DHPlix</h1>
        <div className="h-[45vh] md:h-screen text-white relative border-b-2">
            <div className="relative h-full">
                <HeroCarousel 
                    className="h-full"
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                >
                    <CarouselContent className="h-full ml-0">
                        {nowPlayingMovies.map((movie) => (
                            <CarouselItem className="relative h-full pl-0" key={movie.id}>
                                <Image 
                                    src={movie.backdropUrl} 
                                    alt={movie.title}
                                    width={1920}
                                    height={1080}
                                    priority
                                    unoptimized
                                    className="h-full w-full object-cover bg-center contrast-70"
                                />
                                {/* <div className="absolute inset-0 bg-[#E50914]/25 mix-blend-multiply pointer-events-none z-2 "></div> */}
                                <div className="h-[50%] bottom-0 top-auto absolute inset-0 bg-linear-to-b from-transparent to-black/70 pointer-events-none z-2 "></div>
                                <div className="absolute w-full left-0 bottom-0 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-end z-2 px-6 lg:px-10 xl:px-20 py-10 ">
                                    <div className="relative flex flex-col gap-4 pr-4">
                                        {/* <div className="relative left-0 bottom-15 tracking-widest rotate-90 flex items-center gap-2 text-xs">
                                            <span>Scrol To bottom</span>
                                            <MoveRight size={16} />
                                        </div> */}
                                        <h2 className="text-[clamp(2rem,4vw,4rem)] leading-none font-bold font-plus-jakarta-sans">{movie.title}</h2>
                                        <span className="text-xs uppercase tracking-widest">{movie.genres.slice(0, 2).join(" · ")} · {movie.releaseDate.slice(0, 4)}</span>
                                    </div>
                                    <Link href={mediaHref("/movie", movie)} className="flex gap-4 justify-between items-center justify-self-end">
                                        <div className="p-4 bg-white rounded-full">
                                            <Icon icon="bx:play" height="1em" className="text-black" />
                                        </div>
                                        <span className="hidden md:inline-block uppercase text-sm tracking-widest">Watch</span>
                                    </Link>
                                    <div className="hidden relative md:flex flex-col gap-2 justify-self-end items-end">
                                        <h2 className="text-4xl font-bold font-plus-jakarta-sans">{movie.rating.toFixed(2)}</h2>
                                        <span className="tracking-widest uppercase text-xs">Audience score</span>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    {/* <CarouselPrevious className="absolute top-1/2 left-4 -translate-y-1/2 z-10">
                        <Search size={20} />
                    </CarouselPrevious>
                    <CarouselNext className="absolute top-1/2 right-4 -translate-y-1/2 z-10">
                        <Search size={20} />
                    </CarouselNext> */}
                </HeroCarousel>
                {/* <Image 
                    src="/homepagebanner.jpg" 
                    alt="Home Banner" 
                    width={1920}
                    height={1080}
                    priority
                    className="h-full object-cover bg-center absolute bottom-0 contrast-70 grayscale-70"
                /> */}
                
                <div className="h-[20%] absolute inset-0 bg-linear-to-b from-black/50 to-transparent pointer-events-none z-2 "></div>
            </div>
        </div>
    </>)
}