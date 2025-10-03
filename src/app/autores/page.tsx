'use client';
import React, { useEffect, useState } from 'react';


type Autor = { id: string; name: string; nacionalidade: string };


export default function AutoresPage() {
    const [name, setName] = useState('');
    const [nacionalidade, setNacionalidade] = useState('');
    const [autores, setAutores] = useState<Autor[]>([]);
    const [loading, setLoading] = useState(false);


    async function fetchAutores() {
        setLoading(true);
        const res = await fetch('/api/autores');
        const data = await res.json();
        setAutores(data);
        setLoading(false);
    }


    useEffect(() => { fetchAutores(); }, []);


    async function adicionarAutor(e: React.FormEvent) {
        e.preventDefault();
        if (!name.trim()) return;
        const res = await fetch('/api/autores', { method: 'POST', body: JSON.stringify({ name, nacionalidade }), headers: { 'Content-Type': 'application/json' } });
        if (res.ok) {
            setName(''); setNacionalidade('');
            await fetchAutores();
        }
    }


    async function removerAutor(id: string) {
        if (!confirm('Remover autor?')) return;
        const res = await fetch(`/api/autores?id=${id}`, { method: 'DELETE' });
        if (res.ok) await fetchAutores();
    }


    return (
        <div className="page-grid">
            <div className="card form-card">
                <h3 className="card-title">Adicionar Novo Autor</h3>
                <form onSubmit={adicionarAutor} className="form-grid">
                    <label className="label">Nome</label>
                    <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Digite o nome do autor" />


                    <label className="label">Nacionalidade</label>
                    <input className="input" value={nacionalidade} onChange={e => setNacionalidade(e.target.value)} placeholder="Digite a nacionalidade do autor" />


                    <div className="form-actions">
                        <button type="submit" className="btn-primary full">Adicionar Autor</button>
                    </div>
                </form>
            </div>


            <div className="card">
                <div className="list-header">
                    <h3 className="card-title">Lista de Autores <span className="muted">({autores.length})</span></h3>
                    <button onClick={fetchAutores} className="update-btn">Atualizar</button>
                </div>


                <div className="list-body">
                    {loading ? <div className="empty">Carregando...</div> : (
                        autores.length === 0 ? (
                            <div className="empty">Nenhum autor cadastrado ainda.</div>
                        ) : (
                            <ul className="list">
                                {autores.map(a => (
                                    <li key={a.id} className="list-item">
                                        <div>
                                            <div className="item-title">{a.name}</div>
                                            <div className="item-sub">{a.nacionalidade}</div>
                                        </div>
                                        <div className="item-actions">
                                            <button onClick={() => removerAutor(a.id)} className="btn-danger">Remover</button>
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