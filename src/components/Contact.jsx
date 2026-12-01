'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });

        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="section-padding contact-section">
            <div className="container">
                <div className="section-header text-center">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        Start a Conversation
                    </span>
                    <h2 className="section-title">Start Your <span className="serif-italic">Brand</span> Chapter</h2>
                    <p className="section-subtitle">Looking for a rebrand, market research, or a high-converting campaign? Tell us about your vision.</p>
                </div>

                <div className="contact-wrapper">
                    {/* Contact Info */}
                    <motion.div
                        className="contact-info glass-panel"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <h3>Contact Information</h3>
                        <p className="info-desc">Fill out the form or reach us directly through these channels.</p>

                        <div className="info-items">
                            <div className="info-item">
                                <div className="info-icon"><Mail size={20} /></div>
                                <div>
                                    <h4>Email Us</h4>
                                    <a href="mailto:hello@aginetwork.com">hello@aginetwork.com</a>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon"><Phone size={20} /></div>
                                <div>
                                    <h4>Call Us</h4>
                                    <a href="tel:+15551234567">+1 (555) 123-4567</a>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon"><MapPin size={20} /></div>
                                <div>
                                    <h4>Visit Us</h4>
                                    <p>100 Innovation Dr,<br />Silicon Valley, CA 94025</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-decoration">
                            <div className="circle-decor"></div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className="contact-form-container glass-panel"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Subject</label>
                                <select name="subject" value={formData.subject} onChange={handleChange}>
                                    <option value="">Select a service</option>
                                    <option value="brand-identity">Brand Design &amp; Identity</option>
                                    <option value="visual-storytelling">Visual Storytelling</option>
                                    <option value="graphic-design">Graphic Design (Print &amp; Digital)</option>
                                    <option value="merch-dtf">Merch &amp; DTF T-Shirts</option>
                                    <option value="marketing-research">Digital Marketing &amp; Market Research</option>
                                    <option value="retainer">Full Brand Retainer</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your project..."
                                    rows={5}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-primary btn-go w-full" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <>Sending... <Loader2 className="spin" size={18} /></>
                                ) : submitted ? (
                                    <>Message Sent! <CheckCircle2 size={18} /></>
                                ) : (
                                    <>
                                        Send Message
                                        <span className="go-arrow" aria-hidden="true">
                                            <ArrowRight size={16} />
                                        </span>
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
