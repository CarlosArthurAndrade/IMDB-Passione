"use client"
import MovieRequstsPage from "@/components/pages/(requests)/(movie)/requestMoviePage"
import MovieRequestsPageService from "@/services/(requests)/(movie)/requestMoviePageService"


export default function MovieRequests() {
    const { query, setQuery, searched, results, loading, error } = MovieRequestsPageService()
    return (
        <MovieRequstsPage
            searched={searched}
            query={query}
            results={results}
            loading={loading}
            onQueryChange={setQuery}
            error={error}
        />
    )
}