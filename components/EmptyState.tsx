type Props = {
    title: string;
    text: string;
};

export default function EmptyState({ title, text }: Props) {
    return (
        <div className="rounded-xl border border-dashed border-border bg-surface py-16 text-center">
            <p className="font-medium">{title}</p>
            <p className="mt-1 text-body text-muted">{text}</p>
        </div>
    );
}
