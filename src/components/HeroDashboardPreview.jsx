import React from 'react';
import { CheckCircle2, FileText, BarChart3, ShieldCheck } from 'lucide-react';

export default function HeroDashboardPreview() {
    const stages = [
        { label: 'Schema & Cleaning', status: 'Validated', pct: 100 },
        { label: 'Cross-Tabulation', status: 'Computed', pct: 100 },
        { label: 'Dashboard Sync', status: 'Live', pct: 100 },
        { label: 'AI Narrative Draft', status: 'Ready for Review', pct: 92 },
    ];

    return (
        <div className="ra-dashboard-preview" aria-label="Sample automated research pipeline output preview">
            <div className="ra-dash-topbar">
                <span style={{ fontWeight: 700, color: 'var(--ink)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <BarChart3 size={16} color="#0F766E" /> Research Pipeline Console (Sample View)
                </span>
                <span className="ra-tag">Survey &rarr; Story</span>
            </div>

            <div className="ra-dash-kpis">
                <div className="ra-dash-kpi">
                    <span>Input Format</span>
                    <strong>Kobo / ODK / CSV</strong>
                </div>
                <div className="ra-dash-kpi">
                    <span>Verification</span>
                    <strong>Deterministic</strong>
                </div>
                <div className="ra-dash-kpi">
                    <span>Deliverable</span>
                    <strong>Dashboard + Brief</strong>
                </div>
            </div>

            <div style={{ display: 'grid', gap: '11px', marginBottom: '18px' }}>
                {stages.map((st) => (
                    <div key={st.label} className="ra-bar-row" style={{ gridTemplateColumns: '140px 1fr 110px' }}>
                        <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{st.label}</span>
                        <div className="ra-bar-track">
                            <div className="ra-bar-fill" style={{ width: `${st.pct}%` }} />
                        </div>
                        <span style={{ textAlign: 'right', color: 'var(--accent-text)', fontWeight: 600, fontSize: '0.76rem' }}>
                            {st.status}
                        </span>
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '12px', borderTop: '1px solid var(--border-light)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <ShieldCheck size={15} color="#0F766E" /> PII stripped before drafting
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <FileText size={15} color="#0F766E" /> Numbers locked to tables
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <CheckCircle2 size={15} color="#0F766E" /> Human sign-off ready
                </span>
            </div>
        </div>
    );
}
