type Props = {
    message: string;
    className?: string;
};

export default function ErrorMessage({ message, className = '' }: Props) {
    if (!message) {
        return null;
    }

    return (
        <div role="alert" className={`error-box ${className}`}>
            {message}
        </div>
    );
}
