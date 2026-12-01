type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    id: string;
    label?: string;
};

export default function Input({ id, label, className = '', ...rest }: Props) {
    return (
        <div className={className}>
            {label && (
                <label className="label" htmlFor={id}>
                    {label}
                </label>
            )}
            <input id={id} className="input" {...rest} />
        </div>
    );
}
