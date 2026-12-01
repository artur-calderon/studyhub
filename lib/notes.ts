import pool from './db';
import type { Note } from './types';

const NOTE_COLUMNS = `notes.id, notes.note_number AS "noteNumber", notes.title,
    notes.content, notes.category_id AS "categoryId",
    categories.name AS "categoryName"`;

export async function getNotes(userId: string): Promise<Note[]> {
    const result = await pool.query<Note>(
        `SELECT ${NOTE_COLUMNS}
        FROM notes
        LEFT JOIN categories ON categories.id = notes.category_id
        WHERE notes.user_id = $1
        ORDER BY notes.note_number`,
        [userId],
    );
    return result.rows;
}

export async function getNote(
    id: string,
    userId: string,
): Promise<Note | null> {
    const result = await pool.query<Note>(
        `SELECT ${NOTE_COLUMNS}
        FROM notes
        LEFT JOIN categories ON categories.id = notes.category_id
        WHERE notes.id = $1 AND notes.user_id = $2`,
        [id, userId],
    );
    return result.rows[0] ?? null;
}
