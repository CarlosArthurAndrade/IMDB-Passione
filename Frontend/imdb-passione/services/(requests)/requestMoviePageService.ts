"use client"
import { Movie } from "@/interfaces/(main-page)/mainPageInterfaces";
import { useEffect, useState } from "react";
import { postData } from "../utils/httpRequests/httpRequests";

const DEBOUNCE_MS = 400;
const MIN_CHARS = 2;

export type TMDBMovie = {
  id: number;
  title: string;
  overview?: string;
  release_date?: string;
  poster_path?: string | null;
};


export default function MovieRequestsPageService() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false); // já buscou algo válido?

  useEffect(() => {
    const term = query.trim();
    const token = window.localStorage.getItem("userId")

    // campo vazio ou curto demais: limpa tudo e não busca
    if (term.length < MIN_CHARS) {
      setResults([]);
      setError(null);
      setLoading(false);
      setSearched(false);
      return;
    }

    const controller = new AbortController();

    // só dispara a requisição se a pessoa ficar parada por DEBOUNCE_MS
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await postData<TMDBMovie[]>('https://imdb-passione-backend.vercel.app/requests/search-movies', { movieName: encodeURIComponent(query)}, token!)
        if (res?.statusCode !== 200) throw new Error("Erro na busca");
        const data: TMDBMovie[] = res?.data!;
        setResults(data);
        setSearched(true);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError("Não foi possível buscar. Tente novamente.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, DEBOUNCE_MS);

    // a cada nova digitação: cancela o timer pendente e a requisição em andamento
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return { query, setQuery, results, loading, error, searched };
}