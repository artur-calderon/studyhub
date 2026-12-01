import type { ApiError } from './types';

// Calls one of our API routes and returns the typed JSON response.
// Throws an Error with a friendly message when the request fails.
export async function apiRequest<T>(
    url: string,
    options?: RequestInit,
): Promise<T> {
    let res: Response;

    try {
        res = await fetch(url, options);
    } catch {
        throw new Error('Network error. Check your connection and try again.');
    }

    const data: T | ApiError | null = await res.json().catch(() => null);

    if (!res.ok) {
        const message =
            data && typeof data === 'object' && 'error' in data
                ? data.error
                : 'Something went wrong. Please try again.';
        throw new Error(message);
    }

    return data as T;
}

export function jsonBody(method: string, body: unknown): RequestInit {
    return {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    };
}

export function errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : 'Something went wrong.';
}
