import { NextResponse } from 'next/server';
import { getProjects, saveProject, deleteProject } from '@/lib/projects';

export async function GET() {
    const projects = await getProjects();
    return NextResponse.json(projects);
}

export async function POST(request) {
    const body = await request.json();
    const saved = await saveProject(body);
    return NextResponse.json(saved);
}

export async function DELETE(request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (id) {
        await deleteProject(parseInt(id, 10));
        return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: 'ID required' }, { status: 400 });
}
