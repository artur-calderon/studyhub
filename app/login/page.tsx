'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';
import ErrorMessage from '@/components/ErrorMessage';
import Input from '@/components/Input';
import PageHeader from '@/components/PageHeader';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);

        try {
            const result = await signIn('credentials', {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError('Sign in failed. Check your email and password.');
                setLoading(false);
                return;
            }

            router.push('/dashboard');
        } catch {
            setError('Network error. Check your connection and try again.');
            setLoading(false);
        }
    }

    return (
        <div className="mx-auto max-w-sm py-10">
            <PageHeader
                title="Welcome back"
                description="Login to continue to your notes."
            />

            <form onSubmit={handleSubmit} noValidate>
                <Card className="space-y-4">
                    <ErrorMessage message={error} />

                    <Input
                        id="email"
                        label="Email"
                        type="email"
                        placeholder="you@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Button
                        type="submit"
                        loading={loading}
                        loadingText="Logging in..."
                        className="w-full py-2.5"
                    >
                        Login
                    </Button>
                </Card>
            </form>

            <p className="mt-6 text-center text-body text-muted">
                Don&apos;t have an account?{' '}
                <Link
                    href="/register"
                    className="font-medium text-blue-400 hover:underline"
                >
                    Register
                </Link>
            </p>
        </div>
    );
}
