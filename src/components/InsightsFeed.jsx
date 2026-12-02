'use client';

import React, { useState } from 'react';
import ResearchChart from './ResearchChart';

export default function InsightsFeed({ stories }) {
    const [activeTag, setActiveTag] = useState('All');

    const allTags = ['All', ...Array.from(new Set(stories.flatMap((s) => s.tags || [])))];
    const filtered =
        activeTag === 'All'
            ? stories
            : stories.filter((s) => Array.isArray(s.tags) && s.tags.includes(activeTag));

    return (
        <div>
            {allTags.length > 1 && (
                <div className="projects-filters" role="tablist" aria-label="Filter data stories by tag" style={{ marginBottom: '28px' }}>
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
                    No data stories published for this tag yet.
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '28px' }}>
                    {filtered.map((story) => (
                        <article key={story.id} className="ra-card" style={{ display: 'grid', gap: '18px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                                <span>{story.publishedDate} &bull; Source: {story.dataSource}</span>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {(story.tags || []).map((t) => (
                                        <span key={t} className="ra-tag">{t}</span>
                                    ))}
                                </div>
                            </div>

                            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--ink)' }}>{story.title}</h2>
                            <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{story.summary}</p>

                            <ResearchChart chart={story.chart} image={story.chartImage} alt={story.title} />

                            <div style={{ fontSize: '0.96rem', color: 'var(--text-main)', whiteSpace: 'pre-line', lineHeight: 1.75 }}>
                                {story.body}
                            </div>

                            {story.soWhat && (
                                <div style={{ padding: '14px 18px', background: 'rgba(15, 118, 110, 0.08)', borderLeft: '4px solid #0F766E', borderRadius: '8px', fontSize: '0.94rem' }}>
                                    <strong style={{ color: 'var(--accent-text)', display: 'block', marginBottom: '4px' }}>So what?</strong>
                                    <span>{story.soWhat}</span>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
