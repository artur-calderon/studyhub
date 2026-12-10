import { Pool } from 'pg';
import { attachDatabasePool } from '@vercel/functions';
//Remember to add your database connection string to the .env.local file in the root of your project. You can find the connection string in the "Settings" tab of your Neon database.
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

attachDatabasePool(pool);

export default pool;
