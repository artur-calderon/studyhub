import type { Movie } from '@/lib/types';
import Card from './Card';

type Props = {
    movie: Movie;
};

export default function MovieCard({ movie }: Props) {
    return (
        <Card>
            <div className="flex items-start justify-between gap-4">
                <h3 className="font-medium">{movie.title}</h3>
                <span className="shrink-0 rounded-md border border-edit px-2 py-1 text-caption font-medium text-edit">
                    ★ {movie.rating.toFixed(1)}
                </span>
            </div>
            <p className="mt-1 text-caption text-subtle">
                {movie.releaseDate || 'Unknown release date'}
            </p>
            <p className="mt-3 line-clamp-3 text-body text-muted">
                {movie.description || 'No description available.'}
            </p>
        </Card>
    );
}
