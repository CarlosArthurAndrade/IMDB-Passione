import type { Request, Response } from "express";
import { collections } from "../services/databaseService.js";
import type { Movie } from "../Interfaces/collectionsInterfaces.js";
import { ObjectId } from "mongodb";
import { HttpResponse } from "../domains/httpResponse.js";
import { Status } from "../enums/status.enum.js";
import { Code } from "../enums/code.enum.js";

export const ListMovies = async (_req: Request, res: Response) => {
    try {
        const moviesList = await collections.movies?.find().toArray() as Movie[]
        res.status(Code.OK).send(new HttpResponse<Movie[]>(Code.OK, Status.OK, 'Filmes encontrados', moviesList))
    } catch (error: unknown) {
        res.status(Code.INTERNAL_SERVER_ERROR).send(new HttpResponse(Code.INTERNAL_SERVER_ERROR, Status.INTERNAL_SERVER_ERROR, 'Ocorreu um erro', error));
    }
}

export const ListMoviesIds = async (_req: Request, res: Response) => {
    try {
        const ids = await collections.movies?.distinct('tmdbId')
        res.status(Code.OK).send(new HttpResponse<Number[]>(Code.OK, Status.OK, 'Filmes encontrados', ids))
    } catch (error: unknown) {
        res.status(Code.INTERNAL_SERVER_ERROR).send(new HttpResponse(Code.INTERNAL_SERVER_ERROR, Status.INTERNAL_SERVER_ERROR, 'Ocorreu um erro', error));
    }
}

export const GetMovieById = async (req: Request, res: Response) => {
    try {
        const { id } = req.body
        const movies = await collections.movies?.findOne({ _id: new ObjectId(id)}) as Movie
        res.status(Code.OK).send(new HttpResponse<Movie>(Code.OK, Status.OK, 'Filme encontrado', movies))
    } catch (error: unknown) {
        res.status(Code.INTERNAL_SERVER_ERROR).send(new HttpResponse(Code.INTERNAL_SERVER_ERROR, Status.INTERNAL_SERVER_ERROR, 'Ocorreu um erro', error));
    }
}

export const AddMovie = async (req: Request, res: Response) => {
    try {
        const newMovie = req.body
        const search = await collections.movies?.findOne({ tmdbId: newMovie.tmdbId })
        if(search) {
            return res.status(Code.CONFLICT).json({ message: "Filme já adicionado" })
        }
        await collections.movies?.insertOne(newMovie)
        res.status(Code.CREATED).send(new HttpResponse(Code.CREATED, Status.CREATED, "Filme adicionado"))
    } catch (error: unknown) {
        res.status(Code.INTERNAL_SERVER_ERROR).send(new HttpResponse(Code.INTERNAL_SERVER_ERROR, Status.INTERNAL_SERVER_ERROR, 'Ocorreu um erro', error));
    }
}

export const EditMovie =  async (req: Request, res: Response) => {
    try {
        const updates = req.body
        const result = await collections.movies?.updateOne(
            { _id: new ObjectId(updates.movieId) },
            { $set: updates}
        )

        if (!result?.matchedCount) {
            return res.status(Code.NOT_FOUND).send(new HttpResponse(Code.NOT_FOUND, Status.NOT_FOUND, 'Filme não encontrado' ))
        }
        res.status(Code.NO_CONTENT).send(new HttpResponse(Code.NO_CONTENT, Status.NO_CONTENT, "Filme modificado"))
    } catch (error: unknown) {
        res.status(Code.INTERNAL_SERVER_ERROR).send(new HttpResponse(Code.INTERNAL_SERVER_ERROR, Status.INTERNAL_SERVER_ERROR, 'Ocorreu um erro', error));
    }
}

export const DeleteMovie =  async (req: Request, res: Response) => {
    try {
        const { movieId } = req.body
        await collections.movies?.deleteOne({ _id: new ObjectId(movieId) })
        res.status(Code.NO_CONTENT).send(new HttpResponse(Code.NO_CONTENT, Status.NO_CONTENT, "Filme deletado"))
    } catch (error: unknown) {
        res.status(Code.INTERNAL_SERVER_ERROR).send(new HttpResponse(Code.INTERNAL_SERVER_ERROR, Status.INTERNAL_SERVER_ERROR, 'Ocorreu um erro', error));
    }
}