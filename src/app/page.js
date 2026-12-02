import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroPipelinePreview from '@/components/HeroPipelinePreview';
import InteractivePipeline from '@/components/InteractivePipeline';
import ResearchChart from '@/components/ResearchChart';
import MinimalFaq from '@/components/MinimalFaq';
import AnimatedDataOrb from '@/components/AnimatedDataOrb';
import Reveal from '@/components/Reveal';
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
            {/* 1. HERO — Calm, spacious, interactive */}
            <section className="min-hero">
                <div className="container min-hero-grid">
                    <div>
                        <AnimatedDataOrb />
                        <h1 className="min-hero-title" style={{ fontWeight: 800, letterSpacing: '-0.03em' }}>
                            Research <span style={{ color: 'var(--accent-text)', fontWeight: 400 }}>|</span> AI <span style={{ color: 'var(--accent-text)', fontWeight: 400 }}>|</span> Automation
                        </h1>
                        <p className="min-hero-sub">
                            We build automated research systems—from survey design and data cleaning to live dashboards and AI-drafted reports—for NGOs, research firms, and consultancies.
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

                    <HeroPipelinePreview />
                </div>
            </section>

            {/* 2. THE PROBLEM — Minimalist editorial 3-column */}
            <section className="min-section">
                <Reveal className="container">
                    <span className="min-kicker">The Bottleneck</span>
                    <h2 className="min-heading">Fieldwork finishes on time. Reporting gets stuck.</h2>
                    <p className="min-lead">
                        Most research teams do not have a data collection problem—they lose weeks in manual spreadsheet handoffs.
                    </p>

                    <div className="min-3col-editorial">
                        <div className="min-editorial-item">
                            <h3>Manual Cleaning</h3>
                            <p>Analysts spend days fixing inconsistent labels, duplicate IDs, and broken skip logic before a single chart is built.</p>
                        </div>
                        <div className="min-editorial-item">
                            <h3>Delayed Decisions</h3>
                            <p>By the time cross-tabs and slide decks reach program leads or donors, the window to act on findings has narrowed.</p>
                        </div>
                        <div className="min-editorial-item">
                            <h3>Repeated Rework</h3>
                            <p>Every late field correction forces teams to re-export tables, rebuild charts, and rewrite narrative sections by hand.</p>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* 3. INTERACTIVE 7-STEP PIPELINE */}
            <section className="min-section">
                <Reveal className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
                        <div>
                            <span className="min-kicker">The 7-Step Pipeline</span>
                            <h2 className="min-heading">One connected flow from questionnaire to report.</h2>
                        </div>
                        <Link href="/how-it-works" className="btn-secondary">
                            Full Walkthrough <ArrowRight size={15} />
                        </Link>
                    </div>

                    <InteractivePipeline />
                </Reveal>
            </section>

            {/* 4. OUTCOMES — Clean typographic contrast */}
            <section className="min-section">
                <Reveal className="container">
                    <span className="min-kicker">Outcomes</span>
                    <h2 className="min-heading">Built for speed, auditability, and human sign-off.</h2>

                    <div className="min-3col-editorial">
                        <div className="min-editorial-item">
                            <h3>Days, not weeks</h3>
                            <p>Reusable cleaning and cross-tab scripts run as soon as field data arrives, removing repetitive spreadsheet prep.</p>
                        </div>
                        <div className="min-editorial-item">
                            <h3>Verified numbers</h3>
                            <p>Every statistic is computed deterministically in code before AI drafts the narrative—zero invented figures.</p>
                        </div>
                        <div className="min-editorial-item">
                            <h3>Your existing tools</h3>
                            <p>Connects directly to KoboToolbox, ODK, SurveyCTO, Google Forms, and CSV exports without retraining field staff.</p>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* 5. FEATURED WORK — Editorial rows */}
            <section className="min-section">
                <Reveal className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
                        <div>
                            <span className="min-kicker">Work</span>
                            <h2 className="min-heading">Applied research systems.</h2>
                        </div>
                        <Link href="/work" className="btn-secondary">
                            All Case Studies <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="min-work-list">
                        {featuredStudies.map((study) => (
                            <article key={study.id} className="min-work-row">
                                <div style={{ display: 'grid', gap: '12px' }}>
                                    <div>
                                        <span className="ra-tag">{study.clientType}</span>
                                    </div>
                                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--ink)' }}>{study.title}</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{study.problem}</p>
                                    <p style={{ color: 'var(--ink)', fontSize: '0.94rem' }}>
                                        <strong>Outcome:</strong> {study.results}
                                    </p>
                                    <div style={{ paddingTop: '4px' }}>
                                        <Link href="/work" style={{ color: 'var(--accent-text)', fontWeight: 600, fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                            Explore case study <ArrowRight size={15} />
                                        </Link>
                                    </div>
                                </div>
                                <ResearchChart chart={study.chartPreview} image={study.charts} alt={study.title} />
                            </article>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* 6. FEATURED DATA STORIES */}
            <section className="min-section">
                <Reveal className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
                        <div>
                            <span className="min-kicker">Insights</span>
                            <h2 className="min-heading">Data stories: chart, insight, and &ldquo;so what?&rdquo;</h2>
                        </div>
                        <Link href="/insights" className="btn-secondary">
                            All Insights <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="min-work-list">
                        {featuredStories.map((story) => (
                            <article key={story.id} className="min-work-row">
                                <div style={{ display: 'grid', gap: '12px' }}>
                                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                        {story.publishedDate} &bull; {story.dataSource}
                                    </span>
                                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--ink)' }}>{story.title}</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{story.summary}</p>
                                    {story.soWhat && (
                                        <p style={{ fontSize: '0.93rem', color: 'var(--ink)' }}>
                                            <strong style={{ color: 'var(--accent-text)' }}>So what?</strong> {story.soWhat}
                                        </p>
                                    )}
                                    <div style={{ paddingTop: '4px' }}>
                                        <Link href="/insights" style={{ color: 'var(--accent-text)', fontWeight: 600, fontSize: '0.92rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                            Read story <ArrowRight size={15} />
                                        </Link>
                                    </div>
                                </div>
                                <ResearchChart chart={story.chart} image={story.chartImage} alt={story.title} />
                            </article>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* 7. FAQ — Clean hairline accordion */}
            <section className="min-section">
                <div className="container" style={{ maxWidth: '820px' }}>
                    <span className="min-kicker">FAQ</span>
                    <h2 className="min-heading">Common questions.</h2>
                    <MinimalFaq faqs={faqs} />
                </div>
            </section>

            {/* 8. FINAL CTA */}
            <section className="min-section" style={{ paddingBottom: '120px' }}>
                <div className="container">
                    <div className="ra-cta-banner">
                        <div>
                            <h2>See your own survey automated.</h2>
                            <p>
                                Share a sample questionnaire or anonymized export and we will walk you through a working sample dashboard and draft brief.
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
