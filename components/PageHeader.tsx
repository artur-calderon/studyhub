import Link from 'next/link';

type Props = {
    title: string;
    description?: string;
    action?: React.ReactNode;
    backHref?: string;
    backLabel?: string;
};

export default function PageHeader({
    title,
    description,
    action,
    backHref,
    backLabel = 'Back',
}: Props) {
    return (
        <div className="mb-8">
            {backHref && (
                <Link
                    href={backHref}
                    className="text-body text-muted transition-colors hover:text-foreground"
                >
                    ← {backLabel}
                </Link>
            )}
            <div
                className={`flex flex-wrap items-end justify-between gap-4 ${backHref ? 'mt-4' : ''}`}
            >
                <div>
                    <h1 className="text-title font-semibold tracking-tight">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-1 text-body text-muted">
                            {description}
                        </p>
                    )}
                </div>
                {action}
            </div>
        </div>
    );
}
