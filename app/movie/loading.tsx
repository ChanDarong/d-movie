import { Skeleton } from "@/components/ui/skeleton";
import { MovieGridSkeleton } from "@/components/movie-grid";

const PILL_WIDTHS = ["w-16", "w-24", "w-20", "w-28", "w-16", "w-24", "w-20", "w-28", "w-16", "w-24"];

export default function Loading() {
    return (
        <>
            <section className="px-4 lg:px-10 xl:px-20 pt-5">
                <div className="flex gap-2 overflow-hidden py-2">
                    {PILL_WIDTHS.map((width, i) => (
                        <Skeleton key={i} className={`h-9 ${width} shrink-0 rounded-full bg-neutral-800`} />
                    ))}
                </div>
            </section>

            <section className="px-4 lg:px-10 xl:px-20 pt-7 pb-10 md:pt-10 md:pb-15 lg:pt-15 lg:pb-20 border-b border-neutral-400">
                <MovieGridSkeleton />
            </section>
        </>
    );
}
