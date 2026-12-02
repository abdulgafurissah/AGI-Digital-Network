import React from 'react';

export const PIPELINE_STEPS = [
    {
        num: '01',
        title: 'Survey Design',
        desc: 'Structure questionnaires, skip logic, and variable naming so exports are analysis-ready from day one.',
        output: 'Clean XLSForm / schema',
    },
    {
        num: '02',
        title: 'Data Collection',
        desc: 'Connect directly to KoboToolbox, ODK, SurveyCTO, Google Forms, or CSV exports without retraining enumerators.',
        output: 'Automated data sync',
    },
    {
        num: '03',
        title: 'Automated Cleaning',
        desc: 'Deduplicate submissions, flag outliers, standardize open-ended fields, and strip PII automatically.',
        output: 'Auditable clean dataset',
    },
    {
        num: '04',
        title: 'Statistical Analysis',
        desc: 'Run reproducible cross-tabs, disaggregations by region or cohort, and wave-over-wave comparisons in code.',
        output: 'Verified summary tables',
    },
    {
        num: '05',
        title: 'Interactive Dashboard',
        desc: 'Publish live, filterable views so program leads and clients can explore indicators without waiting for slides.',
        output: 'Stakeholder web dashboard',
    },
    {
        num: '06',
        title: 'AI-Drafted Report',
        desc: 'Generate structured executive summaries and section drafts grounded strictly in your verified tables.',
        output: 'Review-ready report draft',
    },
    {
        num: '07',
        title: 'Ongoing Monitoring',
        desc: 'Track incoming waves, enumerator quality, and indicator shifts on a scheduled monthly or quarterly cadence.',
        output: 'Continuous M&E alerts',
    },
];

export default function PipelineSteps({ detailed = false }) {
    return (
        <div className="ra-pipeline-grid">
            {PIPELINE_STEPS.map((step) => (
                <article key={step.num} className="ra-step-card">
                    <span className="ra-step-num">Step {step.num}</span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ink)' }}>{step.title}</h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', flexGrow: 1 }}>{step.desc}</p>
                    {detailed && (
                        <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-light)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-text)' }}>
                            Output: {step.output}
                        </div>
                    )}
                </article>
            ))}
        </div>
    );
}
