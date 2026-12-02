import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
    title: 'About | AGI Network — AI Research Automation',
    description: 'About AGI Network: building practical research automation pipelines for NGOs, research firms, and consultancies in Ghana and internationally.',
};

export default function AboutPage() {
    const tools = [
        'KoboToolbox & ODK',
        'SurveyCTO & Google Forms',
        'Python (pandas, statsmodels)',
        'PostgreSQL & Automated ETL',
        'Interactive Web Dashboards',
        'Structured LLM Drafting Workflows',
    ];

    return (
        <main>
            <header className="ra-page-header">
                <div className="container">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        About
                    </span>
                    <h1>Practical research automation, built for real fieldwork</h1>
                    <p>
                        We help NGOs, market research firms, and consultancies in Ghana and internationally turn survey data into clear, verified reports without weeks of manual spreadsheet work.
                    </p>
                </div>
            </header>

            <section className="ra-section">
                <div className="container ra-grid-2" style={{ alignItems: 'start' }}>
                    <div className="ra-card">
                        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '12px' }}>Why AGI Network</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '14px' }}>
                            Based in Accra and working with teams internationally, AGI Network bridges field data collection and executive decision-making through clean, repeatable software pipelines.
                        </p>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Instead of selling generic AI hype, AGI Network focuses on the unglamorous middle of research operations: cleaning messy exports, validating skip logic, generating reliable cross-tabs, and producing clear first-draft reports that analysts can trust and refine.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '20px' }}>
                        <div className="ra-card">
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>Approach</h2>
                            <ul style={{ display: 'grid', gap: '8px', color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                                <li>&bull; <strong>Deterministic first:</strong> numbers are computed in code before any AI text is drafted.</li>
                                <li>&bull; <strong>Zero disruption to field teams:</strong> keep your existing survey tools.</li>
                                <li>&bull; <strong>Plain-English outputs:</strong> built for busy program leads, donors, and clients.</li>
                            </ul>
                        </div>

                        <div className="ra-card">
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '12px' }}>Tools &amp; Stack</h2>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {tools.map((tool) => (
                                    <span key={tool} className="ra-tag">{tool}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container" style={{ marginTop: '48px' }}>
                    <div className="ra-cta-banner">
                        <div>
                            <h2>Want to test this on one of your own surveys?</h2>
                            <p>Book a free sample report walkthrough and see how your existing questionnaire maps into an automated pipeline.</p>
                        </div>
                        <Link href="/contact?type=sample-report" className="btn-primary btn-go" style={{ background: '#0F766E' }}>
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
