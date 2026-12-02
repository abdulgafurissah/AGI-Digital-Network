'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Upload, Loader2 } from 'lucide-react';

export default function AdminDataStoriesPage() {
    const [items, setItems] = useState([]);
    const [editing, setEditing] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    const load = async () => {
        const res = await fetch('/api/data-stories');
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
            summary: '',
            dataSource: '',
            body: '',
            soWhat: '',
            tags: '',
            publishedDate: new Date().toISOString().slice(0, 10),
            chartImage: '',
            chartTitle: '',
            chartUnit: '%',
            chartLabels: '',
            chartValues: '',
            featured: false,
            published: true,
        });
    };

    const openEdit = (item) => {
        setEditing({
            ...item,
            tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''),
            chartImage: item.chartImage || '',
            chartTitle: item.chart?.title || '',
            chartUnit: item.chart?.unit || '',
            chartLabels: Array.isArray(item.chart?.labels) ? item.chart.labels.join(', ') : '',
            chartValues: Array.isArray(item.chart?.values) ? item.chart.values.join(', ') : '',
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
                setEditing((prev) => ({ ...prev, chartImage: data.url }));
            }
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const labels = String(editing.chartLabels || '').split(',').map((s) => s.trim()).filter(Boolean);
            const values = String(editing.chartValues || '').split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));

            const payload = {
                id: editing.id,
                title: editing.title,
                summary: editing.summary,
                dataSource: editing.dataSource,
                body: editing.body,
                soWhat: editing.soWhat,
                tags: String(editing.tags || '').split(',').map((s) => s.trim()).filter(Boolean),
                publishedDate: editing.publishedDate,
                chartImage: editing.chartImage || '',
                chart: labels.length && values.length
                    ? { type: 'bar', title: editing.chartTitle || editing.title, unit: editing.chartUnit || '', labels, values }
                    : null,
                featured: Boolean(editing.featured),
                published: editing.published !== false,
            };

            await fetch('/api/data-stories', {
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
        if (!confirm('Delete this data story?')) return;
        await fetch(`/api/data-stories?id=${id}`, { method: 'DELETE' });
        load();
    };

    return (
        <div>
            <div className="admin-toolbar" style={{ marginBottom: '20px' }}>
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Data Stories (Insights)</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Shown on Home and /insights (chart + insight + &ldquo;so what&rdquo;).
                    </p>
                </div>
                <button type="button" onClick={openNew} className="btn-primary">
                    <Plus size={16} /> New Data Story
                </button>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
                {items.map((item) => (
                    <div key={item.id} className="admin-stat-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                        <div style={{ maxWidth: '680px' }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-text)', marginBottom: '4px' }}>
                                {item.publishedDate} {item.featured ? '• Featured' : ''} {!item.published ? '• Draft' : ''}
                            </div>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px' }}>{item.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.summary}</p>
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
                    <div className="admin-stat-card" style={{ width: '100%', maxWidth: '740px', maxHeight: '90vh', overflowY: 'auto', padding: '28px', background: '#fff' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{editing.id ? 'Edit Data Story' : 'New Data Story'}</h3>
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
                                <label className="admin-label">Summary (1–2 sentences)</label>
                                <textarea className="admin-input" rows={2} value={editing.summary} onChange={(e) => setEditing({ ...editing, summary: e.target.value })} required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
                                <div>
                                    <label className="admin-label">Data Source</label>
                                    <input className="admin-input" value={editing.dataSource} onChange={(e) => setEditing({ ...editing, dataSource: e.target.value })} required />
                                </div>
                                <div>
                                    <label className="admin-label">Published Date</label>
                                    <input type="date" className="admin-input" value={editing.publishedDate} onChange={(e) => setEditing({ ...editing, publishedDate: e.target.value })} required />
                                </div>
                            </div>
                            <div>
                                <label className="admin-label">Body (Insight &amp; Analysis)</label>
                                <textarea className="admin-input" rows={5} value={editing.body} onChange={(e) => setEditing({ ...editing, body: e.target.value })} required />
                            </div>
                            <div>
                                <label className="admin-label">&ldquo;So What?&rdquo; Takeaway</label>
                                <textarea className="admin-input" rows={2} value={editing.soWhat || ''} onChange={(e) => setEditing({ ...editing, soWhat: e.target.value })} />
                            </div>
                            <div>
                                <label className="admin-label">Tags (comma-separated)</label>
                                <input className="admin-input" value={editing.tags} onChange={(e) => setEditing({ ...editing, tags: e.target.value })} placeholder="Survey Automation, M&E, Ghana" />
                            </div>

                            <div style={{ padding: '14px', background: 'var(--bg-secondary)', borderRadius: '12px', display: 'grid', gap: '10px' }}>
                                <strong style={{ fontSize: '0.9rem' }}>Chart Data (Interactive Bar Chart) or Image</strong>
                                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
                                    <input className="admin-input" placeholder="Chart Title" value={editing.chartTitle} onChange={(e) => setEditing({ ...editing, chartTitle: e.target.value })} />
                                    <input className="admin-input" placeholder="Unit (e.g. %, days)" value={editing.chartUnit} onChange={(e) => setEditing({ ...editing, chartUnit: e.target.value })} />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    <input className="admin-input" placeholder="Labels: Cleaning, Analysis, Drafting" value={editing.chartLabels} onChange={(e) => setEditing({ ...editing, chartLabels: e.target.value })} />
                                    <input className="admin-input" placeholder="Values: 45, 25, 20" value={editing.chartValues} onChange={(e) => setEditing({ ...editing, chartValues: e.target.value })} />
                                </div>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <input className="admin-input" placeholder="Or upload chart image URL" value={editing.chartImage} onChange={(e) => setEditing({ ...editing, chartImage: e.target.value })} />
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
                                    <Save size={15} /> {saving ? 'Saving...' : 'Save Data Story'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
