import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <section className="px-4 lg:px-10 xl:px-20 pt-20 lg:pt-30 pb-40 bg-black">
            <div className="flex gap-5 pt-10">
                <Skeleton className="hidden lg:block w-[333px] h-[500px] rounded-lg bg-neutral-800" />
                <div className="flex flex-col gap-4 flex-1">
                    <Skeleton className="h-9 w-2/3 bg-neutral-800" />
                    <Skeleton className="h-5 w-1/3 bg-neutral-800" />
                    <Skeleton className="h-4 w-1/4 bg-neutral-800" />
                    <Skeleton className="h-4 w-1/2 bg-neutral-800" />
                    <Skeleton className="h-16 w-[70%] bg-neutral-800" />
                </div>
            </div>
            <div className="pt-10">
                <Skeleton className="w-full h-[300px] sm:h-[400px] md:h-[500px] xl:h-[700px] rounded-lg bg-neutral-800" />

            </div>
        </section>
    )
}