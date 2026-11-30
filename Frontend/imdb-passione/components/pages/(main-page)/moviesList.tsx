'use client'

import MovieCard from "@/components/ui/movieCard"
import SearchInput from "@/components/ui/searchInput"
import ThemeToggle from "@/components/utils/themeToggle"
import { MovieListPageProps } from "@/interfaces/ui/InputProps"
import { IoAddOutline } from "react-icons/io5"
import Link from "next/link";
import { motion } from "framer-motion";

const MotionLink = motion.create(Link);

export default function MoviesList({ movies, searchCard }: MovieListPageProps) {
    return (
        <div className="mx-auto mt-15 flex min-h-full w-full max-w-6xl flex-col items-center justify-start px-4 pb-4">
            <div className="flex w-full items-center pt-3 md:pt-4 lg:mb-5">
                <div className="w-9 md:w-10 lg:w-11" />
                <h1 className="flex-1 text-center text-lg font-medium md:text-xl lg:text-2xl">
                    Catálogo de filmes
                </h1>
                <div className="flex mr-2">
                    <ThemeToggle />
                </div>
            </div>
            <div className="w-full flex items-center gap-2 px-4 lg:grid lg:grid-cols-[1fr_minmax(0,40rem)_1fr] lg:px-0">
                <div className="hidden lg:block" />

                <div className="flex-1 min-w-0">
                    <SearchInput placeholder="Digite o nome do filme" onChange={searchCard} />
                </div>

                <MotionLink
                    href="/movie-requests"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="shrink-0 search-bar flex items-center justify-center gap-1 whitespace-nowrap rounded-xl p-2 md:px-4 lg:justify-self-end"
                    aria-label="Adicionar filme"
                >
                    <IoAddOutline className="text-xl" aria-hidden />
                    <span className="hidden md:inline">Adicionar filme</span>
                </MotionLink>
            </div>
            <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-4">
                {
                movies.length === 0 ? (<p className="mt-10 text-sm text-white/60"> Nenhum resultado encontrado.</p>) :
                movies.map((movie, index) => 
                    <MovieCard
                        key={movie._id}
                        _id={movie._id}
                        title={movie.title}
                        posterHorizontal={movie.posterHorizontal}
                        posterVertical={movie.posterVertical}
                        rating={movie.rating}
                        year={movie.releaseDate}
                        overview={movie.overview}
                        isFirst={index < 2}
                    />
                )}
            </div>
        </div>
    )
}