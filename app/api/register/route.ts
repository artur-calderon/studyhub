// import bcrypt from 'bcryptjs';
// import pool from '@/lib/db';
// import type { RegisterInput } from '@/lib/types';

// const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// export async function POST(request: Request) {
//     const { name, email, password }: RegisterInput = await request.json();

//     if (!name || !email || !password) {
//         return Response.json(
//             { error: 'All fields are required' },
//             { status: 400 },
//         );
//     }

//     if (!EMAIL_PATTERN.test(email)) {
//         return Response.json({ error: 'Invalid email' }, { status: 400 });
//     }

//     if (password.length < 6) {
//         return Response.json(
//             { error: 'Password must have at least 6 characters' },
//             { status: 400 },
//         );
//     }

//     try {
//         const userExists = await pool.query(
//             'SELECT id FROM users WHERE email = $1',
//             [email],
//         );
//         if (userExists.rows.length > 0) {
//             return Response.json(
//                 { error: 'This email is already registered' },
//                 { status: 400 },
//             );
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
//         await pool.query(
//             'INSERT INTO users (name, email, password) VALUES ($1, $2, $3)',
//             [name, email, hashedPassword],
//         );

//         return Response.json({ message: 'User created' }, { status: 201 });
//     } catch {
//         return Response.json(
//             { error: 'Something went wrong' },
//             { status: 500 },
//         );
//     }
// }



import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import type { RegisterInput } from '@/lib/types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
    try {
        const { name, email, password }: RegisterInput =
            await request.json();

        if (!name || !email || !password) {
            return Response.json(
                { error: 'All fields are required' },
                { status: 400 },
            );
        }

        if (!EMAIL_PATTERN.test(email)) {
            return Response.json(
                { error: 'Invalid email' },
                { status: 400 },
            );
        }

        if (password.length < 6) {
            return Response.json(
                { error: 'Password must have at least 6 characters' },
                { status: 400 },
            );
        }

        const userExists = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [email],
        );

        if (userExists.rows.length > 0) {
            return Response.json(
                { error: 'This email is already registered' },
                { status: 400 },
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3)',
            [name, email, hashedPassword],
        );

        return Response.json(
            { message: 'User created' },
            { status: 201 },
        );

    } catch (error: unknown) {
        const message =
            error instanceof Error ? error.message : String(error);

        const code =
            typeof error === 'object' && error !== null && 'code' in error
                ? error.code
                : undefined;

        console.error('[REGISTER ERROR]', { message, code });

        return Response.json(
            { error: 'Something went wrong' },
            { status: 500 },
        );
    }
}
