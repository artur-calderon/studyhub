import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { getNotes } from '@/lib/notes';
import type { Note } from '@/lib/types';
import ErrorMessage from '@/components/ErrorMessage';
import MovieSearch from '@/components/MovieSearch';
import NotesList from '@/components/NotesList';
import PageHeader from '@/components/PageHeader';

// Server Component: the notes are loaded from the database on the server,
// then handed to the NotesList Client Component for the interactive parts.
export default function DashboardPage() {
    return (
        <div className="space-y-16">
            <Suspense fallback={<NotesLoading />}>
                <Notes />
            </Suspense>

            <MovieSearch />
        </div>
    );
}

async function Notes() {
    const session = await auth();
    if (!session?.user?.id) {
        redirect('/login');
    }

    let notes: Note[] = [];
    let error = '';

    try {
        notes = await getNotes(session.user.id);
    } catch {
        error = 'Could not load notes';
    }

    if (error) {
        return (
            <section>
                <PageHeader title="My notes" />
                <ErrorMessage message={error} />
            </section>
        );
    }

    return <NotesList initialNotes={notes} />;
}

function NotesLoading() {
    return (
        <section>
            <PageHeader title="My notes" />
            <p className="text-body text-subtle">Loading notes...</p>
        </section>
    );
}
