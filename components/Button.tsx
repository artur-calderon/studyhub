export type ButtonVariant = 'primary' | 'outline' | 'edit' | 'danger';

export const buttonVariants: Record<ButtonVariant, string> = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    edit: 'btn-edit',
    danger: 'btn-danger',
};

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    loading?: boolean;
    loadingText?: string;
};

export default function Button({
    variant = 'primary',
    loading = false,
    loadingText = 'Loading...',
    type = 'button',
    disabled,
    className = '',
    children,
    ...rest
}: Props) {
    return (
        <button
            type={type}
            disabled={disabled || loading}
            aria-busy={loading}
            className={`${buttonVariants[variant]} ${className}`}
            {...rest}
        >
            {loading ? loadingText : children}
        </button>
    );
}
