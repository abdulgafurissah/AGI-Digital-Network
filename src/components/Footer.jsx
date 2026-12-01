import React from 'react';
import { Compass, Twitter, Linkedin, Facebook, Mail } from 'lucide-react';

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
                        <p>Strategic branding, market research, and digital marketing for ambitious businesses.</p>
                    </div>

                    <div className="footer-links-group">
                        <div className="footer-col">
                            <h4>Studio</h4>
                            <a href="/#home">Home</a>
                            <a href="/#services">Capabilities</a>
                            <a href="/#projects">Selected Works</a>
                            <a href="/marketplace">MERCHÉ Store</a>
                            <a href="/#contact">Book a Call</a>
                        </div>
                        <div className="footer-col">
                            <h4>Services</h4>
                            <a href="/#services">Brand Design &amp; Identity</a>
                            <a href="/#services">Visual Storytelling</a>
                            <a href="/#services">Graphic Design</a>
                            <a href="/#services">Merch &amp; DTF T-Shirts</a>
                        </div>
                        <div className="footer-col">
                            <h4>Connect</h4>
                            <div className="social-icons">
                                <a href="#" className="social-link"><Twitter size={20} /></a>
                                <a href="#" className="social-link"><Linkedin size={20} /></a>
                                <a href="#" className="social-link"><Facebook size={20} /></a>
                                <a href="#" className="social-link"><Mail size={20} /></a>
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
