"use client"
import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { postData } from "@/services/utils/httpRequests/httpRequests";

export interface TagItem {
    name: string
}

export interface TMDBSearchMovieItem {
  genres: TagItem[];
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  title: string;
}

export default function RequestedMoviePageService() {
  const { id } = useParams<{ id: string }>();

  const [movie, setMovie] = useState<TMDBSearchMovieItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const addingRef = useRef(false);

  const router = useRouter();

  useEffect(() => {
    if (!id) return;

    const token = window.localStorage.getItem("userId");
    let cancelled = false;

    async function fetchMovie() {
      try {
        setLoading(true);
        setError(null);

        const res = await postData<TMDBSearchMovieItem>(
          "https://imdb-passione-backend.vercel.app/requests/search-movie-id",
          { movieId: id },
          token!
        );

        // ignora resposta se o componente desmontou ou o id mudou
        if (cancelled) return;

        if (res?.statusCode !== 200 || !res.data) {
          throw new Error("Erro ao buscar filme");
        }

        setMovie(res.data);
      } catch {
        if (cancelled) return;
        setError("Não foi possível carregar o filme. Tente novamente.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchMovie();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function AddMovie() {
    if (!movie || addingRef.current) return;

    addingRef.current = true;
    setAdding(true);

    try {
      const token = window.localStorage.getItem("userId");

      await postData(
        "https://imdb-passione-backend.vercel.app/movies/new-movie",
        {
          title: movie.title,
          overview: movie.overview,
          posterHorizontal: movie.backdrop_path,
          posterVertical: movie.poster_path,
          genres: movie.genres,
          releaseDate: movie.release_date,
          rating: 0,
          tmdbId: Number(id),
        },
        token!
      );

      router.push("/main");
    } catch {
      // libera o botão para tentar de novo se falhar
      addingRef.current = false;
      setAdding(false);
    }
  }

  return { movie, loading, error, AddMovie, adding };
}