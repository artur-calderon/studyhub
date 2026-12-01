'use client';

import { useState } from 'react';
import { apiRequest, errorMessage } from '@/lib/api';
import type { ApiMessage, Note } from '@/lib/types';
import ButtonLink from './ButtonLink';
import EmptyState from './EmptyState';
import ErrorMessage from './ErrorMessage';
import NoteCard from './NoteCard';
import PageHeader from './PageHeader';

type Props = {
    initialNotes: Note[];
};

export default function NotesList({ initialNotes }: Props) {
    const [notes, setNotes] = useState<Note[]>(initialNotes);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [error, setError] = useState<string>('');

    async function deleteNote(id: number) {
        if (!confirm('Delete this note?')) {
            return;
        }

        setError('');
        setDeletingId(id);

        try {
            await apiRequest<ApiMessage>(`/api/notes/${id}`, {
                method: 'DELETE',
            });
            setNotes((current) => current.filter((note) => note.id !== id));
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <section>
            <PageHeader
                title="My notes"
                description={`${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`}
                action={<ButtonLink href="/notes/new">+ Add Note</ButtonLink>}
            />

            <ErrorMessage message={error} className="mb-6" />

            {notes.length === 0 && (
                <EmptyState
                    title="No notes yet"
                    text="Create your first note to get started."
                />
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {notes.map((note) => (
                    <NoteCard
                        key={note.id}
                        note={note}
                        deleting={deletingId === note.id}
                        onDelete={deleteNote}
                    />
                ))}
            </div>
        </section>
    );
}
