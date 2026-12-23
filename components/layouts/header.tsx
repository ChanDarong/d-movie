"use client";

import clsx from "clsx";
import { useState } from "react";
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search } from "lucide-react";
import type { Genre } from "@/lib/movie";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"


export default function Header({ className, genres }: { className?: string; genres: Genre[] }) {
    const [menuOpened, setMenuOpened] = useState(false)
    const toggleMenu = () => setMenuOpened(!menuOpened)

    const [open, setOpen] = useState(false)

    const pathname = usePathname()

    return (<>
        <header className={clsx("text-white absolute w-full grid grid-cols-[1fr_auto_1fr] px-6 lg:px-10 xl:px-20 py-4 md:py-7", className)}>
            <Link href="/" className="flex items-center">
                <h1 className="text-2xl font-bold font-plus-jakarta-sans">
                    D
                    <span className="text-red-500">,</span>
                    PLEX
                </h1>
            </Link>
            <nav className="flex items-center">
                {/* <div className="hidden md:block">
                    <ul className="flex gap-10 uppercase tracking-widest text-sm">
                        <li className="group py-3">
                            <Link href="/" className={clsx(
                                    "nav-link",
                                    { "active": pathname === "/" }
                                )}
                            >
                                Home
                            </Link>
                        </li>
                        <li className="relative group py-3">
                            <Link href="/genre" className="nav-link">Genre</Link>
                            <div className="absolute top-10 left-0 bg-red-600 shadow-md px-4 py-6 z-10 hidden group-hover:block">
                                <h2>Choose Genre</h2>
                                <div className="grid grid-cols-4">
                                    <div><Link href="/genre/action">Action</Link></div>
                                    <div><Link href="/genre/comedy">Comedy</Link></div>
                                    <div><Link href="/genre/drama">Drama</Link></div>
                                    <div><Link href="/genre/horror">Horror</Link></div>
                                </div>
                            </div>
                        </li>
                        <li className="group py-3">
                            <Link href="/movies" className="nav-link">Movies</Link>
                        </li>
                        <li className="group py-3">
                            <Link href="/tv-shows" className="nav-link">TV Shows</Link>
                        </li>
                    </ul>
                </div> */}

                <NavigationMenu className="hidden md:flex">
                    <NavigationMenuList className="gap-10 uppercase tracking-widest text-sm">
                        <NavigationMenuItem>
                            <NavigationMenuLink 
                                render={
                                    <Link href="/">Home</Link>
                                }
                                className={clsx(
                                    "nav-link",
                                    { "active": pathname === "/" }
                                )}
                            >
                                Home
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuTrigger className="nav-link uppercase tracking-widest textrsm">
                                Genre
                            </NavigationMenuTrigger>
                            <NavigationMenuContent className="bg-red-600 text-white rounded-lg">
                                <ul>
                                    <li className="grid grid-cols-4 gap-2 p-4">
                                        {genres.map((genere) => (
                                            <NavigationMenuLink 
                                                key={genere.id} 
                                                render={
                                                    <Link href={`/movie?genre=${genere.id}`}>{genere.name}</Link>
                                                } 
                                                closeOnClick
                                                className="p-2 hover:bg-white hover:text-red-600"
                                            />
                                        ))}
                                    </li>
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink 
                                render={
                                    <Link href="/movie">Movies</Link>
                                }
                                className={clsx(
                                    "nav-link",
                                    { "active": pathname === "/movie" }
                                )}
                            >
                                Movies
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink
                                render={
                                    <Link href="/tv-shows">TV Shows</Link>
                                }
                                className={clsx(
                                    "nav-link",
                                    { "active": pathname === "/tv-shows" }
                                )}
                            >
                                TV Shows
                            </NavigationMenuLink>
                        </NavigationMenuItem>

                    </NavigationMenuList>
                </NavigationMenu>

            </nav>
            <div className="flex justify-self-end gap-5 items-center">
                <Link href="/search" className="icon-button" aria-label="Search" aria-expanded="false">
                    <Search size={20} />
                </Link>
                <div className="md:hidden flex align-center">
                    <Drawer swipeDirection="right" open={open} onOpenChange={setOpen}>
                        <DrawerTrigger>
                            {/* <div className="cursor-pointer list-none relative z-10" onClick={toggleMenu}> */}
                            <div className="cursor-pointer list-none relative z-10">
                                <div className="flex flex-col items-end space-y-2">
                                    <div className="w-6 h-[1px] bg-white"></div>
                                    <div className="w-4 h-[1px] bg-white"></div>
                                </div>
                            </div>
                        </DrawerTrigger>
                        <DrawerContent className="h-screen w-screen bg-red-600 text-white">
                            <DrawerHeader className="flex justify-end">
                                <DrawerClose className="text-end uppercase text-xs tracking-widest">Cancel</DrawerClose>
                            </DrawerHeader>
                            <div className="h-full flex flex-col justify-center p-10 overflow-y-auto">
                               <nav className="top-24 flex flex-col space-y-4 text-center">
                                    <div className="text-start text-5xl tracking-wide font-plus-jakarta-sans border-b border-white/50 mb-0 relative">
                                        <Link 
                                            href="/" 
                                            onClick={() => setOpen(false)}
                                            className="block py-7 w-full"
                                        >
                                            Home
                                        </Link>
                                    </div>
                                    <Collapsible className="text-start border-b border-white/50 mb-0 py-7">
                                        <CollapsibleTrigger>
                                            <div className="block w-full text-5xl tracking-wide font-plus-jakarta-sans">Genre</div>
                                        </CollapsibleTrigger>
                                        <CollapsibleContent>
                                           <ul className="text-sm">
                                                <li className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-4">
                                                    {genres.map((genere) => (
                                                        <Link href={`/movie?genre=${genere.id}`}
                                                            key={genere.id}
                                                            className="p-2 hover:bg-white hover:text-red-600"
                                                            onClick={() => setOpen(false)}
                                                        >
                                                            {genere.name}
                                                        </Link>
                                                    ))}
                                                </li>
                                            </ul> 
                                        </CollapsibleContent>
                                    </Collapsible>
                                    {/* <div className="text-start text-5xl tracking-wide font-plus-jakarta-sans border-b border-white/50 mb-0">
                                        <Link href="/genre" className="block py-7 w-full">Genre</Link>
                                    </div> */}
                                    <div className="text-start text-5xl tracking-wide font-plus-jakarta-sans border-b border-white/50 mb-0">
                                        <Link
                                            href="/movie"
                                            onClick={() => setOpen(false)}
                                            className="block py-7 w-full"
                                        >
                                            Movies
                                        </Link>
                                    </div>
                                    <div className="text-start text-5xl tracking-wide font-plus-jakarta-sans border-b border-white/50 mb-0">
                                        <Link
                                            href="/tv-shows"
                                            onClick={() => setOpen(false)}
                                            className="block py-7 w-full"
                                        >
                                            TV Shows
                                        </Link>
                                    </div>
                                </nav> 
                            </div>
                        </DrawerContent>
                    </Drawer>
                    {/* <button className="cursor-pointer list-none relative z-10" onClick={toggleMenu}>
                        <div className="flex flex-col items-end space-y-2">
                            <div className="w-6 h-[1px] bg-white"></div>
                            <div className="w-4 h-[1px] bg-white"></div>
                        </div>
                    </button>
                    <div 
                        className={clsx(
                            'absolute top-0 right-0 h-screen w-[70vw] bg-red-600 shadow-md px-4 pt-16 z-9',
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
                    </div> */}
                </div>
            </div>
        </header>
    </>);
}

const contentClassName =
  'h-full w-[calc(100vw-40px)] p-2 min-[500px]:w-max min-[500px]:max-w-[400px] ' +
  'transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] ' +
  'data-starting-style:opacity-0 data-ending-style:opacity-0 ' +
  'data-starting-style:data-[activation-direction=left]:translate-x-[-50%] ' +
  'data-starting-style:data-[activation-direction=right]:translate-x-[50%] ' +
  'data-ending-style:data-[activation-direction=left]:translate-x-[50%] ' +
  'data-ending-style:data-[activation-direction=right]:translate-x-[-50%]';