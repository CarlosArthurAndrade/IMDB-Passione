"use client"
import { getData, postData } from "@/services/utils/httpRequests/httpRequests"; // ajuste o caminho
import { useEffect, useMemo, useState } from "react";
import { TagItem } from "../(movie)/requestedMoviePageService";

const DEBOUNCE_MS = 400;
const MIN_CHARS = 2;

export interface TMDBSearchSerieItem {
  id: number;
  name: string;
  posterHorizontal: string;
  posterVertical: string;
  overview: string;
  first_air_date: string;
  tags: TagItem[];
  in_production: boolean;
  status: string;
}

export default function SerieRequestsPageService() {
  const [query, setQuery] = useState("");
  const [rawResults, setRawResults] = useState<TMDBSearchSerieItem[]>([]);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  // busca os ids das séries já adicionadas, uma vez só
  useEffect(() => {
    const token = window.localStorage.getItem("userId");

    async function loadAddedIds() {
      try {
        const res = await getData<number[]>(
          "https://imdb-passione-backend.vercel.app/series/list-ids",
          token!
        );
        if (res?.statusCode === 200 && Array.isArray(res.data)) {
          setAddedIds(new Set(res.data));
        }
      } catch {
        // se falhar, a busca continua funcionando, só sem o filtro
      }
    }

    loadAddedIds();
  }, []);

  // busca no TMDB com debounce
  useEffect(() => {
    const term = query.trim();
    const token = window.localStorage.getItem("userId");

    if (term.length < MIN_CHARS) {
      setRawResults([]);
      setError(null);
      setLoading(false);
      setSearched(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await postData<TMDBSearchSerieItem[]>(
          "https://imdb-passione-backend.vercel.app/requests/search-series",
          { serieName: encodeURIComponent(query) },
          token!
        );

        // ignora resposta de uma busca que já foi substituída por outra
        if (controller.signal.aborted) return;

        if (res?.statusCode !== 200) throw new Error("Erro na busca");
        setRawResults(res?.data ?? []);
        setSearched(true);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError("Não foi possível buscar. Tente novamente.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // tira da lista as séries que já estão no banco
  const results = useMemo(
    () => rawResults.filter((serie) => !addedIds.has(serie.id)),
    [rawResults, addedIds]
  );

  return { query, setQuery, results, loading, error, searched };
}