import { Suspense } from "react";
import MediaDetails from "@/components/media-details";
import MediaDetailsSkeleton from "@/components/media-details-skeleton";

type TVDetailsProps = {
    params: Promise<{ slug: string }>;
};

export default function TVDetailsPage({ params }: TVDetailsProps) {
    return (
        <div className="relative flex flex-col">
            <Suspense
                fallback={<MediaDetailsSkeleton />}
            >
                <MediaDetails params={params} mediaType="tv" />
            </Suspense>
        </div>
    );
}
