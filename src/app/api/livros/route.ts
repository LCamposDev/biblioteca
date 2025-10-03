import { NextResponse as NR } from 'next/server';
import fs2 from 'fs/promises';
import path2 from 'path';


const DATA_DIR2 = path2.join(process.cwd(), 'data');
const LIVROS_FILE = path2.join(DATA_DIR2, 'livros.json');


async function ensureFile(pathp: string) {
try { await fs2.access(pathp); } catch (e) { await fs2.mkdir(DATA_DIR2, { recursive: true }); await fs2.writeFile(pathp, '[]', 'utf-8'); }
}


export async function GET_LIVROS() {
await ensureFile(LIVROS_FILE);
const raw = await fs2.readFile(LIVROS_FILE, 'utf-8');
const data = JSON.parse(raw || '[]');
return NR.json(data);
}


export async function GET(request: Request) {
// alias to keep same signature
return GET_LIVROS();
}


export async function POST_LIVROS(request: Request) {
const body = await request.json();
const { titulo, autor } = body || {};
if (!titulo || typeof titulo !== 'string') return NR.json({ error: 'Título é obrigatório' }, { status: 400 });
await ensureFile(LIVROS_FILE);
const raw = await fs2.readFile(LIVROS_FILE, 'utf-8');
const data = JSON.parse(raw || '[]');
const newItem = { id: crypto.randomUUID(), titulo: titulo.trim(), autor: autor?.trim() || '' };
data.push(newItem);
await fs2.writeFile(LIVROS_FILE, JSON.stringify(data, null, 2), 'utf-8');
return NR.json(newItem, { status: 201 });
}


export async function POST(request: Request) {
return POST_LIVROS(request);
}


export async function DELETE(request: Request) {
const url = new URL(request.url);
const id = url.searchParams.get('id');
if (!id) return NR.json({ error: 'id é obrigatório' }, { status: 400 });
await ensureFile(LIVROS_FILE);
const raw = await fs2.readFile(LIVROS_FILE, 'utf-8');
const data = JSON.parse(raw || '[]');
const filtered = data.filter((a: any) => a.id !== id);
await fs2.writeFile(LIVROS_FILE, JSON.stringify(filtered, null, 2), 'utf-8');
return NR.json({ ok: true });
}