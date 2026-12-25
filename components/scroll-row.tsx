"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@iconify/react";

// Plex-style horizontal scroll row: snap, hidden scrollbar, hover arrows, edge fades.
// Row bleeds to viewport edges; fades anchor at the screen edges over the bleed area.
export default function ScrollRow({ children, label = "items", inset = "4", gapClassName = "gap-3 lg:gap-6" }: {
    children: ReactNode;
    label?: string;
    inset?: "3" | "4";
    gapClassName?: string;
}) {
    const rowRef = useRef<HTMLDivElement>(null);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    useEffect(() => {
        const el = rowRef.current;
        if (!el) return;
        const update = () => {
            setAtStart(el.scrollLeft <= 0);
            setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1);
        };
        update();
        el.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            el.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    const scroll = (dir: 1 | -1) =>
        rowRef.current?.scrollBy({ left: dir * rowRef.current.clientWidth * 0.9, behavior: "smooth" });

    const insetCls = inset === "3"
        ? "-mx-3 px-3 scroll-px-3"
        : "-mx-4 px-4 scroll-px-4";
    const fadeW = inset === "3" ? "w-4 lg:w-20 xl:w-20" : "w-4 lg:w-10 xl:w-20";
    const fadeEdgeL = inset === "3" ? "-left-3 lg:-left-10 xl:-left-20" : "-left-4 lg:-left-10 xl:-left-20";
    const fadeEdgeR = inset === "3" ? "-right-3 lg:-right-10 xl:-right-20" : "-right-4 lg:-right-10 xl:-right-20";
    const arrowLeft = inset === "3" ? "-left-1 lg:-left-8 xl:-left-18" : "-left-2 lg:-left-8 xl:-left-18";
    const arrowRight = inset === "3" ? "-right-1 lg:-right-8 xl:-right-18" : "-right-2 lg:-right-8 xl:-right-18";

    return (
        <div className="group/row relative">
            <div ref={rowRef} className={`flex flex-nowrap overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 ${gapClassName} ${insetCls} lg:-mx-10 lg:px-10 lg:scroll-px-10 xl:-mx-20 xl:px-20 xl:scroll-px-20`}>
                {children}
            </div>
            <div aria-hidden className={`pointer-events-none absolute inset-y-0 ${fadeEdgeL} bg-linear-to-r from-background/50 vai-transparent to-transparent ${fadeW} transition-opacity ${atStart ? "opacity-0" : ""}`} />
            <div aria-hidden className={`pointer-events-none absolute inset-y-0 ${fadeEdgeR} bg-linear-to-l from-background/50 vai-transparent to-transparent ${fadeW} transition-opacity ${atEnd ? "opacity-0" : ""}`} />
            <button
                aria-label={`Scroll ${label} left`}
                onClick={() => scroll(-1)}
                className={`${atStart ? "hidden" : "hidden lg:flex opacity-0 group-hover/row:opacity-100"} absolute ${arrowLeft} top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white transition-opacity`}
            >
                <Icon icon="bi:chevron-left" width="12" />
            </button>
            <button
                aria-label={`Scroll ${label} right`}
                onClick={() => scroll(1)}
                className={`${atEnd ? "hidden" : "hidden lg:flex opacity-0 group-hover/row:opacity-100"} absolute ${arrowRight} top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white transition-opacity`}
            >
                <Icon icon="bi:chevron-right" width="12" />
            </button>
        </div>
    );
}
