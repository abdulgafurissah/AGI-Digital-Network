import { Pool } from 'pg';

function getCleanConnectionString(rawUrl) {
    if (!rawUrl) return undefined;
    try {
        const parsed = new URL(rawUrl);
        parsed.searchParams.delete('sslmode');
        return parsed.toString();
    } catch {
        return rawUrl;
    }
}

let conn;

if (!conn) {
    conn = new Pool({
        connectionString: getCleanConnectionString(process.env.DATABASE_URL),
        ssl: {
            rejectUnauthorized: false
        }
    });
}

export const db = conn;
