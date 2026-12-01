import NoteForm from '@/components/NoteForm';
import PageHeader from '@/components/PageHeader';

export default function NewNotePage() {
    return (
        <div className="mx-auto max-w-2xl">
            <PageHeader
                title="New note"
                backHref="/dashboard"
                backLabel="Back to notes"
            />
            <NoteForm />
        </div>
    );
}
