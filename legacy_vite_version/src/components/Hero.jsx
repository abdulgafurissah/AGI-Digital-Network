import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Code, BarChart, Globe } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="badge">
                        <span className="badge-text">Next-Gen Business Solutions</span>
                        <ChevronRight size={14} />
                    </div>
                    <h1 className="hero-title">
                        Architecting the <br />
                        <span className="gradient-text">Digital Future</span>
                    </h1>
                    <p className="hero-description">
                        AGI Network combines advanced software engineering with data-driven marketing research to scale your business. We build the tools that power your growth.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary">
                            Start Your Journey <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </button>
                        <button className="btn-secondary">Our Services</button>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <h3>50+</h3>
                            <p>Enterprise Solutions</p>
                        </div>
                        <div className="stat-item">
                            <h3>98%</h3>
                            <p>Client Satisfaction</p>
                        </div>
                        <div className="stat-item">
                            <h3>24/7</h3>
                            <p>Support System</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="visual-circle main-circle"></div>
                    <div className="visual-grid">
                        <div className="floating-card c1">
                            <Code size={24} color="#3b82f6" />
                            <span>Software Dev</span>
                        </div>
                        <div className="floating-card c2">
                            <BarChart size={24} color="#8b5cf6" />
                            <span>Market Research</span>
                        </div>
                        <div className="floating-card c3">
                            <Globe size={24} color="#06b6d4" />
                            <span>Digital Marketing</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
