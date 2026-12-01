'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Eye, PenTool, Shirt, LineChart, Megaphone } from 'lucide-react';

const services = [
    {
        num: '01',
        icon: <Palette size={26} />,
        title: 'Brand Design & Identity',
        desc: 'Cohesive logos, color architecture, and brand guidelines engineered for instant recognition and lasting authority.',
        color: 'cobalt',
    },
    {
        num: '02',
        icon: <Eye size={26} />,
        title: 'Visual Storytelling',
        desc: 'Imagery and narrative that carry a brand’s voice—turning every touchpoint into an intentional, memorable story.',
        color: 'ink',
    },
    {
        num: '03',
        icon: <PenTool size={26} />,
        title: 'Graphic Design',
        desc: 'Print and digital pieces with controlled typography, editorial layouts, and disciplined visual hierarchy.',
        color: 'deep',
    },
    {
        num: '04',
        icon: <Shirt size={26} />,
        title: 'Merch & DTF T-Shirts',
        desc: 'Custom DTF t-shirts, studio-grade apparel, and tactile brand merchandise designed for crisp detail and everyday wear.',
        color: 'cobalt',
    },
    {
        num: '05',
        icon: <LineChart size={26} />,
        title: 'Market Research',
        desc: 'Deep-dive competitor audits, audience insights, and demand forecasting before you launch or reposition.',
        color: 'ink',
    },
    {
        num: '06',
        icon: <Megaphone size={26} />,
        title: 'Digital Marketing',
        desc: 'Full-funnel paid social, search, and conversion campaigns built to amplify your brand and drive measurable growth.',
        color: 'deep',
    },
];

const Services = () => {
    return (
        <section id="services" className="section-padding services-section">
            <div className="container">
                <div className="section-header text-center">
                    <span className="kicker">
                        <span className="kicker-dot" aria-hidden="true"></span>
                        Studio Capabilities
                    </span>
                    <h2 className="section-title">
                        Crafted to <span className="serif-italic">Elevate</span> Your Brand
                    </h2>
                    <p className="section-subtitle">
                        From controlled typography and visual storytelling to custom DTF apparel and growth marketing—everything your brand needs under one roof.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((item, index) => (
                        <motion.div
                            key={item.num}
                            className="service-card glass-panel"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.06,
                                ease: [0.2, 0.8, 0.2, 1],
                            }}
                        >
                            <div className="service-card-top">
                                <div className={`service-icon icon-${item.color}`}>
                                    {item.icon}
                                </div>
                                <span className="service-num">{item.num}</span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
