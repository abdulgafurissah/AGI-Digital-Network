import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
    try {
        // Create 'users' table
        await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Create 'products' table
        await db.query(`
        CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            tagline VARCHAR(255),
            category VARCHAR(100),
            price DECIMAL(10, 2) NOT NULL,
            rating DECIMAL(3, 1) DEFAULT 5.0,
            reviews INTEGER DEFAULT 0,
            description TEXT,
            features JSONB, 
            specs JSONB,
            color VARCHAR(50),
            "iconName" VARCHAR(50)
        );
    `);

        // Create content & leads tables
        for (const table of ['case_studies', 'data_stories', 'services', 'faqs', 'leads']) {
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

        // Seed Admin User (password: admin123 hashed roughly for demo, in real life use bcrypt)
        // $2a$10$Xw... is a sample bcrypt hash for 'admin123'
        // To generate a real one: await bcrypt.hash('admin123', 10)
        // Here we will do a simple check "IF NOT EXISTS" insert
        const adminEmail = 'admin@aginetwork.com';
        const adminCheck = await db.query('SELECT * FROM users WHERE email = $1', [adminEmail]);

        if (adminCheck.rows.length === 0) {
            // Hash password 'admin123'
            // We can't use await at top level of standard module easily but here we are in async function
            // const bcrypt = require('bcryptjs'); -- we need to import it at top
            const hashedPassword = await import('bcryptjs').then(m => m.hash('admin123', 10));

            await db.query(`
         INSERT INTO users (email, password, role) 
         VALUES ($1, $2, 'admin')
       `, [adminEmail, hashedPassword]);
        }

        return NextResponse.json({ message: "Database tables initialized successfully." });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
