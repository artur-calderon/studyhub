'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';
import ErrorMessage from '@/components/ErrorMessage';
import Input from '@/components/Input';
import PageHeader from '@/components/PageHeader';
import { apiRequest, errorMessage, jsonBody } from '@/lib/api';
import type { ApiMessage, RegisterInput } from '@/lib/types';

export default function RegisterPage() {
    const router = useRouter();
    const [name, setName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        if (!name || !email || !password) {
            setError('Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            setError('Password must have at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const body: RegisterInput = { name, email, password };
            await apiRequest<ApiMessage>(
                '/api/register',
                jsonBody('POST', body),
            );
            router.push('/login');
        } catch (err) {
            setError(errorMessage(err));
            setLoading(false);
        }
    }

    return (
        <div className="mx-auto max-w-sm py-10">
            <PageHeader
                title="Create your account"
                description="Start organizing your study notes today."
            />

            <form onSubmit={handleSubmit} noValidate>
                <Card className="space-y-4">
                    <ErrorMessage message={error} />

                    <Input
                        id="name"
                        label="Name"
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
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
                        placeholder="At least 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Button
                        type="submit"
                        loading={loading}
                        loadingText="Creating account..."
                        className="w-full py-2.5"
                    >
                        Create account
                    </Button>
                </Card>
            </form>

            <p className="mt-6 text-center text-body text-muted">
                Already have an account?{' '}
                <Link
                    href="/login"
                    className="font-medium text-blue-400 hover:underline"
                >
                    Login
                </Link>
            </p>
        </div>
    );
}
