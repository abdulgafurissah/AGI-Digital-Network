import React from 'react';
import { getCaseStudies } from '@/lib/researchData';
import WorkGallery from '@/components/WorkGallery';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Work & Case Studies | AGI Network — Research Automation',
    description: 'Case studies and system demos showing automated survey cleaning, M&E dashboards, and AI-drafted research reports.',
};

export default async function WorkPage() {
    const studies = (await getCaseStudies()).filter((s) => s.published !== false);

    return (
        <main>
            <header className="ra-page-header">
                <div className="container">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        Work &amp; Case Studies
                    </span>
                    <h1>Research automation in practice</h1>
                    <p>
                        Examples of survey-to-report pipelines, M&amp;E data workflows, and stakeholder dashboards. Editable directly from the admin CMS.
                    </p>
                </div>
            </header>

            <section className="ra-section">
                <div className="container">
                    <WorkGallery studies={studies} />
                </div>
            </section>
        </main>
    );
}
