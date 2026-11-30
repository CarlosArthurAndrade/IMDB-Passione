export interface MovieCardProps {
    title: string,
    posterHorizontal: string,
    posterVertical: string,
    rating: number,
    year: string,
    _id: string,
    isFirst: boolean,
    overview: string,
}

export interface SerieCardProps {
    name: string,
    posterHorizontal: string,
    posterVertical: string,
    rating: number,
    year: string,
    _id: string,
    isFirst: boolean,
    inProduction: string,
    status: string,
    overview: string,
}

export interface ReviewCardProps {
    showName: string
    username: string
    serieId?: string
    movieId?: string
    profile: boolean
    text: string
    rating: GLfloat
    likes: number
    createdAt: string
    handleEdit?: () => void
    handleDelete?: () => void
}

export interface TagItem {
    name: string
}

export interface Movie {
    _id: string,
    title: string,
    posterHorizontal: string,
    posterVertical: string,
    overview: string,
    rating: number,
    releaseDate: string,
    genres: TagItem[]
}

export interface Serie {
    _id: string,
    posterHorizontal: string,
    posterVertical: string,
    name: string,
    overview: string,
    rating: number,
    releaseDate: string,
    inProduction: string,
    numberOfSeasons: number,
    status: string,
    tags: TagItem[],
}

export interface User {
    username: string
    email: string
    password: string
    description: string
    image: string
}

export interface Review {
    _id: string,
    showName: string
    username: string
    title: string
    text: string
    rating: GLfloat
    likes: number
    createdAt: string
}