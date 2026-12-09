'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiRequest, errorMessage, jsonBody } from '@/lib/api';
import type { Category, Note, NoteInput } from '@/lib/types';
import Button from './Button';
import Card from './Card';
import ErrorMessage from './ErrorMessage';
import Input from './Input';

type Props = {
    noteId?: string;
};

export default function NoteForm({ noteId }: Props) {
    const router = useRouter();
    const [noteNumber, setNoteNumber] = useState<string>('');
    const [title, setTitle] = useState<string>('');
    const [content, setContent] = useState<string>('');
    const [categoryId, setCategoryId] = useState<string>('');
    const [categories, setCategories] = useState<Category[]>([]);
    const [error, setError] = useState<string>('');
    const [loadingData, setLoadingData] = useState<boolean>(true);
    const [saving, setSaving] = useState<boolean>(false);

    useEffect(() => {
        async function loadData() {
            try {
                const [categoryList, note] = await Promise.all([
                    apiRequest<Category[]>('/api/categories'),
                    noteId
                        ? apiRequest<Note>(`/api/notes/${noteId}`)
                        : Promise.resolve(null),
                ]);

                setCategories(categoryList);

                if (note) {
                    setNoteNumber(String(note.noteNumber));
                    setTitle(note.title);
                    setContent(note.content);
                    setCategoryId(
                        note.categoryId ? String(note.categoryId) : '',
                    );
                }
            } catch (err) {
                setError(errorMessage(err));
            } finally {
                setLoadingData(false);
            }
        }

        loadData();
    }, [noteId]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        if (!noteNumber || !title.trim() || !content.trim() || !categoryId) {
            setError('Please fill in all fields');
            return;
        }

        setSaving(true);

        const body: NoteInput = {
            noteNumber: Number(noteNumber),
            title,
            content,
            categoryId: Number(categoryId),
        };

        try {
            if (noteId) {
                await apiRequest<Note>(
                    `/api/notes/${noteId}`,
                    jsonBody('PUT', body),
                );
            } else {
                await apiRequest<Note>('/api/notes', jsonBody('POST', body));
            }
            router.push('/dashboard');
            router.refresh();
        } catch (err) {
            setError(errorMessage(err));
            setSaving(false);
        }
    }

    if (loadingData) {
        return <p className="text-body text-subtle">Loading...</p>;
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <Card className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-[120px_1fr]">
                    <Input
                        id="noteNumber"
                        label="Number"
                        type="number"
                        min={1}
                        placeholder="1"
                        value={noteNumber}
                        onChange={(e) => setNoteNumber(e.target.value)}
                    />
                    <Input
                        id="title"
                        label="Title"
                        type="text"
                        placeholder="What is this note about?"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div>
                    <label className="label" htmlFor="category">
                        Category
                    </label>
                    <select
                        id="category"
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="input"
                    >
                        <option value="">Select a category</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                    {categories.length === 0 && (
                        <p className="mt-2 text-caption text-subtle">
                            You need to create a category first on the{' '}
                            <Link
                                href="/categories"
                                className="font-medium text-blue-400 underline"
                            >
                                Categories
                            </Link>{' '}
                            page.
                        </p>
                    )}
                </div>

                <div>
                    <label className="label" htmlFor="content">
                        Content
                    </label>
                    <textarea
                        id="content"
                        placeholder="Write your note..."
                        rows={10}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="input resize-y"
                    />
                </div>

                <ErrorMessage message={error} />

                <div className="flex justify-end gap-2 border-t border-border pt-5">
                    <Button
                        variant="outline"
                        onClick={() => router.push('/dashboard')}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        loading={saving}
                        loadingText="Saving..."
                    >
                        Save note
                    </Button>
                </div>
            </Card>
        </form>
    );
}
