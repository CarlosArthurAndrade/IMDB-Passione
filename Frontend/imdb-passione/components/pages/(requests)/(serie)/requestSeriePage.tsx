"use client"
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "@/components/utils/themeToggle";
import DarkBackground from "@/components/utils/darkBackground";
import { SunsetBackground } from "@/components/utils/lightBackground";
import { IoSearchOutline } from "react-icons/io5";
import { AnimatePresence, motion } from "framer-motion";
import { TMDBSearchSerieItem } from "@/services/(requests)/(serie)/requestSeriePageService";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  results: TMDBSearchSerieItem[];
  loading: boolean;
  error: string | null;
  searched: boolean;
};

export default function SerieRequestsPage({
  query,
  onQueryChange,
  results,
  loading,
  error,
  searched,
}: Props) {
  return (
    <main className="relative min-h-screen w-full">
      <div className="pointer-events-none fixed inset-0 z-0">
        <DarkBackground />
        <SunsetBackground />
      </div>
      <div className="relative z-10">
        <div className="w-full px-4 pt-4">
          <div className="w-full flex justify-between">
            <Link
              href="/main"
              className="rounded-full bg-black/50 px-3 md:px-4 md:py-2 md:text-md py-1 text-sm text-white backdrop-blur"
            >
              ← Voltar
            </Link>
            <div className="bg-black/40 rounded-full p-2 md:p-2.5 text-white">
              <ThemeToggle />
            </div>
          </div>
          <div className="mt-4 py-1">
            <h1 className="mb-6 text-2xl font-semibold">Adicionar série</h1>
            <div className="search-bar flex w-full items-center gap-2 rounded-xl px-4 my-5 box-border">
              <IoSearchOutline className="shrink-0 text-lg opacity-60" aria-hidden />
              <input
                type="search"
                className="w-full bg-transparent p-2 outline-none"
                placeholder={"Digite o nome da série"}
                onChange={(e) => onQueryChange(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="w-full flex justify-center">
            {loading && <p className="text-sm opacity-70">Buscando...</p>}
            {error && <p className="text-sm text-red-400">{error}</p>}
            {!loading && !error && searched && results.length === 0 && (
              <p className="text-sm opacity-70">Nenhum resultado encontrado.</p>
            )}
          </div>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 px-4 box-border">
            <AnimatePresence mode="popLayout">
              {results.map((serie, index) => (
                <motion.li
                  key={serie.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.25, delay: Math.min(index, 8) * 0.04 },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.92,
                    transition: { duration: 0.15 },
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                >
                  <Link
                    href={`/serie-requests/requested-serie/${serie.id}`}
                    className="flex items-stretch overflow-hidden rounded-md bg-white/5 transition hover:bg-white/10"
                  >
                    {serie.posterVertical ? (
                      <div className="relative w-[70px] shrink-0 self-stretch min-h-[105px]">
                        <Image
                          src={`https://image.tmdb.org/t/p/w185${serie.posterVertical}`}
                          alt={serie.name}
                          fill
                          sizes="70px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-[70px] min-h-[105px] shrink-0 self-stretch bg-white/10" />
                    )}

                    <div className="flex min-w-0 flex-col justify-center gap-1 px-4 py-3">
                      <p className="line-clamp-2 font-medium">{serie.name}</p>
                      <div className="flex items-center gap-2">
                        {serie.first_air_date && (
                          <p className="text-xs opacity-60">
                            {serie.first_air_date.slice(0, 4)}
                          </p>
                        )}
                        {serie.in_production && (
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">
                            Em produção
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </main>
  );
}