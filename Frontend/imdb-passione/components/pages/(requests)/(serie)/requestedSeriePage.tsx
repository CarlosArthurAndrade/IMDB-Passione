"use client"
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "@/components/utils/themeToggle";
import DarkBackground from "@/components/utils/darkBackground";
import { SunsetBackground } from "@/components/utils/lightBackground";
import { motion } from "framer-motion";
import { TMDBSearchSerieItem } from "@/services/(requests)/(serie)/requestedSeriePageService"; // ajuste o caminho

type Props = {
  serie: TMDBSearchSerieItem | null;
  loading: boolean;
  error: string | null;
  onAddSerie: () => void;
  adding: boolean;
};

function formatDate(date: string) {
  // "2024-03-15" -> "15/03/2024" (evita problema de fuso do new Date)
  return date.split("-").reverse().join("/");
}

export default function RequestedSeriePage({
  serie,
  loading,
  error,
  onAddSerie,
  adding,
}: Props) {
  const showSerie = serie && !loading && !error;

  const tagsList = serie?.tags?.length ? (
    <ul className="flex flex-wrap gap-2">
      {serie.tags.map((tag, index) => (
        <li
          key={`${tag.name}-${index}`}
          className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] backdrop-blur"
        >
          {tag.name}
        </li>
      ))}
    </ul>
  ) : null;

  const infoLine = serie ? (
    <div className="flex flex-wrap items-center gap-2">
      {serie.first_air_date && (
        <p className="text-xs opacity-70">
          Estreia: {formatDate(serie.first_air_date)}
        </p>
      )}
      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] backdrop-blur">
        {serie.in_production ? "Em produção" : "Finalizada"}
      </span>
    </div>
  ) : null;

  const synopsis = (
    <div>
      <h2 className="mb-1.5 text-base font-medium">Sinopse</h2>
      <p className="text-xs leading-relaxed opacity-80 md:text-sm">
        {serie?.overview || "Sinopse não disponível."}
      </p>
    </div>
  );

  const addButton = (
    <button
      type="button"
      onClick={onAddSerie}
      disabled={adding}
      className="mt-2 w-full rounded-xl bg-white/10 px-5 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50 lg:w-fit"
    >
      {adding ? "Adicionando..." : "Adicionar ao catálogo"}
    </button>
  );

  return (
    <main className="relative min-h-screen w-full">
      <div className="pointer-events-none fixed inset-0 z-0">
        <DarkBackground />
        <SunsetBackground />
      </div>

      <div className="relative z-10">
        <div className="w-full px-4 pt-4">
          <div className="flex w-full justify-between">
            <Link
              href="/requests"
              className="rounded-full bg-black/50 px-3 py-1 text-sm text-white backdrop-blur md:px-4 md:py-2 md:text-md"
            >
              ← Voltar
            </Link>
            <div className="rounded-full bg-black/40 p-2 text-white md:p-2.5">
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="mt-6 flex w-full justify-center">
          {loading && <p className="text-sm opacity-70">Carregando série...</p>}
          {error && <p className="text-sm text-red-400">{error}</p>}
        </div>

        {showSerie && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-4 w-full max-w-5xl px-4 pb-10 box-border"
          >
            {/* ===== Mobile até md: backdrop com título + infos embaixo ===== */}
            <div className="lg:hidden">
              <div className="relative h-56 w-full overflow-hidden rounded-xl bg-white/10 md:h-80">
                {serie.posterHorizontal && (
                  <Image
                    src={`https://image.tmdb.org/t/p/w1280${serie.posterHorizontal}`}
                    alt={`Backdrop de ${serie.name}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <h1 className="absolute bottom-0 left-0 right-0 p-4 text-xl font-semibold text-white md:p-6 md:text-3xl">
                  {serie.name}
                </h1>
              </div>

              <div className="mt-4 flex flex-col gap-3 px-1">
                {infoLine}
                {tagsList}
                {synopsis}
                {addButton}
              </div>
            </div>

            {/* ===== lg em diante: layout com poster vertical ao lado ===== */}
            <div className="hidden lg:block">
              <div className="relative h-80 w-full overflow-hidden rounded-xl bg-white/10">
                {serie.posterHorizontal && (
                  <Image
                    src={`https://image.tmdb.org/t/p/w1280${serie.posterHorizontal}`}
                    alt={`Backdrop de ${serie.name}`}
                    fill
                    sizes="1024px"
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>

              <div className="-mt-24 flex flex-row gap-6 px-6">
                <div className="relative aspect-[2/3] w-56 shrink-0 overflow-hidden rounded-lg bg-white/10 shadow-xl">
                  {serie.posterVertical ? (
                    <Image
                      src={`https://image.tmdb.org/t/p/w500${serie.posterVertical}`}
                      alt={`Poster de ${serie.name}`}
                      fill
                      sizes="224px"
                      className="object-cover"
                    />
                  ) : null}
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-3 pt-32">
                  <h1 className="text-2xl font-semibold">{serie.name}</h1>
                  {infoLine}
                  {tagsList}
                  {synopsis}
                  {addButton}
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}