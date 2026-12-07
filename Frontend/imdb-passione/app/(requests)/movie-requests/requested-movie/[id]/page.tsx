"use client"
import RequestedMoviePage from "@/components/pages/(requests)/(movie)/requestedMoviePage";
import RequestedMoviePageService from "@/services/(requests)/(movie)/requestedMoviePageService";


export default function RequestedMovie() {
  const { movie, loading, error, AddMovie, adding } = RequestedMoviePageService();
  return (
    <RequestedMoviePage
      movie={movie}
      loading={loading}
      error={error}
      adding={adding}
      onAddMovie={AddMovie}
    />
  );
}