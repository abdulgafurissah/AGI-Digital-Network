import React from 'react';
import { getDataStories } from '@/lib/researchData';
import InsightsFeed from '@/components/InsightsFeed';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Insights & Data Stories | AGI Network',
    description: 'Data stories combining charts, concise analysis, and practical takeaways on survey automation, M&E, and market research.',
};

export default async function InsightsPage() {
    const stories = (await getDataStories()).filter((s) => s.published !== false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'AGI Network Insights',
        blogPost: stories.map((s) => ({
            '@type': 'Article',
            headline: s.title,
            description: s.summary,
            datePublished: s.publishedDate,
            author: { '@type': 'Organization', name: 'AGI Network' },
        })),
    };

    return (
        <main>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <header className="ra-page-header">
                <div className="container">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        Insights
                    </span>
                    <h1>Data Stories</h1>
                    <p>
                        Short, evidence-led notes—each built around a chart, the key finding, and what it means for research teams.
                    </p>
                </div>
            </header>

            <section className="ra-section">
                <div className="container">
                    <InsightsFeed stories={stories} />
                </div>
            </section>
        </main>
    );
}
