import React from 'react';
import { Cpu, Twitter, Linkedin, Facebook, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="logo">
                            <Cpu className="logo-icon" size={24} color="var(--accent-blue)" />
                            <span>AGI Network</span>
                        </div>
                        <p>Empowering businesses with intelligent software, data-driven marketing, and actionable research.</p>
                    </div>

                    <div className="footer-links-group">
                        <div className="footer-col">
                            <h4>Company</h4>
                            <a href="#">About Us</a>
                            <a href="#">Our Team</a>
                            <a href="#">Careers</a>
                            <a href="#contact">Contact</a>
                        </div>
                        <div className="footer-col">
                            <h4>Services</h4>
                            <a href="#">Software Development</a>
                            <a href="#">Business Solutions</a>
                            <a href="#">Digital Marketing</a>
                            <a href="#">Market Research</a>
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
