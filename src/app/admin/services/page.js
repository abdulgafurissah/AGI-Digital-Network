'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';

export default function AdminServicesFaqsPage() {
    const [services, setServices] = useState([]);
    const [faqs, setFaqs] = useState([]);
    const [editingService, setEditingService] = useState(null);
    const [editingFaq, setEditingFaq] = useState(null);

    const load = async () => {
        const [sRes, fRes] = await Promise.all([fetch('/api/services'), fetch('/api/faqs')]);
        setServices(await sRes.json());
        setFaqs(await fRes.json());
    };

    useEffect(() => {
        load();
    }, []);

    const saveService = async (e) => {
        e.preventDefault();
        const payload = {
            ...editingService,
            included: String(editingService.included || '')
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean),
            sortOrder: Number(editingService.sortOrder) || 1,
        };
        await fetch('/api/services', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
        setEditingService(null);
        load();
    };

    const saveFaq = async (e) => {
        e.preventDefault();
        await fetch('/api/faqs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...editingFaq, sortOrder: Number(editingFaq.sortOrder) || 1 }),
        });
        setEditingFaq(null);
        load();
    };

    const deleteItem = async (endpoint, id) => {
        if (!confirm('Delete this item?')) return;
        await fetch(`${endpoint}?id=${id}`, { method: 'DELETE' });
        load();
    };

    return (
        <div style={{ display: 'grid', gap: '36px' }}>
            <section>
                <div className="admin-toolbar" style={{ marginBottom: '16px' }}>
                    <div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Services</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Displayed on /services (Pilot, Pipeline Build, Retainer).
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setEditingService({ id: null, title: '', tagline: '', audience: '', timeline: '', included: '', ctaLabel: 'Request a quote', sortOrder: services.length + 1 })}
                        className="btn-primary"
                    >
                        <Plus size={16} /> Add Service
                    </button>
                </div>

                <div style={{ display: 'grid', gap: '12px' }}>
                    {services.map((svc) => (
                        <div key={svc.id} className="admin-stat-card" style={{ padding: '18px', display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                            <div>
                                <h3 style={{ fontWeight: 700 }}>{svc.title}</h3>
                                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{svc.tagline}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <button
                                    type="button"
                                    onClick={() => setEditingService({ ...svc, included: Array.isArray(svc.included) ? svc.included.join('\n') : '' })}
                                    className="btn-secondary"
                                    style={{ padding: '7px 12px' }}
                                >
                                    <Edit size={14} /> Edit
                                </button>
                                <button type="button" onClick={() => deleteItem('/api/services', svc.id)} className="btn-secondary" style={{ padding: '7px 10px', color: '#dc2626' }}>
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <div className="admin-toolbar" style={{ marginBottom: '16px' }}>
                    <div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>FAQs</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Displayed on Home and Services.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setEditingFaq({ id: null, category: 'General', question: '', answer: '', sortOrder: faqs.length + 1 })}
                        className="btn-primary"
                    >
                        <Plus size={16} /> Add FAQ
                    </button>
                </div>

                <div style={{ display: 'grid', gap: '12px' }}>
                    {faqs.map((faq) => (
                        <div key={faq.id} className="admin-stat-card" style={{ padding: '18px', display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                            <div>
                                <h3 style={{ fontWeight: 700 }}>{faq.question}</h3>
                                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{faq.answer}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <button type="button" onClick={() => setEditingFaq(faq)} className="btn-secondary" style={{ padding: '7px 12px' }}>
                                    <Edit size={14} /> Edit
                                </button>
                                <button type="button" onClick={() => deleteItem('/api/faqs', faq.id)} className="btn-secondary" style={{ padding: '7px 10px', color: '#dc2626' }}>
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {editingService && (
                <div className="modal-backdrop" role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(10,13,20,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' }}>
                    <div className="admin-stat-card" style={{ width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto', padding: '28px', background: '#fff' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <h3 style={{ fontWeight: 700 }}>Edit Service</h3>
                            <button type="button" onClick={() => setEditingService(null)} className="btn-secondary" style={{ padding: '6px' }}><X size={16} /></button>
                        </div>
                        <form onSubmit={saveService} style={{ display: 'grid', gap: '12px' }}>
                            <input className="admin-input" placeholder="Title" value={editingService.title} onChange={(e) => setEditingService({ ...editingService, title: e.target.value })} required />
                            <input className="admin-input" placeholder="Tagline" value={editingService.tagline} onChange={(e) => setEditingService({ ...editingService, tagline: e.target.value })} required />
                            <textarea className="admin-input" rows={2} placeholder="Who it's for" value={editingService.audience} onChange={(e) => setEditingService({ ...editingService, audience: e.target.value })} required />
                            <input className="admin-input" placeholder="Timeline" value={editingService.timeline || ''} onChange={(e) => setEditingService({ ...editingService, timeline: e.target.value })} />
                            <textarea className="admin-input" rows={5} placeholder="What's included (one item per line)" value={editingService.included} onChange={(e) => setEditingService({ ...editingService, included: e.target.value })} required />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <input className="admin-input" placeholder="CTA Label" value={editingService.ctaLabel || 'Request a quote'} onChange={(e) => setEditingService({ ...editingService, ctaLabel: e.target.value })} />
                                <input type="number" className="admin-input" placeholder="Sort Order" value={editingService.sortOrder || 1} onChange={(e) => setEditingService({ ...editingService, sortOrder: e.target.value })} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                <button type="button" onClick={() => setEditingService(null)} className="btn-secondary">Cancel</button>
                                <button type="submit" className="btn-primary"><Save size={15} /> Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {editingFaq && (
                <div className="modal-backdrop" role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(10,13,20,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '20px' }}>
                    <div className="admin-stat-card" style={{ width: '100%', maxWidth: '580px', padding: '28px', background: '#fff' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <h3 style={{ fontWeight: 700 }}>Edit FAQ</h3>
                            <button type="button" onClick={() => setEditingFaq(null)} className="btn-secondary" style={{ padding: '6px' }}><X size={16} /></button>
                        </div>
                        <form onSubmit={saveFaq} style={{ display: 'grid', gap: '12px' }}>
                            <input className="admin-input" placeholder="Category" value={editingFaq.category || ''} onChange={(e) => setEditingFaq({ ...editingFaq, category: e.target.value })} />
                            <input className="admin-input" placeholder="Question" value={editingFaq.question} onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })} required />
                            <textarea className="admin-input" rows={4} placeholder="Answer" value={editingFaq.answer} onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })} required />
                            <input type="number" className="admin-input" placeholder="Sort Order" value={editingFaq.sortOrder || 1} onChange={(e) => setEditingFaq({ ...editingFaq, sortOrder: e.target.value })} />
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                                <button type="button" onClick={() => setEditingFaq(null)} className="btn-secondary">Cancel</button>
                                <button type="submit" className="btn-primary"><Save size={15} /> Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
