import type { Metadata } from "next";
import { Suspense } from "react";
import MediaDetails from "@/components/media-details";
import MediaDetailsSkeleton from "@/components/media-details-skeleton";
import { detailMetadata } from "@/lib/seo";

type MovieDetailsProps = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: MovieDetailsProps): Promise<Metadata> {
    return detailMetadata("movie", (await params).slug);
}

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