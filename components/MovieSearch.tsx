'use client';

import { useState } from 'react';
import { apiRequest, errorMessage } from '@/lib/api';
import type { Movie } from '@/lib/types';
import Button from './Button';
import ErrorMessage from './ErrorMessage';
import Input from './Input';
import MovieCard from './MovieCard';

export default function MovieSearch() {
    const [search, setSearch] = useState<string>('');
    const [movies, setMovies] = useState<Movie[]>([]);
    const [searched, setSearched] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    async function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        if (!search.trim()) {
            setError('Type a movie name');
            return;
        }

        setLoading(true);

        try {
            const data = await apiRequest<Movie[]>(
                `/api/movies?search=${encodeURIComponent(search)}`,
            );
            setMovies(data);
            setSearched(true);
        } catch (err) {
            setError(errorMessage(err));
            setMovies([]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section>
            <h2 className="text-heading font-semibold">Search movies</h2>
            <p className="mt-1 text-body text-muted">
                Need a break? Find something to watch.
            </p>

            <form
                onSubmit={handleSearch}
                className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
                <Input
                    id="movie-search"
                    type="text"
                    aria-label="Movie name"
                    placeholder="Search for a movie..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1"
                />
                <Button
                    type="submit"
                    loading={loading}
                    loadingText="Searching..."
                    className="px-6"
                >
                    Search
                </Button>
            </form>

            <ErrorMessage message={error} className="mt-4" />

            {searched && !error && movies.length === 0 && (
                <p className="mt-6 text-body text-subtle">No movies found.</p>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </section>
    );
}
