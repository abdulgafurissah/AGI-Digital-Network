'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, Layers, X } from 'lucide-react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/projects')
            .then((res) => res.json())
            .then((data) => {
                setProjects(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => {
                setProjects([]);
                setLoading(false);
            });
    }, []);

    const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];

    const filtered =
        activeCategory === 'All'
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    const featured = filtered[0] || null;
    const rest = filtered.slice(1);

    const handleBookSimilar = () => {
        setSelectedProject(null);
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="projects" className="section-padding projects-section">
            <div className="container">
                <div className="projects-header-row">
                    <div className="projects-header-copy">
                        <span className="kicker">
                            <span className="kicker-dot" aria-hidden="true"></span>
                            Selected Works
                        </span>
                        <h2 className="section-title">
                            Proof in the <span className="serif-italic">Craft</span>
                        </h2>
                        <p>
                            A curated archive of brand identities, DTF merch drops, and web flagships built for ambitious clients.
                        </p>
                    </div>

                    {categories.length > 1 && (
                        <div className="projects-filters" role="tablist" aria-label="Filter projects">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {loading ? (
                    <div className="text-center" style={{ padding: '48px 0', color: 'var(--text-muted)' }}>
                        Loading selected works...
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center" style={{ padding: '48px 0', color: 'var(--text-muted)' }}>
                        No projects published in this category yet.
                    </div>
                ) : (
                    <>
                        {/* Featured Split Case Study */}
                        {featured && (
                            <motion.article
                                key={`featured-${featured.id}`}
                                className="project-featured"
                                onClick={() => setSelectedProject(featured)}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                            >
                                <div className="project-featured-media">
                                    {featured.image ? (
                                        <img src={featured.image} alt={featured.title} />
                                    ) : (
                                        <div className="project-card-fallback">
                                            <Layers size={48} />
                                        </div>
                                    )}
                                </div>

                                <div className="project-featured-body">
                                    <div>
                                        <div className="project-meta-row">
                                            <span className="project-cat-badge">{featured.category}</span>
                                            <span className="project-year">{featured.year}</span>
                                        </div>
                                        {featured.client && (
                                            <span className="project-client">{featured.client}</span>
                                        )}
                                        <h3>{featured.title}</h3>
                                        <p className="project-desc">{featured.description}</p>

                                        {featured.deliverables?.length > 0 && (
                                            <div className="project-tags">
                                                {featured.deliverables.map((tag) => (
                                                    <span key={tag} className="project-tag">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <span className="project-cta-line">
                                        Explore Case Study <ArrowRight size={16} />
                                    </span>
                                </div>
                            </motion.article>
                        )}

                        {/* 2-Column Editorial Gallery */}
                        {rest.length > 0 && (
                            <div className="projects-grid">
                                {rest.map((project, index) => (
                                    <motion.article
                                        key={project.id}
                                        className="project-card"
                                        onClick={() => setSelectedProject(project)}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{
                                            duration: 0.55,
                                            delay: index * 0.07,
                                            ease: [0.2, 0.8, 0.2, 1],
                                        }}
                                    >
                                        <div className="project-card-media">
                                            {project.image ? (
                                                <img src={project.image} alt={project.title} />
                                            ) : (
                                                <div className="project-card-fallback">
                                                    <Layers size={40} />
                                                </div>
                                            )}
                                        </div>

                                        <div className="project-card-body">
                                            <div className="project-meta-row">
                                                <span className="project-cat-badge">{project.category}</span>
                                                <span className="project-year">{project.year}</span>
                                            </div>
                                            {project.client && (
                                                <span className="project-client">{project.client}</span>
                                            )}
                                            <h3>{project.title}</h3>
                                            <p className="project-desc line-clamp-2">{project.description}</p>

                                            <div className="project-card-footer">
                                                <span className="project-cta-line">
                                                    View Details <ArrowRight size={15} />
                                                </span>
                                            </div>
                                        </div>
                                    </motion.article>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Case Study Lightbox Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div
                        className="admin-modal-backdrop"
                        onClick={() => setSelectedProject(null)}
                        role="dialog"
                        aria-modal="true"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 16 }}
                            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                            className="admin-modal"
                            style={{ maxWidth: '720px' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="admin-modal-header">
                                <div>
                                    <span className="project-cat-badge" style={{ marginBottom: '6px' }}>
                                        {selectedProject.category} &bull; {selectedProject.year}
                                    </span>
                                    <h2>{selectedProject.title}</h2>
                                    {selectedProject.client && (
                                        <p>Client: {selectedProject.client}</p>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(null)}
                                    className="admin-icon-btn"
                                    aria-label="Close project details"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="admin-modal-body">
                                {selectedProject.image && (
                                    <img
                                        src={selectedProject.image}
                                        alt={selectedProject.title}
                                        className="project-modal-img"
                                    />
                                )}
                                <p className="project-desc" style={{ color: 'var(--ink)' }}>
                                    {selectedProject.description}
                                </p>

                                {selectedProject.deliverables?.length > 0 && (
                                    <div style={{ marginTop: '20px' }}>
                                        <div className="admin-label">Deliverables</div>
                                        <div className="project-tags" style={{ marginTop: '6px' }}>
                                            {selectedProject.deliverables.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="project-tag"
                                                    style={{ background: 'var(--bg-secondary)' }}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="admin-modal-footer">
                                {selectedProject.link && (
                                    <a
                                        href={selectedProject.link}
                                        target={selectedProject.link.startsWith('http') ? '_blank' : undefined}
                                        rel={selectedProject.link.startsWith('http') ? 'noreferrer' : undefined}
                                        className="btn-secondary"
                                    >
                                        View Live <ExternalLink size={15} />
                                    </a>
                                )}
                                <button type="button" onClick={handleBookSimilar} className="btn-primary btn-go">
                                    Start a Similar Project
                                    <span className="go-arrow" aria-hidden="true">
                                        <ArrowRight size={15} />
                                    </span>
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
