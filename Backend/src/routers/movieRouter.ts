import express, { Router } from "express";
import { AddMovie, DeleteMovie, EditMovie, GetMovieById, ListMovies, ListMoviesIds } from "../controlers/movieController.js";

const movieRouter = Router()
movieRouter.use(express.json())

movieRouter.get('/list', ListMovies)
movieRouter.get('/list-ids', ListMoviesIds)
movieRouter.post('/movie-by-id', GetMovieById)
movieRouter.post('/new-movie', AddMovie)
movieRouter.put('/edit-movie', EditMovie)
movieRouter.delete('/delete-movie', DeleteMovie)

export default movieRouter