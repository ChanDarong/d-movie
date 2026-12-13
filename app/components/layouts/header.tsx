"use client";

import Image from "next/image";
import clsx from "clsx";
import { useState } from "react";
import { Search } from "lucide-react";


export default function Header({ className }: { className?: string }) {
    const [menuOpened, setMenuOpened] = useState(false)
    const toggleMenu = () => setMenuOpened(!menuOpened)

    return (<>
        <header className={clsx("text-white absolute w-full grid grid-cols-[1fr_auto_1fr] px-6 lg:px-10 xl:px-20 py-4 md:py-7", className)}>
            <a href="/">
                <h1 className="text-2xl font-bold font-plus-jakarta-sans">
                    D
                    <span className="text-red-500">,</span>
                    MOVIE
                </h1>
            </a>
            <nav className="flex items-center">
                <div className="hidden md:block">
                    <ul className="flex gap-10 uppercase tracking-widest text-sm">
                        <li><a href="/">Home</a></li>
                        <li><a href="/genre">Genre</a></li>
                        <li><a href="/movies">Movies</a></li>
                        <li><a href="/tv-shows">TV Shows</a></li>
                    </ul>
                </div>

            </nav>
            <div className="flex justify-self-end gap-5">
                <button className="icon-button" aria-label="Search" aria-expanded="false">
                    <Search size={20} />
                </button>
                <div className="md:hidden flex align-center">
                    <button className="cursor-pointer list-none relative z-10" onClick={toggleMenu}>
                        <div className="flex flex-col items-end space-y-2">
                            <div className="w-6 h-[1px] bg-white"></div>
                            <div className="w-4 h-[1px] bg-white"></div>
                        </div>
                    </button>
                    <div 
                        className={clsx(
                            'absolute top-0 right-0 h-screen w-[70vw] bg-gray-900 shadow-md px-4 pt-16 z-9',
                            {
                                'hidden': !menuOpened
                            }
                        )}
                    >
                        <ul className="top-24 flex flex-col space-y-4 text-center">
                            <li><a href="/">Home</a></li>
                            <li><a href="/genre">Genre</a></li>
                            <li><a href="/movies">Movies</a></li>
                            <li><a href="/tv-shows">TV Shows</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    </>);
}