type Props = {
    className?: string;
    children: React.ReactNode;
};

export default function Card({ className = '', children }: Props) {
    return <div className={`card ${className}`}>{children}</div>;
}
