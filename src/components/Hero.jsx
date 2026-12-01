'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Palette, Eye, Shirt, Sparkles } from 'lucide-react';

const marqueeItems = [
    'Brand Design & Identity',
    'Visual Storytelling',
    'Graphic Design',
    'Merch & DTF T-Shirts',
    'Market Research',
    'Digital Marketing',
];

const Hero = () => {
    return (
        <>
            <section id="home" className="hero-section">
                <div className="container hero-container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        <div className="badge">
                            <Sparkles size={14} />
                            <span className="badge-text">Brand Identity &bull; Graphic Design &bull; Merch &amp; DTF</span>
                        </div>

                        <h1 className="hero-title">
                            We Craft <span className="serif-italic">Iconic</span> Brands That
                            <span className="role-win" aria-label="Command Attention">
                                <span className="role-track">
                                    <span>Command Attention</span>
                                    <span>Tell Visual Stories</span>
                                    <span>Wear Their Identity</span>
                                    <span>Convert Markets</span>
                                    <span>Command Attention</span>
                                </span>
                            </span>
                        </h1>

                        <p className="hero-description">
                            AGI Network is a branding, graphic design, and digital growth studio. From controlled print and digital typography to visual storytelling, market research, and custom DTF merch—we build brands people remember and wear.
                        </p>

                        <div className="hero-buttons">
                            <Link href="/#contact" className="btn-primary btn-go">
                                Book a Brand Gig
                                <span className="go-arrow" aria-hidden="true">
                                    <ArrowRight size={16} />
                                </span>
                            </Link>
                            <Link href="/#services" className="btn-secondary">
                                Studio Capabilities
                            </Link>
                        </div>

                        <div className="hero-stats">
                            <div className="stat-item">
                                <h3>50+</h3>
                                <p>Brands Elevated</p>
                            </div>
                            <div className="stat-item">
                                <h3>98%</h3>
                                <p>Client Retention</p>
                            </div>
                            <div className="stat-item">
                                <h3>3.4x</h3>
                                <p>Avg. Campaign ROI</p>
                            </div>
                            <div className="stat-item">
                                <h3>360°</h3>
                                <p>Brand &amp; Market Systems</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        <div className="visual-circle"></div>
                        <div className="visual-grid">
                            <div className="floating-card c1">
                                <div className="floating-card-left">
                                    <div className="floating-card-icon">
                                        <Palette size={22} />
                                    </div>
                                    <div>
                                        <span className="floating-card-title">Brand Design &amp; Identity</span>
                                        <span className="floating-card-sub">Visual Systems &amp; Typography</span>
                                    </div>
                                </div>
                                <span className="floating-card-tag">01</span>
                            </div>

                            <div className="floating-card c2">
                                <div className="floating-card-left">
                                    <div className="floating-card-icon">
                                        <Eye size={22} />
                                    </div>
                                    <div>
                                        <span className="floating-card-title">Visual Storytelling</span>
                                        <span className="floating-card-sub">Imagery, Print &amp; Graphic Design</span>
                                    </div>
                                </div>
                                <span className="floating-card-tag">02</span>
                            </div>

                            <div className="floating-card c3">
                                <div className="floating-card-left">
                                    <div className="floating-card-icon">
                                        <Shirt size={22} />
                                    </div>
                                    <div>
                                        <span className="floating-card-title">Merch &amp; DTF T-Shirts</span>
                                        <span className="floating-card-sub">Wearable Identity for Brands</span>
                                    </div>
                                </div>
                                <span className="floating-card-tag">03</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <div className="marquee" aria-hidden="true">
                <div className="marquee-track">
                    {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                        <span key={idx}>
                            {item}
                            <i>&bull;</i>
                        </span>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Hero;
