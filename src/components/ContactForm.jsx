'use client';

import React, { useState } from 'react';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

export default function ContactForm({ defaultProjectType = 'Sample Report' }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        organization: '',
        organizationType: 'NGO / Non-Profit',
        projectType: defaultProjectType,
        timeline: 'Within 1 month',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        try {
            const res = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Could not submit your request. Please try again.');
            } else {
                setSubmitted(true);
                setFormData({
                    name: '',
                    email: '',
                    organization: '',
                    organizationType: 'NGO / Non-Profit',
                    projectType: defaultProjectType,
                    timeline: 'Within 1 month',
                    message: '',
                });
            }
        } catch {
            setError('Network error. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="ra-card" style={{ padding: '40px 28px', textAlign: 'center' }} role="status">
                <CheckCircle2 size={44} color="#0F766E" style={{ margin: '0 auto 14px' }} />
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '8px', color: 'var(--ink)' }}>
                    Request Received
                </h3>
                <p style={{ color: 'var(--text-muted)', maxWidth: '460px', margin: '0 auto 20px' }}>
                    Thank you. Your project details have been saved and we will follow up within one business day to schedule your sample report or scoping call.
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary">
                    Send Another Inquiry
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="contact-form">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                <div className="form-group">
                    <label htmlFor="lead-name">Full Name *</label>
                    <input
                        id="lead-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ama Mensah"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="lead-email">Work Email *</label>
                    <input
                        id="lead-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ama@organization.org"
                        required
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                <div className="form-group">
                    <label htmlFor="lead-org">Organization *</label>
                    <input
                        id="lead-org"
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="Organization or firm name"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="lead-org-type">Organization Type</label>
                    <select id="lead-org-type" name="organizationType" value={formData.organizationType} onChange={handleChange}>
                        <option value="NGO / Non-Profit">NGO / Non-Profit</option>
                        <option value="Market Research Firm">Market Research Firm</option>
                        <option value="Consultancy / Advisory">Consultancy / Advisory</option>
                        <option value="University / Think Tank">University / Think Tank</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                <div className="form-group">
                    <label htmlFor="lead-project-type">Project Type</label>
                    <select id="lead-project-type" name="projectType" value={formData.projectType} onChange={handleChange}>
                        <option value="Sample Report">Book a Free Sample Report</option>
                        <option value="Pilot">Pilot (One Survey End-to-End)</option>
                        <option value="Pipeline Build">Pipeline Build (Custom System)</option>
                        <option value="Retainer">Retainer (Monthly Monitoring &amp; Reporting)</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="lead-timeline">Timeline</label>
                    <select id="lead-timeline" name="timeline" value={formData.timeline} onChange={handleChange}>
                        <option value="Immediate (this week)">Immediate (this week)</option>
                        <option value="Within 1 month">Within 1 month</option>
                        <option value="1–3 months">1–3 months</option>
                        <option value="Exploring options">Exploring options</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="lead-message">Tell us about your survey or reporting workflow *</label>
                <textarea
                    id="lead-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="What tools do you collect data with (e.g., KoboToolbox, ODK, Excel), how often do you report, and where do delays happen?"
                    rows={5}
                    required
                />
            </div>

            {error && (
                <p style={{ color: '#dc2626', fontSize: '0.9rem', fontWeight: 500 }} role="alert">
                    {error}
                </p>
            )}

            <button type="submit" className="btn-primary btn-go w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                    <>Sending... <Loader2 className="spin" size={18} /></>
                ) : (
                    <>
                        Send Inquiry
                        <span className="go-arrow" aria-hidden="true">
                            <ArrowRight size={16} />
                        </span>
                    </>
                )}
            </button>
        </form>
    );
}
