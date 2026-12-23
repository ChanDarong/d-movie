import type { Metadata } from "next";
import { Suspense } from "react";
import MediaDetails from "@/components/media-details";
import MediaDetailsSkeleton from "@/components/media-details-skeleton";
import { detailMetadata } from "@/lib/seo";

type TVDetailsProps = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: TVDetailsProps): Promise<Metadata> {
    return detailMetadata("tv", (await params).slug);
}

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
