import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Users, GitBranch } from 'lucide-react';
import PipelineSteps from '@/components/PipelineSteps';

export const metadata = {
    title: 'How It Works | AGI Network — 7-Step Research Automation Pipeline',
    description: 'See how AGI Network automates survey design, data collection, cleaning, statistical analysis, dashboards, AI-drafted reports, and ongoing monitoring.',
};

export default function HowItWorksPage() {
    return (
        <main>
            <header className="ra-page-header">
                <div className="container">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        How It Works
                    </span>
                    <h1>From raw survey export to verified report in seven steps</h1>
                    <p>
                        Every calculation is deterministic and auditable. AI is used strictly for structured drafting and synthesis—never to invent numbers.
                    </p>
                </div>
            </header>

            <section className="ra-section">
                <div className="container">
                    <PipelineSteps detailed />
                </div>
            </section>

            <section className="ra-section-alt">
                <div className="container">
                    <div className="section-header" style={{ maxWidth: '680px', marginBottom: '32px' }}>
                        <h2 className="section-title">Built-in quality and governance</h2>
                        <p className="section-subtitle" style={{ margin: 0 }}>
                            Automation should make your research more rigorous, not less transparent.
                        </p>
                    </div>

                    <div className="ra-grid-3">
                        <div className="ra-card">
                            <ShieldCheck size={24} color="#0F766E" style={{ marginBottom: '10px' }} />
                            <h3 style={{ fontWeight: 700, marginBottom: '6px' }}>PII Protection</h3>
                            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                                Names, phone numbers, and GPS coordinates are removed or hashed during automated cleaning before analysis or drafting.
                            </p>
                        </div>
                        <div className="ra-card">
                            <GitBranch size={24} color="#0F766E" style={{ marginBottom: '10px' }} />
                            <h3 style={{ fontWeight: 700, marginBottom: '6px' }}>Reproducible Code</h3>
                            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                                Every cleaning rule, weight, and cross-tab lives in versioned scripts—so if a field correction arrives, the whole report updates cleanly.
                            </p>
                        </div>
                        <div className="ra-card">
                            <Users size={24} color="#0F766E" style={{ marginBottom: '10px' }} />
                            <h3 style={{ fontWeight: 700, marginBottom: '6px' }}>Human-in-the-Loop</h3>
                            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                                Your researchers review the dashboard and draft narrative, add field context, and approve the final report before publication.
                            </p>
                        </div>
                    </div>

                    <div style={{ marginTop: '40px', textAlign: 'center' }}>
                        <Link href="/contact?type=sample-report" className="btn-primary btn-go">
                            Book a Free Sample Report
                            <span className="go-arrow" aria-hidden="true">
                                <ArrowRight size={16} />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
