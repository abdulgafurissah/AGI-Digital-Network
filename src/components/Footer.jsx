import React from 'react';
import Link from 'next/link';
import { Compass, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="logo">
                            <span className="logo-mark">
                                <Compass size={18} />
                            </span>
                            <span>AGI <span className="highlight">Network</span></span>
                        </div>
                        <p>
                            AI Research Automation for NGOs, research firms, and consultancies in Ghana and internationally. From survey to story in days, not weeks.
                        </p>
                    </div>

                    <div className="footer-links-group">
                        <div className="footer-col">
                            <h4>Research Systems</h4>
                            <Link href="/services">Services</Link>
                            <Link href="/how-it-works">How It Works</Link>
                            <Link href="/work">Work &amp; Case Studies</Link>
                            <Link href="/insights">Insights</Link>
                        </div>
                        <div className="footer-col">
                            <h4>Company</h4>
                            <Link href="/about">About</Link>
                            <Link href="/contact">Book a Free Sample Report</Link>
                            <Link href="/privacy-policy">Privacy Policy</Link>
                            <Link href="/shop">Shop (Merch &amp; Digital)</Link>
                        </div>
                        <div className="footer-col">
                            <h4>Connect</h4>
                            <div className="social-icons">
                                <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
                                    <Linkedin size={20} />
                                </a>
                                <a href="https://x.com" target="_blank" rel="noreferrer" className="social-link" aria-label="X (Twitter)">
                                    <Twitter size={20} />
                                </a>
                                <Link href="/contact" className="social-link" aria-label="Email via Contact Form">
                                    <Mail size={20} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} AGI Network. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
