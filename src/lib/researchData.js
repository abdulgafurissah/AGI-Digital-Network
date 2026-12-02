import {
    listCollection,
    saveCollectionItem,
    deleteCollectionItem,
} from './contentStore';

export const SEED_SERVICES = [
    {
        id: 1,
        slug: 'pilot',
        title: 'Pilot — One Survey Automated End to End',
        tagline: 'Prove the workflow on a single baseline, endline, or market survey before scaling.',
        audience: 'NGOs, M&E teams, and consultancies with an upcoming survey who want faster turnaround without changing their entire stack.',
        timeline: 'Typically 5–10 business days after data collection',
        included: [
            'Survey logic & schema audit (KoboToolbox, ODK, Google Forms, or SurveyCTO)',
            'Automated data cleaning, deduplication, and validation rules',
            'Statistical summary & cross-tabulation scripts',
            'Interactive stakeholder dashboard (filtered by region, cohort, or indicator)',
            'AI-drafted narrative report ready for human review and sign-off',
        ],
        ctaLabel: 'Request a quote',
        sortOrder: 1,
    },
    {
        id: 2,
        slug: 'pipeline-build',
        title: 'Pipeline Build — Custom Recurring Research System',
        tagline: 'A reusable, documented automation pipeline built around your organization’s recurring surveys.',
        audience: 'Research firms, multi-program NGOs, and advisory teams running quarterly or multi-country studies.',
        timeline: 'Scoped per workflow',
        included: [
            'End-to-end architecture from survey design to final report templates',
            'Automated ingestion from field tools, CSVs, and spreadsheets',
            'Custom cleaning, weighting, and anomaly-flagging rules',
            'Branded live dashboard with role-ready exports',
            'Structured AI report drafting grounded strictly in verified tables',
            'Team handover, documentation, and walkthrough session',
        ],
        ctaLabel: 'Request a quote',
        sortOrder: 2,
    },
    {
        id: 3,
        slug: 'retainer',
        title: 'Retainer — Monthly Monitoring & Reporting',
        tagline: 'Ongoing pipeline maintenance, data quality monitoring, and scheduled reporting.',
        audience: 'Organizations running continuous M&E, tracking studies, or donor-funded programs with monthly/quarterly reporting.',
        timeline: 'Monthly ongoing partnership',
        included: [
            'Continuous data-quality checks and field enumerator anomaly alerts',
            'Monthly or quarterly dashboard refreshes and indicator tracking',
            'AI-assisted draft briefs and donor/executive summaries',
            'Schema updates as questionnaires evolve across waves',
            'Priority support for ad-hoc cuts and deep-dive questions',
        ],
        ctaLabel: 'Request a quote',
        sortOrder: 3,
    },
];

export const SEED_FAQS = [
    {
        id: 1,
        category: 'Process',
        question: 'Do we need to replace KoboToolbox, ODK, or SurveyCTO?',
        answer: 'No. We connect directly to the data collection tools your enumerators already use—including KoboToolbox, ODK, SurveyCTO, Google Forms, and Excel/CSV exports—so your field team does not need to retrain.',
        sortOrder: 1,
    },
    {
        id: 2,
        category: 'Accuracy & AI',
        question: 'How do you prevent AI from hallucinating numbers in reports?',
        answer: 'Every statistic, percentage, and comparison is computed deterministically in code first. The language model only drafts narrative around verified summary tables and never invents figures.',
        sortOrder: 2,
    },
    {
        id: 3,
        category: 'Security',
        question: 'How is sensitive respondent or beneficiary data handled?',
        answer: 'Personally identifiable information (PII) is stripped or hashed during the cleaning stage before any analysis or AI drafting runs. Pipelines can also be deployed within your own cloud environment.',
        sortOrder: 3,
    },
    {
        id: 4,
        category: 'Engagement',
        question: 'What happens if we only have one survey right now?',
        answer: 'Start with a Pilot. We automate a single survey end to end so your team can compare the speed, clarity, and cost against manual spreadsheet workflows before committing to a full pipeline.',
        sortOrder: 4,
    },
    {
        id: 5,
        category: 'Geography',
        question: 'Do you work only in Ghana?',
        answer: 'We are based in Ghana and work closely with local NGOs, research firms, and consultancies, as well as international teams running multi-country or remote research programs.',
        sortOrder: 5,
    },
];

export const SEED_CASE_STUDIES = [
    {
        id: 1,
        slug: 'demo-me-survey-to-report-pipeline',
        title: 'System Demo: Automated M&E Survey-to-Report Pipeline',
        clientType: 'NGO & M&E Reference Architecture',
        problem: 'Field data often arrives in inconsistent spreadsheets, delaying donor updates and program reviews.',
        approach: 'Connects KoboToolbox or ODK exports directly to automated validation rules, cross-tabulation scripts, a live indicator dashboard, and a structured AI narrative draft.',
        results: 'Delivers a clean dataset, filterable dashboard, and review-ready report draft in one repeatable workflow—without manual copy-pasting.',
        charts: '',
        chartPreview: {
            type: 'bar',
            title: 'Pipeline Stages Automated',
            unit: '%',
            labels: ['Validation & PII Strip', 'Cross-Tabulation', 'Dashboard Sync', 'Draft Generation'],
            values: [100, 100, 100, 90],
        },
        tags: ['M&E Automation', 'Survey Cleaning', 'System Demo'],
        deliverables: ['Validation Script', 'Indicator Dashboard', 'AI-Drafted Brief'],
        featured: true,
        published: true,
    },
    {
        id: 2,
        slug: 'demo-multi-wave-market-tracker',
        title: 'System Demo: Multi-Wave Market & Consumer Tracker',
        clientType: 'Market Research Reference Architecture',
        problem: 'Recurring tracking studies require rebuilding the same charts and summary tables after every wave of fieldwork.',
        approach: 'Standardizes questionnaire coding, automates wave-over-wave comparisons, and publishes interactive client-facing summary views.',
        results: 'Keeps methodology consistent across waves and lets analysts focus on interpretation rather than slide formatting.',
        charts: '',
        chartPreview: {
            type: 'bar',
            title: 'Automated Output Coverage',
            unit: '%',
            labels: ['Schema Mapping', 'Wave Comparison', 'Regional Cuts', 'Executive Brief'],
            values: [100, 100, 100, 85],
        },
        tags: ['Market Research', 'Dashboards', 'System Demo'],
        deliverables: ['Cleaning Pipeline', 'Wave Comparison Dashboard'],
        featured: false,
        published: true,
    },
];

export const SEED_DATA_STORIES = [
    {
        id: 1,
        slug: 'why-survey-reports-stall-after-fieldwork',
        title: 'Why Survey Reports Stall After Fieldwork — And Where Automation Helps',
        summary: 'A practical look at the handoff bottlenecks between field collection, spreadsheet cleaning, and final narrative drafting.',
        dataSource: 'AGI Network Workflow Analysis',
        body: 'In many NGO and market research teams, fieldwork is tightly scheduled—yet weeks pass between the final interview and the first draft report. Most of that time is spent reconciling inconsistent column names, checking skip-logic errors, rebuilding pivot tables, and copying numbers into slide decks.\n\nBy separating deterministic data cleaning and table generation from narrative drafting, research teams can review verified findings within days rather than weeks—while keeping analysts in full control of interpretation.',
        soWhat: 'Automating cleaning and table generation frees senior researchers to spend their time on interpretation, stakeholder context, and recommendations instead of spreadsheet housekeeping.',
        tags: ['Research Operations', 'Survey Automation', 'M&E'],
        publishedDate: '2026-11-15',
        chart: {
            type: 'bar',
            title: 'Where Manual Reporting Time Typically Goes (%)',
            unit: '%',
            labels: ['Data Cleaning', 'Cross-Tabs & Charts', 'Drafting & Formatting', 'Interpretation'],
            values: [45, 25, 20, 10],
        },
        featured: true,
        published: true,
    },
];

const bySortOrder = (a, b) => (Number(a.sortOrder) || 999) - (Number(b.sortOrder) || 999);
const byNewestDate = (a, b) => new Date(b.publishedDate || b.createdAt || 0) - new Date(a.publishedDate || a.createdAt || 0);

export const getCaseStudies = () => listCollection('case_studies', SEED_CASE_STUDIES);
export const saveCaseStudy = (item) => saveCollectionItem('case_studies', item, SEED_CASE_STUDIES);
export const deleteCaseStudy = (id) => deleteCollectionItem('case_studies', id, SEED_CASE_STUDIES);

export const getDataStories = () => listCollection('data_stories', SEED_DATA_STORIES, byNewestDate);
export const saveDataStory = (item) => saveCollectionItem('data_stories', item, SEED_DATA_STORIES);
export const deleteDataStory = (id) => deleteCollectionItem('data_stories', id, SEED_DATA_STORIES);

export const getServices = () => listCollection('services', SEED_SERVICES, bySortOrder);
export const saveService = (item) => saveCollectionItem('services', item, SEED_SERVICES);
export const deleteService = (id) => deleteCollectionItem('services', id, SEED_SERVICES);

export const getFaqs = () => listCollection('faqs', SEED_FAQS, bySortOrder);
export const saveFaq = (item) => saveCollectionItem('faqs', item, SEED_FAQS);
export const deleteFaq = (id) => deleteCollectionItem('faqs', id, SEED_FAQS);

export const getLeads = () => listCollection('leads', []);
export const saveLead = (item) => saveCollectionItem('leads', item, []);
export const deleteLead = (id) => deleteCollectionItem('leads', id, []);
