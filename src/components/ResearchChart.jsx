import React from 'react';

export default function ResearchChart({ chart, image, alt }) {
    if (image) {
        return (
            <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border-light)', background: '#fff' }}>
                <img
                    src={image}
                    alt={alt || 'Research chart'}
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                />
            </div>
        );
    }

    if (!chart || !Array.isArray(chart.labels) || chart.labels.length === 0) {
        return null;
    }

    if (chart.type === 'comparison' && Array.isArray(chart.before) && Array.isArray(chart.after)) {
        const maxVal = Math.max(...chart.before, ...chart.after, 1);
        return (
            <div className="ra-card" style={{ padding: '20px', background: 'var(--bg-secondary)' }}>
                {chart.title && (
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>
                        {chart.title}
                    </div>
                )}
                <div style={{ display: 'grid', gap: '12px' }}>
                    {chart.labels.map((label, idx) => (
                        <div key={label} style={{ display: 'grid', gap: '4px' }}>
                            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink)' }}>{label}</div>
                            <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr 48px', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                <span>Manual</span>
                                <div className="ra-bar-track">
                                    <div className="ra-bar-fill" style={{ width: `${(chart.before[idx] / maxVal) * 100}%`, background: '#94a3b8' }} />
                                </div>
                                <span>{chart.before[idx]} {chart.unit || ''}</span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr 48px', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--accent-text)', fontWeight: 600 }}>
                                <span>Automated</span>
                                <div className="ra-bar-track">
                                    <div className="ra-bar-fill" style={{ width: `${(chart.after[idx] / maxVal) * 100}%` }} />
                                </div>
                                <span>{chart.after[idx]} {chart.unit || ''}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const values = Array.isArray(chart.values) ? chart.values : [];
    const maxVal = Math.max(...values, 1);

    return (
        <div className="ra-card" style={{ padding: '20px', background: 'var(--bg-secondary)' }}>
            {chart.title && (
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>
                    {chart.title}
                </div>
            )}
            <div style={{ display: 'grid', gap: '10px' }}>
                {chart.labels.map((label, idx) => {
                    const val = values[idx] ?? 0;
                    const pct = Math.max(4, Math.round((val / maxVal) * 100));
                    return (
                        <div key={label} className="ra-bar-row">
                            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{label}</span>
                            <div className="ra-bar-track">
                                <div className="ra-bar-fill" style={{ width: `${pct}%` }} />
                            </div>
                            <span style={{ textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600 }}>
                                {val}{chart.unit ? ` ${chart.unit}` : ''}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
