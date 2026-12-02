'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ResearchChart from './ResearchChart';

export default function WorkGallery({ studies }) {
    const [activeTag, setActiveTag] = useState('All');

    const allTags = ['All', ...Array.from(new Set(studies.flatMap((s) => s.tags || [])))];
    const filtered =
        activeTag === 'All'
            ? studies
            : studies.filter((s) => Array.isArray(s.tags) && s.tags.includes(activeTag));

    return (
        <div>
            {allTags.length > 1 && (
                <div className="projects-filters" role="tablist" aria-label="Filter case studies by tag" style={{ marginBottom: '28px' }}>
                    {allTags.map((tag) => (
                        <button
                            key={tag}
                            type="button"
                            onClick={() => setActiveTag(tag)}
                            className={`filter-btn ${activeTag === tag ? 'active' : ''}`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            )}

            {filtered.length === 0 ? (
                <div className="ra-card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    No case studies published for this filter yet.
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '28px' }}>
                    {filtered.map((study) => (
                        <article key={study.id} className="ra-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', alignItems: 'start' }}>
                            <div style={{ display: 'grid', gap: '12px' }}>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                                    <span className="ra-tag">{study.clientType}</span>
                                    {(study.tags || []).map((t) => (
                                        <span key={t} style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>#{t}</span>
                                    ))}
                                </div>
                                <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--ink)' }}>{study.title}</h2>
                                <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)' }}>
                                    <strong style={{ color: 'var(--ink)' }}>Problem:</strong> {study.problem}
                                </p>
                                <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)' }}>
                                    <strong style={{ color: 'var(--ink)' }}>Approach:</strong> {study.approach}
                                </p>
                                <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)' }}>
                                    <strong style={{ color: 'var(--ink)' }}>Results:</strong> {study.results}
                                </p>
                                {Array.isArray(study.deliverables) && study.deliverables.length > 0 && (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '6px' }}>
                                        {study.deliverables.map((d) => (
                                            <span key={d} className="project-tag">{d}</span>
                                        ))}
                                    </div>
                                )}
                                <div style={{ paddingTop: '8px' }}>
                                    <Link href="/contact?type=sample-report" style={{ color: 'var(--accent-text)', fontWeight: 600, fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                        Request a similar pipeline <ArrowRight size={15} />
                                    </Link>
                                </div>
                            </div>

                            <div>
                                <ResearchChart chart={study.chartPreview} image={study.charts} alt={study.title} />
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
