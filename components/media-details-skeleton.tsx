import { Skeleton } from "@/components/ui/skeleton";

// Matches the media-details layout: poster + text column, then the player block
export default function MediaDetailsSkeleton() {
    return (
        <div className="bg-black">
            <section className="px-4 lg:px-10 xl:px-20 pt-60 lg:pt-60 pb-10 relative">
                <div className="flex gap-5 relative z-3 w-full lg:w-[70%]">
                    <Skeleton className="hidden lg:block w-[250px] h-[375px] rounded-lg bg-neutral-800" />
                    <div className="flex flex-col gap-4 w-full">
                        <Skeleton className="h-9 w-2/3 max-w-md bg-neutral-800" />
                        <div className="flex gap-6">
                            <Skeleton className="h-5 w-16 bg-neutral-800" />
                            <Skeleton className="h-5 w-16 bg-neutral-800" />
                            <Skeleton className="h-5 w-16 bg-neutral-800" />
                        </div>
                        <Skeleton className="h-4 w-24 bg-neutral-800" />
                        <Skeleton className="h-4 w-40 bg-neutral-800" />
                        <div className="flex flex-col gap-2 w-full max-w-2xl">
                            <Skeleton className="h-4 w-full bg-neutral-800" />
                            <Skeleton className="h-4 w-5/6 bg-neutral-800" />
                            <Skeleton className="h-4 w-2/3 bg-neutral-800" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-4 lg:px-10 xl:px-20 pt-10 md:pt-20 lg:pt-30 pb-10">
                <Skeleton className="w-full h-[500px] xl:h-[700px] rounded-lg bg-neutral-800" />
            </section>
        </div>
    );
}
