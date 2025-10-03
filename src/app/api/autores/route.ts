import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';


const DATA_DIR = path.join(process.cwd(), 'data');
const AUTores_FILE = path.join(DATA_DIR, 'autores.json');


async function ensureDataFile(filePath: string) {
    try {
        await fs.access(filePath);
    } catch (err) {
        await fs.mkdir(DATA_DIR, { recursive: true });
        await fs.writeFile(filePath, '[]', 'utf-8');
    }
}


export async function GET() {
    await ensureDataFile(AUTores_FILE);
    const raw = await fs.readFile(AUTores_FILE, 'utf-8');
    const data = JSON.parse(raw || '[]');
    return NextResponse.json(data);
}


export async function POST(request: Request) {
    const body = await request.json();
    const { name, nacionalidade } = body || {};
    if (!name || typeof name !== 'string') return NextResponse.json({ error: 'Nome é obrigatório' }, { status: 400 });


    await ensureDataFile(AUTores_FILE);
    const raw = await fs.readFile(AUTores_FILE, 'utf-8');
    const data = JSON.parse(raw || '[]');


    const newItem = { id: crypto.randomUUID(), name: name.trim(), nacionalidade: nacionalidade?.trim() || '' };
    data.push(newItem);
    await fs.writeFile(AUTores_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return NextResponse.json(newItem, { status: 201 });
}


export async function DELETE(request: Request) {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'id é obrigatório' }, { status: 400 });


    await ensureDataFile(AUTores_FILE);
    const raw = await fs.readFile(AUTores_FILE, 'utf-8');
    const data = JSON.parse(raw || '[]');
    const filtered = data.filter((a: any) => a.id !== id);
    await fs.writeFile(AUTores_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
    return NextResponse.json({ ok: true });
}