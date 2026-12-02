import React from 'react';
import { MapPin, Mail, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata = {
    title: 'Contact | AGI Network — Book a Free Sample Report',
    description: 'Request a free sample research automation report, pilot quote, or custom pipeline consultation for your NGO, research firm, or consultancy.',
};

export default async function ContactPage({ searchParams }) {
    const params = await searchParams;
    const typeParam = params?.type || '';
    const defaultProjectType =
        typeParam === 'pilot'
            ? 'Pilot'
            : typeParam === 'pipeline-build'
            ? 'Pipeline Build'
            : typeParam === 'retainer'
            ? 'Retainer'
            : 'Sample Report';

    return (
        <main>
            <header className="ra-page-header">
                <div className="container">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        Contact
                    </span>
                    <h1>Book a Free Sample Report or Request a Quote</h1>
                    <p>
                        Tell us about your organization, survey tools, and reporting timeline. We will reply within one business day.
                    </p>
                </div>
            </header>

            <section className="ra-section">
                <div className="container">
                    <div className="contact-wrapper">
                        <div className="ra-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Direct Details</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                                Working with NGOs, M&amp;E teams, research firms, and consultancies in Ghana and internationally.
                            </p>

                            <div style={{ display: 'grid', gap: '16px' }}>
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                    <Mail size={20} color="#0F766E" style={{ marginTop: '2px' }} />
                                    <div>
                                        <strong style={{ display: 'block', fontSize: '0.9rem' }}>Email</strong>
                                        <a href="mailto:hello@aginetwork.com" style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                                            hello@aginetwork.com
                                        </a>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                    <MapPin size={20} color="#0F766E" style={{ marginTop: '2px' }} />
                                    <div>
                                        <strong style={{ display: 'block', fontSize: '0.9rem' }}>Location</strong>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                                            Accra, Ghana (Serving clients globally)
                                        </span>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                    <Clock size={20} color="#0F766E" style={{ marginTop: '2px' }} />
                                    <div>
                                        <strong style={{ display: 'block', fontSize: '0.9rem' }}>Response Time</strong>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                                            Within 1 business day (GMT)
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="ra-card">
                            <ContactForm defaultProjectType={defaultProjectType} />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
