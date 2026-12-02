import { NextResponse } from 'next/server';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { requireAdminSession } from '@/lib/apiHelpers';

const ALLOWED_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg']);
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

export async function POST(request) {
    const denied = await requireAdminSession();
    if (denied) return denied;
    try {
        const formData = await request.formData();
        const file = formData.get('file');

        if (!file || typeof file === 'string') {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        if (file.size > MAX_SIZE_BYTES) {
            return NextResponse.json({ error: 'File exceeds 10MB limit' }, { status: 400 });
        }

        const originalName = file.name || 'artwork.png';
        const ext = path.extname(originalName).toLowerCase();
        if (!ALLOWED_EXTENSIONS.has(ext)) {
            return NextResponse.json(
                { error: 'Unsupported file type. Use PNG, JPG, WEBP, GIF, or SVG.' },
                { status: 400 }
            );
        }

        const baseName = path
            .basename(originalName, ext)
            .toLowerCase()
            .replace(/[^a-z0-9-_]/g, '-')
            .replace(/-+/g, '-')
            .slice(0, 48) || 'art';

        const filename = `${Date.now()}-${baseName}${ext}`;
        const uploadDir = path.join(process.cwd(), 'public', 'uploads');
        await mkdir(uploadDir, { recursive: true });

        const buffer = Buffer.from(await file.arrayBuffer());
        await writeFile(path.join(uploadDir, filename), buffer);

        return NextResponse.json({ url: `/uploads/${filename}` });
    } catch (error) {
        console.error('Upload Error:', error);
        return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
    }
}
