'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileSpreadsheet, Sparkles, CheckCircle2 } from 'lucide-react';

const TABS = [
    {
        id: 'raw',
        label: '01. Raw Survey',
        badge: 'Kobo / ODK / CSV',
        title: 'Messy field export',
        rows: [
            { k: 'Submission #412', v: 'Region: "accra / GA" • Duplicate ID' },
            { k: 'Submission #413', v: 'Age: 999 (Outlier) • Missing skip logic' },
            { k: 'Submission #414', v: 'PII: Phone + GPS coordinates attached' },
        ],
        note: 'Typically takes days of manual Excel cleanup.',
    },
    {
        id: 'clean',
        label: '02. Clean & Verified',
        badge: 'Automated Script',
        title: 'Analysis-ready tables',
        bars: [
            { label: 'Greater Accra', pct: 84, val: '84%' },
            { label: 'Ashanti', pct: 71, val: '71%' },
            { label: 'Northern', pct: 63, val: '63%' },
        ],
        note: 'PII stripped. Outliers flagged. Cross-tabs computed in code.',
    },
    {
        id: 'story',
        label: '03. Drafted Story',
        badge: 'AI + Human Review',
        title: 'Executive brief ready',
        excerpt:
            '“Across 1,240 validated responses, service satisfaction rose in Greater Accra (84%) while Northern cohorts flagged transport delays as the primary barrier...”',
        note: 'Every number locked to verified summary tables.',
    },
];

export default function HeroPipelinePreview() {
    const [active, setActive] = useState('clean');
    const current = TABS.find((t) => t.id === active) || TABS[1];

    return (
        <div className="min-preview">
            <div className="min-preview-tabs" role="tablist" aria-label="Pipeline stage preview">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active === tab.id}
                        onClick={() => setActive(tab.id)}
                        className={`min-preview-tab ${active === tab.id ? 'active' : ''}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="min-preview-body">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        <div className="min-preview-head">
                            <span className="min-preview-title">{current.title}</span>
                            <span className="ra-tag">{current.badge}</span>
                        </div>

                        {current.rows && (
                            <div className="min-preview-list">
                                {current.rows.map((r) => (
                                    <div key={r.k} className="min-preview-row">
                                        <FileSpreadsheet size={15} color="#64748b" />
                                        <span><strong>{r.k}:</strong> {r.v}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {current.bars && (
                            <div style={{ display: 'grid', gap: '12px', margin: '18px 0' }}>
                                {current.bars.map((b) => (
                                    <div key={b.label} className="ra-bar-row" style={{ gridTemplateColumns: '110px 1fr 44px' }}>
                                        <span style={{ fontWeight: 500, color: 'var(--ink)' }}>{b.label}</span>
                                        <div className="ra-bar-track">
                                            <motion.div
                                                className="ra-bar-fill"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${b.pct}%` }}
                                                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                                            />
                                        </div>
                                        <span style={{ textAlign: 'right', fontWeight: 600, color: 'var(--accent-text)' }}>{b.val}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {current.excerpt && (
                            <blockquote className="min-preview-quote">
                                <Sparkles size={15} color="#0F766E" style={{ flexShrink: 0, marginTop: '3px' }} />
                                <span>{current.excerpt}</span>
                            </blockquote>
                        )}

                        <div className="min-preview-foot">
                            <CheckCircle2 size={14} color="#0F766E" />
                            <span>{current.note}</span>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
