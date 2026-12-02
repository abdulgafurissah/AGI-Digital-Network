'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Trash2, Mail, Building2, Calendar, ArrowRight } from 'lucide-react';

export default function AdminOverviewPage() {
    const [leads, setLeads] = useState([]);
    const [counts, setCounts] = useState({ caseStudies: 0, dataStories: 0, services: 0, faqs: 0 });
    const [loading, setLoading] = useState(true);

    const loadAll = async () => {
        setLoading(true);
        try {
            const [leadsRes, csRes, dsRes, svcRes, faqRes] = await Promise.all([
                fetch('/api/leads'),
                fetch('/api/case-studies'),
                fetch('/api/data-stories'),
                fetch('/api/services'),
                fetch('/api/faqs'),
            ]);
            const [leadsData, csData, dsData, svcData, faqData] = await Promise.all([
                leadsRes.ok ? leadsRes.json() : [],
                csRes.ok ? csRes.json() : [],
                dsRes.ok ? dsRes.json() : [],
                svcRes.ok ? svcRes.json() : [],
                faqRes.ok ? faqRes.json() : [],
            ]);
            setLeads(Array.isArray(leadsData) ? leadsData : []);
            setCounts({
                caseStudies: Array.isArray(csData) ? csData.length : 0,
                dataStories: Array.isArray(dsData) ? dsData.length : 0,
                services: Array.isArray(svcData) ? svcData.length : 0,
                faqs: Array.isArray(faqData) ? faqData.length : 0,
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAll();
    }, []);

    const updateStatus = async (id, status) => {
        await fetch('/api/leads', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, status }),
        });
        loadAll();
    };

    const deleteLead = async (id) => {
        if (!confirm('Delete this lead inquiry?')) return;
        await fetch(`/api/leads?id=${id}`, { method: 'DELETE' });
        loadAll();
    };

    return (
        <div>
            <div className="admin-stats-grid">
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Leads Captured</div>
                    <div className="admin-stat-value">{leads.length}</div>
                </div>
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Case Studies</div>
                    <div className="admin-stat-value">{counts.caseStudies}</div>
                </div>
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Data Stories</div>
                    <div className="admin-stat-value">{counts.dataStories}</div>
                </div>
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Services &amp; FAQs</div>
                    <div className="admin-stat-value">{counts.services + counts.faqs}</div>
                </div>
            </div>

            <div className="admin-toolbar" style={{ marginBottom: '20px' }}>
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Inbound Leads</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Inquiries submitted via the Contact page.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <Link href="/admin/case-studies" className="btn-secondary">
                        Manage Case Studies <ArrowRight size={14} />
                    </Link>
                    <Link href="/admin/data-stories" className="btn-secondary">
                        Manage Data Stories <ArrowRight size={14} />
                    </Link>
                </div>
            </div>

            {loading ? (
                <div className="admin-stat-card">Loading leads...</div>
            ) : leads.length === 0 ? (
                <div className="admin-stat-card" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No leads captured yet. Submissions from <code>/contact</code> will appear here.
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '16px' }}>
                    {leads.map((lead) => (
                        <div key={lead.id} className="admin-stat-card" style={{ padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap', marginBottom: '12px' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                                        {lead.name} — <span style={{ color: 'var(--accent-text)' }}>{lead.organization}</span>
                                    </h3>
                                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                        {lead.email && (
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                                <Mail size={14} /> {lead.email}
                                            </span>
                                        )}
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                            <Building2 size={14} /> {lead.organizationType} &bull; {lead.projectType}
                                        </span>
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                            <Calendar size={14} /> Timeline: {lead.timeline}
                                        </span>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <select
                                        value={lead.status || 'new'}
                                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                                        className="admin-input"
                                        style={{ padding: '6px 10px', width: 'auto', fontSize: '0.85rem' }}
                                        aria-label="Lead status"
                                    >
                                        <option value="new">New</option>
                                        <option value="contacted">Contacted</option>
                                        <option value="archived">Archived</option>
                                    </select>
                                    <button
                                        type="button"
                                        onClick={() => deleteLead(lead.id)}
                                        className="btn-secondary"
                                        style={{ padding: '8px 10px', color: '#dc2626' }}
                                        aria-label="Delete lead"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>
                            <p style={{ fontSize: '0.93rem', color: 'var(--text-main)', whiteSpace: 'pre-wrap' }}>
                                {lead.message}
                            </p>
                            {lead.notifications && (
                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    <span className="ra-tag">
                                        Email: {lead.notifications.email?.sent ? `Sent (${lead.notifications.email.provider})` : 'Not configured'}
                                    </span>
                                    <span className="ra-tag">
                                        WhatsApp (Open-WA): {lead.notifications.whatsapp?.sent ? 'Sent' : 'Not configured'}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
