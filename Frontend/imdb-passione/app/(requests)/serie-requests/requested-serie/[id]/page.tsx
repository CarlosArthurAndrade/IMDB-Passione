"use client"
import RequestedSeriePage from "@/components/pages/(requests)/(serie)/requestedSeriePage";
import RequestedSeriePageService from "@/services/(requests)/(serie)/requestedSeriePageService";

export default function Page() {
  const { serie, loading, error, AddSerie, adding } = RequestedSeriePageService();

  return (
    <RequestedSeriePage
      serie={serie}
      loading={loading}
      error={error}
      adding={adding}
      onAddSerie={AddSerie}
    />
  );
}