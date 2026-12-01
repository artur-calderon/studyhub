import Link from 'next/link';
import { buttonVariants, type ButtonVariant } from './Button';

type Props = {
    href: string;
    variant?: ButtonVariant;
    className?: string;
    onClick?: () => void;
    children: React.ReactNode;
};

export default function ButtonLink({
    href,
    variant = 'primary',
    className = '',
    onClick,
    children,
}: Props) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`${buttonVariants[variant]} ${className}`}
        >
            {children}
        </Link>
    );
}
