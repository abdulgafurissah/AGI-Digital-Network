import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, ShieldCheck, CheckCircle2, FileSpreadsheet, ChevronDown } from 'lucide-react';
import HeroDashboardPreview from '@/components/HeroDashboardPreview';
import PipelineSteps from '@/components/PipelineSteps';
import ResearchChart from '@/components/ResearchChart';
import { getCaseStudies, getDataStories, getFaqs } from '@/lib/researchData';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'AGI Network | AI Research Automation — From Survey to Story in Days',
    description:
        'Automated research systems—survey design, data collection, cleaning, analysis, dashboards, and AI-drafted reports—for NGOs, research firms, and consultancies in Ghana and internationally.',
};

export default async function HomePage() {
    const [allCaseStudies, allStories, faqs] = await Promise.all([
        getCaseStudies(),
        getDataStories(),
        getFaqs(),
    ]);

    const publishedStudies = allCaseStudies.filter((c) => c.published !== false);
    const featuredStudies = (publishedStudies.filter((c) => c.featured).length > 0
        ? publishedStudies.filter((c) => c.featured)
        : publishedStudies
    ).slice(0, 2);

    const publishedStories = allStories.filter((s) => s.published !== false);
    const featuredStories = (publishedStories.filter((s) => s.featured).length > 0
        ? publishedStories.filter((s) => s.featured)
        : publishedStories
    ).slice(0, 2);

    return (
        <main>
            {/* 1. HERO */}
            <section className="hero-section" style={{ paddingBottom: '72px' }}>
                <div className="container hero-container">
                    <div className="hero-content">
                        <div className="badge">
                            <span className="badge-text">AI Research Automation &bull; Ghana &amp; International</span>
                        </div>

                        <h1 className="hero-title" style={{ fontSize: 'clamp(2.3rem, 4.5vw, 3.6rem)' }}>
                            From survey to story in <span className="serif-italic">days, not weeks.</span>
                        </h1>

                        <p className="hero-description">
                            I build automated research systems—from survey design and data cleaning to live dashboards and AI-drafted reports—for NGOs, research firms, and consultancies.
                        </p>

                        <div className="hero-buttons">
                            <Link href="/contact?type=sample-report" className="btn-primary btn-go">
                                Book a Free Sample Report
                                <span className="go-arrow" aria-hidden="true">
                                    <ArrowRight size={16} />
                                </span>
                            </Link>
                            <Link href="/how-it-works" className="btn-secondary">
                                See How It Works
                            </Link>
                        </div>
                    </div>

                    <div className="hero-visual" style={{ minHeight: 'auto' }}>
                        <HeroDashboardPreview />
                    </div>
                </div>
            </section>

            {/* 2. THE PROBLEM */}
            <section className="ra-section-alt">
                <div className="container">
                    <div className="section-header" style={{ maxWidth: '720px', marginBottom: '36px' }}>
                        <span className="kicker">
                            <span className="kicker-dot" aria-hidden="true"></span>
                            The Bottleneck
                        </span>
                        <h2 className="section-title">Fieldwork finishes on time. Reporting gets stuck.</h2>
                        <p className="section-subtitle" style={{ margin: 0 }}>
                            Most research teams do not have a data collection problem—they have a post-collection workflow problem.
                        </p>
                    </div>

                    <div className="ra-grid-3">
                        <div className="ra-card">
                            <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>Manual Spreadsheet Cleaning</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                                Analysts spend days fixing inconsistent labels, duplicate submissions, and broken skip logic before a single chart is built.
                            </p>
                        </div>
                        <div className="ra-card">
                            <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>Delayed Stakeholder Decisions</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                                By the time cross-tabs and slide decks reach program leads or donors, the window to adjust field operations has already closed.
                            </p>
                        </div>
                        <div className="ra-card">
                            <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>Repeated Copy-Paste Errors</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                                Every late data correction forces teams to manually re-export tables, update charts, and rewrite narrative sections by hand.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. THE 7-STEP PIPELINE */}
            <section className="ra-section">
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
                        <div>
                            <span className="kicker">
                                <span className="kicker-dot" aria-hidden="true"></span>
                                The 7-Step Pipeline
                            </span>
                            <h2 className="section-title">One connected workflow from questionnaire to report</h2>
                        </div>
                        <Link href="/how-it-works" className="btn-secondary">
                            Explore Full Pipeline <ArrowRight size={15} />
                        </Link>
                    </div>

                    <PipelineSteps />
                </div>
            </section>

            {/* 4. OUTCOMES */}
            <section className="ra-section-alt">
                <div className="container">
                    <div className="section-header" style={{ maxWidth: '680px', marginBottom: '36px' }}>
                        <span className="kicker">
                            <span className="kicker-dot" aria-hidden="true"></span>
                            Outcomes
                        </span>
                        <h2 className="section-title">Built for accuracy, speed, and human sign-off</h2>
                    </div>

                    <div className="ra-grid-3">
                        <div className="ra-card">
                            <Clock size={24} color="#0F766E" style={{ marginBottom: '12px' }} />
                            <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>Reports in days, not weeks</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                                Reusable cleaning and analysis scripts run as soon as field data arrives, cutting out repetitive spreadsheet preparation.
                            </p>
                        </div>
                        <div className="ra-card">
                            <ShieldCheck size={24} color="#0F766E" style={{ marginBottom: '12px' }} />
                            <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>Verified numbers, zero guesswork</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                                Calculations happen deterministically in code before AI drafts the narrative—so every figure traces back to a verified table.
                            </p>
                        </div>
                        <div className="ra-card">
                            <CheckCircle2 size={24} color="#0F766E" style={{ marginBottom: '12px' }} />
                            <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '8px' }}>Works with your current tools</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.93rem' }}>
                                Integrates with KoboToolbox, ODK, SurveyCTO, Google Forms, and Excel/CSV without forcing field teams to learn new software.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. FEATURED CASE STUDIES */}
            <section className="ra-section">
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
                        <div>
                            <span className="kicker">
                                <span className="kicker-dot" aria-hidden="true"></span>
                                Work &amp; Case Studies
                            </span>
                            <h2 className="section-title">Applied Research Systems</h2>
                        </div>
                        <Link href="/work" className="btn-secondary">
                            View All Work <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="ra-grid-2">
                        {featuredStudies.map((study) => (
                            <article key={study.id} className="ra-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                    <span className="ra-tag">{study.clientType}</span>
                                    <FileSpreadsheet size={18} color="#475569" />
                                </div>
                                <h3 style={{ fontSize: '1.22rem', fontWeight: 700, color: 'var(--ink)' }}>{study.title}</h3>
                                <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)' }}>
                                    <strong style={{ color: 'var(--ink)' }}>Problem:</strong> {study.problem}
                                </p>
                                <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)' }}>
                                    <strong style={{ color: 'var(--ink)' }}>Results:</strong> {study.results}
                                </p>
                                <ResearchChart chart={study.chartPreview} image={study.charts} alt={study.title} />
                                <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                                    <Link href="/work" style={{ color: 'var(--accent-text)', fontWeight: 600, fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                        Read case study <ArrowRight size={15} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. FEATURED DATA STORIES */}
            <section className="ra-section-alt">
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
                        <div>
                            <span className="kicker">
                                <span className="kicker-dot" aria-hidden="true"></span>
                                Insights &amp; Data Stories
                            </span>
                            <h2 className="section-title">Chart + Insight + &ldquo;So What?&rdquo;</h2>
                        </div>
                        <Link href="/insights" className="btn-secondary">
                            All Insights <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="ra-grid-2">
                        {featuredStories.map((story) => (
                            <article key={story.id} className="ra-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                    {story.publishedDate} &bull; Source: {story.dataSource}
                                </div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)' }}>{story.title}</h3>
                                <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)' }}>{story.summary}</p>
                                <ResearchChart chart={story.chart} image={story.chartImage} alt={story.title} />
                                {story.soWhat && (
                                    <div style={{ padding: '12px 14px', background: 'rgba(15, 118, 110, 0.07)', borderRadius: '10px', fontSize: '0.9rem' }}>
                                        <strong style={{ color: 'var(--accent-text)' }}>So what?</strong> {story.soWhat}
                                    </div>
                                )}
                                <Link href="/insights" style={{ color: 'var(--accent-text)', fontWeight: 600, fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                    Read full data story <ArrowRight size={15} />
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. FAQ */}
            <section className="ra-section">
                <div className="container" style={{ maxWidth: '860px' }}>
                    <div className="section-header text-center" style={{ marginBottom: '36px' }}>
                        <span className="kicker">
                            <span className="kicker-dot" aria-hidden="true"></span>
                            FAQ
                        </span>
                        <h2 className="section-title">Common Questions</h2>
                    </div>

                    <div style={{ display: 'grid', gap: '14px' }}>
                        {faqs.map((faq) => (
                            <details key={faq.id} className="ra-faq-item">
                                <summary>
                                    <span>{faq.question}</span>
                                    <ChevronDown size={18} aria-hidden="true" />
                                </summary>
                                <p>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. FINAL CTA */}
            <section className="ra-section" style={{ paddingTop: '16px' }}>
                <div className="container">
                    <div className="ra-cta-banner">
                        <div>
                            <h2>See what your own survey looks like automated.</h2>
                            <p>
                                Share a sample questionnaire or anonymized export and I will walk you through a working sample dashboard and draft brief.
                            </p>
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
