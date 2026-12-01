import type { Note } from '@/lib/types';
import Button from './Button';
import ButtonLink from './ButtonLink';
import Card from './Card';

type Props = {
    note: Note;
    deleting: boolean;
    onDelete: (id: number) => void;
};

export default function NoteCard({ note, deleting, onDelete }: Props) {
    return (
        <Card className="flex flex-col transition-colors hover:border-subtle">
            <div className="flex items-center justify-between text-caption">
                <span className="rounded-md bg-primary/15 px-2 py-1 font-medium text-blue-300">
                    {note.categoryName || 'No category'}
                </span>
                <span className="text-subtle">#{note.noteNumber}</span>
            </div>
            <h3 className="mt-4 font-medium">{note.title}</h3>
            <p className="mt-2 line-clamp-4 flex-1 whitespace-pre-wrap text-body text-muted">
                {note.content}
            </p>
            <div className="mt-5 flex gap-2 border-t border-border pt-4">
                <ButtonLink
                    href={`/notes/${note.id}/edit`}
                    variant="edit"
                    className="px-3 py-1.5"
                >
                    Edit
                </ButtonLink>
                <Button
                    variant="danger"
                    loading={deleting}
                    loadingText="Deleting..."
                    onClick={() => onDelete(note.id)}
                >
                    Delete
                </Button>
            </div>
        </Card>
    );
}
