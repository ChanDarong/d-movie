import { Suspense } from "react";
import SearchResult, { SearchResultSkeleton } from "./search-result";
import MovieBrowser from "@/components/movie-browser";

type SearchProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function SearchContent({ searchParams }: SearchProps) {
    const params = await searchParams;
    const query = typeof params.query === "string" ? params.query : "";
    const type = typeof params.type === "string" ? params.type : "all";
    const genre = typeof params.genre === "string" ? Number(params.genre) || undefined : undefined;

    if (!query) {
        return <MovieBrowser genre={genre} basePath="/search" />;
    }

    return (
        // keyed by query: each new query remounts the boundary, so the skeleton
        // shows instead of React keeping the old results during the transition
        <Suspense key={query} fallback={<SearchResultSkeleton />}>
            <SearchResult query={query} type={type} />
        </Suspense>
    );
}
