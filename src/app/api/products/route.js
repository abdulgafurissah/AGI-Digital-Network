import { NextResponse } from 'next/server';
import { getProducts, saveProduct, deleteProduct } from '@/lib/data';

export async function GET() {
    const products = await getProducts();
    return NextResponse.json(products);
}

export async function POST(request) {
    const body = await request.json();
    const saved = await saveProduct(body);
    return NextResponse.json(saved);
}

export async function DELETE(request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (id) {
        await deleteProduct(parseInt(id));
        return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "ID required" }, { status: 400 });
}
