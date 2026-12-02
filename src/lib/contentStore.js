import { promises as fs } from 'fs';
import path from 'path';
import { db } from './db';

const ALLOWED_TABLES = new Set([
    'case_studies',
    'data_stories',
    'services',
    'faqs',
    'leads',
]);

function assertValidTable(table) {
    if (!ALLOWED_TABLES.has(table)) {
        throw new Error(`Invalid collection table: ${table}`);
    }
}

export function slugify(text, fallbackPrefix = 'item') {
    const clean = String(text || '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .slice(0, 72);
    return clean || `${fallbackPrefix}-${Date.now()}`;
}

async function ensureTable(table) {
    assertValidTable(table);
    await db.query(`
        CREATE TABLE IF NOT EXISTS ${table} (
            id SERIAL PRIMARY KEY,
            slug VARCHAR(255),
            payload JSONB NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `);
}

async function readLocal(table, seedItems) {
    const filePath = path.join(process.cwd(), 'data', `${table}.json`);
    try {
        const raw = await fs.readFile(filePath, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            return parsed;
        }
    } catch {
        // Seed on first read
    }
    await writeLocal(table, seedItems);
    return seedItems;
}

async function writeLocal(table, items) {
    const filePath = path.join(process.cwd(), 'data', `${table}.json`);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(items, null, 2), 'utf8');
}

function normalizeRow(row) {
    const payload = typeof row.payload === 'string' ? JSON.parse(row.payload) : (row.payload || {});
    return {
        ...payload,
        id: row.id,
        slug: row.slug || payload.slug || String(row.id),
        createdAt: payload.createdAt || row.created_at,
        updatedAt: payload.updatedAt || row.updated_at,
    };
}

export async function listCollection(table, seedItems = [], sortFn = null) {
    assertValidTable(table);
    try {
        await ensureTable(table);
        const result = await db.query(`SELECT id, slug, payload, created_at, updated_at FROM ${table} ORDER BY id DESC`);
        if (result.rows.length === 0 && seedItems.length > 0) {
            const seeded = [];
            for (const item of seedItems) {
                const inserted = await saveCollectionItem(table, item, seedItems);
                seeded.push(inserted);
            }
            return sortFn ? [...seeded].sort(sortFn) : seeded;
        }
        const items = result.rows.map(normalizeRow);
        return sortFn ? [...items].sort(sortFn) : items;
    } catch {
        const items = await readLocal(table, seedItems);
        return sortFn ? [...items].sort(sortFn) : items;
    }
}

export async function saveCollectionItem(table, item, seedItems = []) {
    assertValidTable(table);
    const now = new Date().toISOString();
    const slug = item.slug ? slugify(item.slug) : slugify(item.title || item.question || item.name, table);
    const payload = {
        ...item,
        slug,
        updatedAt: now,
        createdAt: item.createdAt || now,
    };
    delete payload.id;

    try {
        await ensureTable(table);
        if (item.id) {
            const res = await db.query(
                `UPDATE ${table} SET slug = $1, payload = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING id, slug, payload, created_at, updated_at`,
                [slug, JSON.stringify(payload), Number(item.id)]
            );
            if (res.rows[0]) {
                return normalizeRow(res.rows[0]);
            }
        }
        const res = await db.query(
            `INSERT INTO ${table} (slug, payload) VALUES ($1, $2) RETURNING id, slug, payload, created_at, updated_at`,
            [slug, JSON.stringify(payload)]
        );
        return normalizeRow(res.rows[0]);
    } catch {
        const items = await readLocal(table, seedItems);
        if (item.id) {
            const idx = items.findIndex((entry) => Number(entry.id) === Number(item.id));
            if (idx !== -1) {
                items[idx] = { ...payload, id: Number(item.id) };
                await writeLocal(table, items);
                return items[idx];
            }
        }
        const nextId = items.reduce((max, entry) => Math.max(max, Number(entry.id) || 0), 0) + 1;
        const created = { ...payload, id: nextId };
        items.unshift(created);
        await writeLocal(table, items);
        return created;
    }
}

export async function deleteCollectionItem(table, id, seedItems = []) {
    assertValidTable(table);
    try {
        await ensureTable(table);
        await db.query(`DELETE FROM ${table} WHERE id = $1`, [Number(id)]);
    } catch {
        const items = await readLocal(table, seedItems);
        const filtered = items.filter((entry) => Number(entry.id) !== Number(id));
        await writeLocal(table, filtered);
    }
}
