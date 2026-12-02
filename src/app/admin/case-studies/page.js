'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Upload, Loader2 } from 'lucide-react';

export default function AdminCaseStudiesPage() {
    const [items, setItems] = useState([]);
    const [editing, setEditing] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    const load = async () => {
        const res = await fetch('/api/case-studies');
        const data = await res.json();
        setItems(Array.isArray(data) ? data : []);
    };

    useEffect(() => {
        load();
    }, []);

    const openNew = () => {
        setEditing({
            id: null,
            title: '',
            clientType: '',
            problem: '',
            approach: '',
            results: '',
            charts: '',
            tags: '',
            deliverables: '',
            featured: false,
            published: true,
        });
    };

    const openEdit = (item) => {
        setEditing({
            ...item,
            tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''),
            deliverables: Array.isArray(item.deliverables) ? item.deliverables.join(', ') : (item.deliverables || ''),
        });
    };

    const handleUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const fd = new FormData();
            fd.append('file', file);
            const res = await fetch('/api/upload', { method: 'POST', body: fd });
            const data = await res.json();
            if (res.ok && data.url) {
                setEditing((prev) => ({ ...prev, charts: data.url }));
            }
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload = {
                ...editing,
                tags: String(editing.tags || '').split(',').map((s) => s.trim()).filter(Boolean),
                deliverables: String(editing.deliverables || '').split(',').map((s) => s.trim()).filter(Boolean),
            };
            await fetch('/api/case-studies', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            setEditing(null);
            load();
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this case study?')) return;
        await fetch(`/api/case-studies?id=${id}`, { method: 'DELETE' });
        load();
    };

    return (
        <div>
            <div className="admin-toolbar" style={{ marginBottom: '20px' }}>
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Case Studies</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Shown on Home and /work.
                    </p>
                </div>
                <button type="button" onClick={openNew} className="btn-primary">
                    <Plus size={16} /> New Case Study
                </button>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
                {items.map((item) => (
                    <div key={item.id} className="admin-stat-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                        <div style={{ maxWidth: '680px' }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-text)', marginBottom: '4px' }}>
                                {item.clientType} {item.featured ? '• Featured' : ''} {!item.published ? '• Draft' : ''}
                            </div>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px' }}>{item.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.problem}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                            <button type="button" onClick={() => openEdit(item)} className="btn-secondary" style={{ padding: '8px 12px' }}>
                                <Edit size={15} /> Edit
                            </button>
                            <button type="button" onClick={() => handleDelete(item.id)} className="btn-secondary" style={{ padding: '8px 10px', color: '#dc2626' }}>
                                <Trash2 size={15} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {editing && (
                <div className="modal-backdrop" role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(10,13,20,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' }}>
                    <div className="admin-stat-card" style={{ width: '100%', maxWidth: '720px', maxHeight: '90vh', overflowY: 'auto', padding: '28px', background: '#fff' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{editing.id ? 'Edit Case Study' : 'New Case Study'}</h3>
                            <button type="button" onClick={() => setEditing(null)} className="btn-secondary" style={{ padding: '6px' }}>
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleSave} style={{ display: 'grid', gap: '14px' }}>
                            <div>
                                <label className="admin-label">Title</label>
                                <input className="admin-input" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} required />
                            </div>
                            <div>
                                <label className="admin-label">Client Type (e.g., Health NGO in Ghana)</label>
                                <input className="admin-input" value={editing.clientType} onChange={(e) => setEditing({ ...editing, clientType: e.target.value })} required />
                            </div>
                            <div>
                                <label className="admin-label">Problem</label>
                                <textarea className="admin-input" rows={3} value={editing.problem} onChange={(e) => setEditing({ ...editing, problem: e.target.value })} required />
                            </div>
                            <div>
                                <label className="admin-label">Approach</label>
                                <textarea className="admin-input" rows={3} value={editing.approach} onChange={(e) => setEditing({ ...editing, approach: e.target.value })} required />
                            </div>
                            <div>
                                <label className="admin-label">Results (Verified outcomes only)</label>
                                <textarea className="admin-input" rows={3} value={editing.results} onChange={(e) => setEditing({ ...editing, results: e.target.value })} required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div>
                                    <label className="admin-label">Tags (comma-separated)</label>
                                    <input className="admin-input" value={editing.tags} onChange={(e) => setEditing({ ...editing, tags: e.target.value })} placeholder="M&E Automation, NGO, Ghana" />
                                </div>
                                <div>
                                    <label className="admin-label">Deliverables (comma-separated)</label>
                                    <input className="admin-input" value={editing.deliverables} onChange={(e) => setEditing({ ...editing, deliverables: e.target.value })} placeholder="Cleaning Script, Dashboard" />
                                </div>
                            </div>
                            <div>
                                <label className="admin-label">Chart / Screenshot Image URL (optional)</label>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <input className="admin-input" value={editing.charts || ''} onChange={(e) => setEditing({ ...editing, charts: e.target.value })} placeholder="/uploads/..." />
                                    <label className="btn-secondary" style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}>
                                        {uploading ? <Loader2 size={15} className="spin" /> : <Upload size={15} />} Upload
                                        <input type="file" accept="image/*" onChange={handleUpload} hidden />
                                    </label>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '20px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                                    <input type="checkbox" checked={Boolean(editing.featured)} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} />
                                    Featured on Home
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                                    <input type="checkbox" checked={editing.published !== false} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} />
                                    Published
                                </label>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                                <button type="button" onClick={() => setEditing(null)} className="btn-secondary">Cancel</button>
                                <button type="submit" className="btn-primary" disabled={saving}>
                                    <Save size={15} /> {saving ? 'Saving...' : 'Save Case Study'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
