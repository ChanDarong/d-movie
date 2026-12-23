import { Suspense } from "react";
import MediaDetails from "@/components/media-details";
import MediaDetailsSkeleton from "@/components/media-details-skeleton";

type MovieDetailsProps = {
    params: Promise<{ slug: string }>;
};

export default function MovieDetailsPage({ params }: MovieDetailsProps) {
    return (
        <div className="relative flex flex-col">
            <Suspense
                fallback={<MediaDetailsSkeleton />}
            >
                <MediaDetails params={params} mediaType="movie" />
            </Suspense>
        </div>
    );
}