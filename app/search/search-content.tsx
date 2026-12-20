import SearchResult from "./search-result";
import BrowseSection from "./browse-section";

type SearchProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function SearchContent({ searchParams }: SearchProps) {
    const params = await searchParams;
    const query = typeof params.query === "string" ? params.query : "";

    return query ? <SearchResult query={query} /> : <BrowseSection />;
}