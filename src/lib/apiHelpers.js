import { NextResponse } from 'next/server';
import { getSession } from './auth';

export async function requireAdminSession() {
    const session = await getSession();
    if (!session || session?.user?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return null;
}

export function createCrudHandlers({ list, save, remove, publicGet = true }) {
    async function GET() {
        if (!publicGet) {
            const denied = await requireAdminSession();
            if (denied) return denied;
        }
        const items = await list();
        return NextResponse.json(items);
    }

    async function POST(request) {
        const denied = await requireAdminSession();
        if (denied) return denied;
        const body = await request.json();
        const saved = await save(body);
        return NextResponse.json(saved);
    }

    async function DELETE(request) {
        const denied = await requireAdminSession();
        if (denied) return denied;
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        if (!id) {
            return NextResponse.json({ error: 'ID required' }, { status: 400 });
        }
        await remove(id);
        return NextResponse.json({ success: true });
    }

    return { GET, POST, DELETE };
}
