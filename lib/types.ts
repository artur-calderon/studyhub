export type Note = {
    id: number;
    noteNumber: number;
    title: string;
    content: string;
    categoryId: number | null;
    categoryName: string | null;
};

export type NoteInput = {
    noteNumber: number;
    title: string;
    content: string;
    categoryId: number;
};

export type Category = {
    id: number;
    name: string;
    description: string;
};

export type CategoryInput = {
    name: string;
    description: string;
};

export type Movie = {
    id: number;
    title: string;
    description: string;
    releaseDate: string;
    rating: number;
};

export type RegisterInput = {
    name: string;
    email: string;
    password: string;
};

export type ApiMessage = {
    message: string;
};

export type ApiError = {
    error: string;
};
