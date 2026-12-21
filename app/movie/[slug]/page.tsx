import { Suspense } from "react";
import MovieDetails from "./movie-details";

type MovieDetailsProps = {
    params: Promise<{ slug: string }>;
};

export default function MovieDetailsPage({ params }: MovieDetailsProps) {
    return (
        <div className="relative flex flex-col">
            <Suspense fallback={<section className="px-4 lg:px-10 xl:px-20 pt-20 pb-7 h-96 bg-black animate-pulse" />}>
                <MovieDetails params={params} />
            </Suspense>
        </div>
    );
}