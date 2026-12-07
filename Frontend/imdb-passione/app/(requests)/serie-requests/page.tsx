"use client"
import SerieRequestsPage from "@/components/pages/(requests)/(serie)/requestSeriePage";
import SerieRequestsPageService from "@/services/(requests)/(serie)/requestSeriePageService";

export default function Page() {
  const { query, setQuery, results, loading, error, searched } =
    SerieRequestsPageService();

  return (
    <SerieRequestsPage
      query={query}
      onQueryChange={setQuery}
      results={results}
      loading={loading}
      error={error}
      searched={searched}
    />
  );
}