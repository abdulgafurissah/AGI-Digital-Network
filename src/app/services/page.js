import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getServices } from '@/lib/researchData';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Services | AGI Network — Research Automation',
    description: 'Pilot, Pipeline Build, and Retainer services for survey automation, M&E data automation, dashboards, and AI-drafted research reports.',
};

export default async function ServicesPage() {
    const services = await getServices();

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: services.map((s, idx) => ({
            '@type': 'Service',
            position: idx + 1,
            name: s.title,
            description: s.tagline,
            provider: { '@type': 'Organization', name: 'AGI Network' },
        })),
    };

    return (
        <main>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <header className="ra-page-header">
                <div className="container">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        Services
                    </span>
                    <h1>Three ways to automate your research workflow</h1>
                    <p>
                        Start with a single-survey Pilot, build a custom recurring pipeline, or partner on a monthly monitoring and reporting retainer.
                    </p>
                </div>
            </header>

            <section className="ra-section">
                <div className="container">
                    <div className="ra-grid-3">
                        {services.map((svc) => (
                            <article key={svc.id} className="ra-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div>
                                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px' }}>
                                        {svc.title}
                                    </h2>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>{svc.tagline}</p>
                                </div>

                                <div style={{ padding: '12px 14px', background: 'var(--bg-secondary)', borderRadius: '10px', fontSize: '0.88rem' }}>
                                    <strong style={{ display: 'block', color: 'var(--ink)', marginBottom: '4px' }}>Who it is for</strong>
                                    <span style={{ color: 'var(--text-muted)' }}>{svc.audience}</span>
                                </div>

                                {svc.timeline && (
                                    <div style={{ fontSize: '0.85rem', color: 'var(--accent-text)', fontWeight: 600 }}>
                                        Timeline: {svc.timeline}
                                    </div>
                                )}

                                <div style={{ flexGrow: 1 }}>
                                    <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--ink)', marginBottom: '10px' }}>
                                        What&rsquo;s included
                                    </strong>
                                    <ul style={{ display: 'grid', gap: '8px' }}>
                                        {(svc.included || []).map((item) => (
                                            <li key={item} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                                <Check size={16} color="#0F766E" style={{ flexShrink: 0, marginTop: '3px' }} />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link href={`/contact?type=${encodeURIComponent(svc.slug || svc.title)}`} className="btn-primary btn-go" style={{ justifyContent: 'center' }}>
                                    {svc.ctaLabel || 'Request a quote'}
                                    <span className="go-arrow" aria-hidden="true">
                                        <ArrowRight size={15} />
                                    </span>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
