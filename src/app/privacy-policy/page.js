import React from 'react';

export const metadata = {
    title: 'Privacy Policy | AGI Network',
    description: 'How AGI Network handles contact inquiries, research data, and shop orders.',
};

export default function PrivacyPolicyPage() {
    return (
        <main>
            <header className="ra-page-header">
                <div className="container">
                    <h1>Privacy Policy</h1>
                    <p>Last updated: December 2026</p>
                </div>
            </header>

            <section className="ra-section">
                <div className="container" style={{ maxWidth: '820px', display: 'grid', gap: '20px' }}>
                    <div className="ra-card">
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>1. Contact &amp; Lead Inquiries</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                            When you submit the contact form, we collect your name, email address, organization, project type, timeline, and message solely to respond to your inquiry and scope your research automation request. We do not sell or share your contact details with third parties.
                        </p>
                    </div>

                    <div className="ra-card">
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>2. Research &amp; Survey Data</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                            Client survey datasets are processed strictly under project confidentiality agreements. Personally identifiable information (PII) is stripped or anonymized before automated analysis or report drafting.
                        </p>
                    </div>

                    <div className="ra-card">
                        <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>3. Shop Orders &amp; Payments</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                            Merchandise and digital product payments on <code>/shop</code> are processed securely via Paystack. AGI Network does not store your card or mobile money credentials.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
