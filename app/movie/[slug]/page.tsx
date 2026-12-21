import { Suspense } from "react";
import MovieDetails from "./movie-details";
import Loading from "./loading";

type MovieDetailsProps = {
    params: Promise<{ slug: string }>;
};

export default function MovieDetailsPage({ params }: MovieDetailsProps) {
    return (
        <div className="relative flex flex-col">
            <Suspense
                fallback={<Loading />}
            >
                <MovieDetails params={params} />
            </Suspense>
        </div>
    );
}