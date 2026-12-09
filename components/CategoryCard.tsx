import type { Category } from '@/lib/types';
import Button from './Button';
import Card from './Card';

type Props = {
    category: Category;
    deleting: boolean;
    onEdit: (category: Category) => void;
    onDelete: (id: number) => void;
};

export default function CategoryCard({
    category,
    deleting,
    onEdit,
    onDelete,
}: Props) {
    return (
        <Card className="flex flex-col transition-colors hover:border-subtle">
            <h3 className="font-medium">{category.name}</h3>
            <p className="mt-1 flex-1 text-body text-muted">
                {category.description || 'No description'}
            </p>
            <div className="mt-5 flex gap-2 border-t border-border pt-4">
                <Button variant="edit" onClick={() => onEdit(category)}>
                    Edit
                </Button>
                <Button
                    variant="danger"
                    loading={deleting}
                    loadingText="Deleting..."
                    onClick={() => onDelete(category.id)}
                >
                    Delete
                </Button>
            </div>
        </Card>
    );
}
