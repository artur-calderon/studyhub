import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import EditNote from './EditNote';

export default function EditNotePage() {
    return (
        <div className="mx-auto max-w-2xl">
            <PageHeader
                title="Edit note"
                backHref="/dashboard"
                backLabel="Back to notes"
            />
            <Suspense
                fallback={<p className="text-body text-subtle">Loading...</p>}
            >
                <EditNote />
            </Suspense>
        </div>
    );
}
