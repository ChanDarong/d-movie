import type { Metadata } from "next";
import SearchForm from "@/app/search/seach-form";
import { Suspense } from "react";
import SearchResult from "./search-result";
import SearchContent from "./search-content";


export const metadata: Metadata = {
    title: "Search",
    description: "Search for your favorite movies and TV series",
    robots: { index: false, follow: true },
};

type SearchProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

// simple fallback
function SearchFallback() {
    return <div className="px-4 lg:px-10 xl:px-20 py-5 h-96 animate-pulse bg-neutral-900" />;
}

export default async function SearchPage({ searchParams }: SearchProps) {

    return (
        <div className="relative flex flex-col">
            {/* h-[20vh] sm:h-[25vh] md:h-[30vh] */}
            <section className="px-4 lg:px-10 xl:px-20 pt-25 pb-7 bg-black">
                <div className="flex flex-col justify-end h-full">
                    <Suspense fallback={null}>
                        <SearchForm />
                    </Suspense>
                    
                </div>
            </section>

            <Suspense fallback={<SearchFallback />}>
                <SearchContent searchParams={searchParams} />
            </Suspense>
        </div>
    )
}