"use client"
import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { postData } from "@/services/utils/httpRequests/httpRequests";
import { TagItem } from "@/services/(requests)/(movie)/requestedMoviePageService"; // ajuste o caminho

export interface TMDBSearchSerieItem {
  name: string;
  posterHorizontal: string;
  posterVertical: string;
  overview: string;
  first_air_date: string;
  tags: TagItem[];
  in_production: boolean;
  status: string;
}

export default function RequestedSeriePageService() {
  const { id } = useParams<{ id: string }>();

  const [serie, setSerie] = useState<TMDBSearchSerieItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const addingRef = useRef(false);

  const router = useRouter();

  useEffect(() => {
    if (!id) return;

    const token = window.localStorage.getItem("userId");
    let cancelled = false;

    async function fetchSerie() {
      try {
        setLoading(true);
        setError(null);

        const res = await postData<TMDBSearchSerieItem>(
          "https://imdb-passione-backend.vercel.app/requests/search-serie-id",
          { serieId: id },
          token!
        );

        // ignora resposta se o componente desmontou ou o id mudou
        if (cancelled) return;

        if (res?.statusCode !== 200 || !res.data) {
          throw new Error("Erro ao buscar série");
        }

        setSerie(res.data);
      } catch {
        if (cancelled) return;
        setError("Não foi possível carregar a série. Tente novamente.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchSerie();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function AddSerie() {
    if (!serie || addingRef.current) return;

    addingRef.current = true;
    setAdding(true);

    try {
      const token = window.localStorage.getItem("userId");

      await postData(
        "https://imdb-passione-backend.vercel.app/series/new-serie",
        {
          name: serie.name,
          overview: serie.overview,
          posterHorizontal: serie.posterHorizontal,
          posterVertical: serie.posterVertical,
          tags: serie.tags,
          firstAirDate: serie.first_air_date,
          inProduction: serie.in_production,
          status: serie.status,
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

  return { serie, loading, error, AddSerie, adding };
}