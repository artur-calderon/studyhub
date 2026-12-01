'use client';

import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import Card from '@/components/Card';
import CategoryCard from '@/components/CategoryCard';
import EmptyState from '@/components/EmptyState';
import ErrorMessage from '@/components/ErrorMessage';
import Input from '@/components/Input';
import PageHeader from '@/components/PageHeader';
import { apiRequest, errorMessage, jsonBody } from '@/lib/api';
import type { ApiMessage, Category, CategoryInput } from '@/lib/types';

function fetchCategories() {
    return apiRequest<Category[]>('/api/categories');
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [name, setName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [saving, setSaving] = useState<boolean>(false);

    useEffect(() => {
        fetchCategories()
            .then(setCategories)
            .catch((err) => setError(errorMessage(err)))
            .finally(() => setLoading(false));
    }, []);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        if (!name.trim()) {
            setError('Category name is required');
            return;
        }

        setSaving(true);

        const body: CategoryInput = { name, description };

        try {
            if (editingId) {
                await apiRequest<Category>(
                    `/api/categories/${editingId}`,
                    jsonBody('PUT', body),
                );
            } else {
                await apiRequest<Category>(
                    '/api/categories',
                    jsonBody('POST', body),
                );
            }
            resetForm();
            setCategories(await fetchCategories());
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    function startEdit(category: Category) {
        setError('');
        setEditingId(category.id);
        setName(category.name);
        setDescription(category.description);
    }

    function resetForm() {
        setEditingId(null);
        setName('');
        setDescription('');
    }

    async function deleteCategory(id: number) {
        if (!confirm('Delete this category?')) {
            return;
        }

        setError('');
        setDeletingId(id);

        try {
            await apiRequest<ApiMessage>(`/api/categories/${id}`, {
                method: 'DELETE',
            });
            setCategories((current) => current.filter((cat) => cat.id !== id));
            if (editingId === id) {
                resetForm();
            }
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <div>
            <PageHeader
                title="Categories"
                description="Organize your notes by subject."
            />

            <div className="grid items-start gap-8 lg:grid-cols-[320px_1fr]">
                <form onSubmit={handleSubmit} noValidate>
                    <Card className="space-y-4">
                        <h2 className="text-heading font-medium">
                            {editingId ? 'Edit category' : 'New category'}
                        </h2>
                        <Input
                            id="name"
                            label="Name"
                            type="text"
                            placeholder="e.g. Math"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <Input
                            id="description"
                            label="Description"
                            type="text"
                            placeholder="Optional"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <ErrorMessage message={error} />

                        <div className="flex gap-2">
                            <Button
                                type="submit"
                                loading={saving}
                                loadingText="Saving..."
                                className="flex-1"
                            >
                                {editingId ? 'Save Category' : 'Add Category'}
                            </Button>
                            {editingId && (
                                <Button variant="outline" onClick={resetForm}>
                                    Cancel
                                </Button>
                            )}
                        </div>
                    </Card>
                </form>

                <div>
                    {loading && (
                        <p className="text-body text-subtle">
                            Loading categories...
                        </p>
                    )}
                    {!loading && categories.length === 0 && (
                        <EmptyState
                            title="No categories yet"
                            text="Add your first category using the form."
                        />
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        {categories.map((category) => (
                            <CategoryCard
                                key={category.id}
                                category={category}
                                deleting={deletingId === category.id}
                                onEdit={startEdit}
                                onDelete={deleteCategory}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
