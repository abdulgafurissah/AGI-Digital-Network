'use client';

import React, { useState, useEffect } from 'react';
import {
    Plus,
    Edit,
    Trash2,
    Layers,
    Save,
    X,
    Upload,
    Image as ImageIcon,
    Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PROJECT_CATEGORIES = [
    'Brand Identity',
    'Merch & DTF',
    'Web Design',
    'Visual Storytelling',
    'Graphic Design',
    'Market Research',
];

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [current, setCurrent] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        const res = await fetch('/api/projects');
        const data = await res.json();
        setProjects(Array.isArray(data) ? data : []);
    };

    const handleDelete = async (id) => {
        if (confirm('Remove this project from your Selected Works portfolio?')) {
            await fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
            fetchProjects();
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setUploadError('');

        try {
            const formData = new FormData();
            formData.append('file', file);
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });
            const data = await res.json();
            if (!res.ok) {
                setUploadError(data.error || 'Upload failed');
            } else {
                setCurrent((prev) => ({ ...prev, image: data.url }));
            }
        } catch {
            setUploadError('Network error while uploading image.');
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await fetch('/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(current),
            });
            setIsEditing(false);
            setCurrent(null);
            fetchProjects();
        } finally {
            setSaving(false);
        }
    };

    const openEdit = (project = {}) => {
        setUploadError('');
        setCurrent({
            id: project.id || null,
            title: project.title || '',
            client: project.client || '',
            category: project.category || 'Brand Identity',
            year: project.year || new Date().getFullYear().toString(),
            description: project.description || '',
            deliverables: Array.isArray(project.deliverables)
                ? project.deliverables.join(', ')
                : project.deliverables || '',
            image: project.image || null,
            link: project.link || '',
        });
        setIsEditing(true);
    };

    return (
        <div>
            <div className="admin-stats-grid">
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Published Projects</div>
                    <div className="admin-stat-value">{projects.length}</div>
                </div>
                <div className="admin-stat-card">
                    <div className="admin-stat-label">With Cover Artwork</div>
                    <div className="admin-stat-value accent">
                        {projects.filter((p) => p.image).length}
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Portfolio Section</div>
                    <div className="admin-stat-value">Live on Home</div>
                </div>
            </div>

            <div className="admin-card">
                <div className="admin-card-header">
                    <div>
                        <h2>Selected Works &amp; Case Studies</h2>
                        <p>Add projects you&apos;ve worked on—shown dynamically on your homepage.</p>
                    </div>
                    <button type="button" onClick={() => openEdit()} className="btn-primary">
                        <Plus size={18} /> Add Project
                    </button>
                </div>

                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Category</th>
                                <th>Year</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((project) => (
                                <tr key={project.id}>
                                    <td>
                                        <div className="admin-piece-cell">
                                            {project.image ? (
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="admin-thumb"
                                                />
                                            ) : (
                                                <div className="admin-thumb-fallback">
                                                    <Layers size={20} />
                                                </div>
                                            )}
                                            <div>
                                                <div className="admin-piece-name">{project.title}</div>
                                                <div className="admin-piece-sub">
                                                    {project.client || 'Studio Case Study'}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="admin-cat-pill">{project.category}</span>
                                    </td>
                                    <td className="admin-price">{project.year}</td>
                                    <td>
                                        <div className="admin-actions">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(project)}
                                                className="admin-icon-btn"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(project.id)}
                                                className="admin-icon-btn danger"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AnimatePresence>
                {isEditing && current && (
                    <div className="admin-modal-backdrop">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 16 }}
                            className="admin-modal"
                        >
                            <div className="admin-modal-header">
                                <div>
                                    <h2>{current.id ? 'Edit Project' : 'Add New Project'}</h2>
                                    <p>Showcase your branding, merch, or web work dynamically.</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="admin-icon-btn"
                                    aria-label="Close modal"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="admin-modal-body">
                                <form id="projectForm" onSubmit={handleSave} className="admin-form">
                                    <div>
                                        <label className="admin-label">Project Cover Image</label>
                                        <div className="admin-upload-box">
                                            {current.image ? (
                                                <div className="admin-upload-preview">
                                                    <img src={current.image} alt="Preview" />
                                                    <button
                                                        type="button"
                                                        onClick={() => setCurrent({ ...current, image: null })}
                                                        className="admin-upload-remove"
                                                        title="Remove image"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="admin-upload-placeholder">
                                                    <ImageIcon size={28} />
                                                </div>
                                            )}

                                            <div>
                                                <label className="admin-upload-btn">
                                                    {uploading ? (
                                                        <>
                                                            <Loader2 size={16} className="spin" /> Uploading...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Upload size={16} /> Choose Image
                                                        </>
                                                    )}
                                                    <input
                                                        type="file"
                                                        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                                                        onChange={handleImageUpload}
                                                        className="hidden"
                                                    />
                                                </label>
                                                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                                                    PNG, JPG, WEBP, or SVG up to 10MB.
                                                </p>
                                                {uploadError && (
                                                    <p className="admin-error" style={{ textAlign: 'left', marginTop: '4px' }}>
                                                        {uploadError}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="admin-form-grid">
                                        <div className="admin-form-full">
                                            <label className="admin-label">Project Title</label>
                                            <input
                                                type="text"
                                                value={current.title}
                                                onChange={(e) => setCurrent({ ...current, title: e.target.value })}
                                                className="admin-input"
                                                placeholder="e.g. Verve Roasters — Brand Identity & Packaging"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="admin-label">Client Name</label>
                                            <input
                                                type="text"
                                                value={current.client}
                                                onChange={(e) => setCurrent({ ...current, client: e.target.value })}
                                                className="admin-input"
                                                placeholder="e.g. Verve Roasters"
                                            />
                                        </div>

                                        <div>
                                            <label className="admin-label">Year</label>
                                            <input
                                                type="text"
                                                value={current.year}
                                                onChange={(e) => setCurrent({ ...current, year: e.target.value })}
                                                className="admin-input"
                                                placeholder="2026"
                                            />
                                        </div>

                                        <div>
                                            <label className="admin-label">Category</label>
                                            <select
                                                value={current.category}
                                                onChange={(e) => setCurrent({ ...current, category: e.target.value })}
                                                className="admin-input"
                                            >
                                                {PROJECT_CATEGORIES.map((cat) => (
                                                    <option key={cat} value={cat}>
                                                        {cat}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="admin-label">Live URL (Optional)</label>
                                            <input
                                                type="text"
                                                value={current.link}
                                                onChange={(e) => setCurrent({ ...current, link: e.target.value })}
                                                className="admin-input"
                                                placeholder="https://... or /marketplace/1"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="admin-label">Deliverables (comma-separated)</label>
                                        <input
                                            type="text"
                                            value={current.deliverables}
                                            onChange={(e) => setCurrent({ ...current, deliverables: e.target.value })}
                                            className="admin-input"
                                            placeholder="Brand Identity, DTF T-Shirts, Web Design"
                                        />
                                    </div>

                                    <div>
                                        <label className="admin-label">Project Story / Description</label>
                                        <textarea
                                            rows={3}
                                            value={current.description}
                                            onChange={(e) => setCurrent({ ...current, description: e.target.value })}
                                            className="admin-input"
                                            placeholder="Describe the challenge, creative direction, and outcome..."
                                            required
                                        />
                                    </div>
                                </form>
                            </div>

                            <div className="admin-modal-footer">
                                <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">
                                    Cancel
                                </button>
                                <button type="submit" form="projectForm" disabled={saving || uploading} className="btn-primary">
                                    <Save size={16} /> {saving ? 'Saving...' : 'Save Project'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
