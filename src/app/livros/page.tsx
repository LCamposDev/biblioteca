'use client';
import React, { useEffect, useState } from 'react';


type Livro = { id: string; titulo: string; autor: string };


export default function LivrosPage() {
    const [titulo, setTitulo] = useState('');
    const [autor, setAutor] = useState('');
    const [livros, setLivros] = useState<Livro[]>([]);
    const [loading, setLoading] = useState(false);


    async function fetchLivros() {
        setLoading(true);
        const res = await fetch('/api/livros');
        const data = await res.json();
        setLivros(data);
        setLoading(false);
    }


    useEffect(() => { fetchLivros(); }, []);


    async function adicionarLivro(e: React.FormEvent) {
        e.preventDefault();
        if (!titulo.trim()) return;
        const res = await fetch('/api/livros', { method: 'POST', body: JSON.stringify({ titulo, autor }), headers: { 'Content-Type': 'application/json' } });
        if (res.ok) { setTitulo(''); setAutor(''); await fetchLivros(); }
    }


    async function removerLivro(id: string) {
        if (!confirm('Remover livro?')) return;
        const res = await fetch(`/api/livros?id=${id}`, { method: 'DELETE' });
        if (res.ok) await fetchLivros();
    }


    return (
        <div className="page-grid">
            <div className="card form-card">
                <h3 className="card-title">Adicionar Novo Livro</h3>
                <form onSubmit={adicionarLivro} className="form-grid">
                    <label className="label">Título</label>
                    <input className="input" value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Digite o título do livro" />


                    <label className="label">Autor</label>
                    <input className="input" value={autor} onChange={e => setAutor(e.target.value)} placeholder="Digite o autor do livro" />


                    <div className="form-actions">
                        <button type="submit" className="btn-primary full">Adicionar Livro</button>
                    </div>
                </form>
            </div>


            <div className="card">
                <div className="list-header">
                    <h3 className="card-title">Lista de Livros <span className="muted">({livros.length})</span></h3>
                    <button onClick={fetchLivros} className="update-btn">Atualizar</button>
                </div>


                <div className="list-body">
                    {loading ? <div className="empty">Carregando...</div> : (
                        livros.length === 0 ? (
                            <div className="empty">Nenhum livro cadastrado ainda.</div>
                        ) : (
                            <ul className="list">
                                {livros.map(l => (
                                    <li key={l.id} className="list-item">
                                        <div>
                                            <div className="item-title">{l.titulo}</div>
                                            <div className="item-sub">{l.autor}</div>
                                        </div>
                                        <div className="item-actions">
                                            <button onClick={() => removerLivro(l.id)} className="btn-danger">Remover</button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}