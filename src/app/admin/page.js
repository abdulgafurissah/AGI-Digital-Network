'use client';

import React, { useState, useEffect } from 'react';
import {
    Plus,
    Edit,
    Trash2,
    Package,
    Save,
    X,
    Upload,
    Image as ImageIcon,
    Loader2,
    Shirt,
    Palette,
    PenTool,
    Layers,
    Globe,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
    'DTF T-Shirts',
    'Brand Merch',
    'Web Solutions',
    'Brand & Design',
];

const ICON_OPTIONS = [
    { name: 'Shirt', label: 'DTF Tee', Icon: Shirt },
    { name: 'Package', label: 'Merch Capsule', Icon: Package },
    { name: 'Globe', label: 'Web Solution', Icon: Globe },
    { name: 'Palette', label: 'Brand Kit', Icon: Palette },
    { name: 'PenTool', label: 'Graphic Design', Icon: PenTool },
    { name: 'Layers', label: 'Print / Lookbook', Icon: Layers },
];

export default function AdminPage() {
    const [products, setProducts] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
    };

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to remove this piece from MERCHÉ?')) {
            await fetch(`/api/products?id=${id}`, { method: 'DELETE' });
            fetchProducts();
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
                setCurrentProduct((prev) => ({ ...prev, image: data.url }));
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
            await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(currentProduct),
            });
            setIsEditing(false);
            setCurrentProduct(null);
            fetchProducts();
        } finally {
            setSaving(false);
        }
    };

    const openEdit = (product = {}) => {
        setUploadError('');
        setCurrentProduct({
            id: product.id || null,
            name: product.name || '',
            tagline: product.tagline || '',
            price: product.price ?? 38,
            description: product.description || '',
            category: product.category || 'DTF T-Shirts',
            color: product.color || '#2563EB',
            iconName: product.iconName || 'Shirt',
            image: product.image || null,
        });
        setIsEditing(true);
    };

    return (
        <div>
            {/* Stats Strip */}
            <div className="admin-stats-grid">
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Published Pieces</div>
                    <div className="admin-stat-value">{products.length}</div>
                </div>
                <div className="admin-stat-card">
                    <div className="admin-stat-label">With Studio Artwork</div>
                    <div className="admin-stat-value accent">
                        {products.filter((p) => p.image).length}
                    </div>
                </div>
                <div className="admin-stat-card">
                    <div className="admin-stat-label">Storefront Status</div>
                    <div className="admin-stat-value">MERCHÉ Live</div>
                </div>
            </div>

            {/* Catalog Table */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <div>
                        <h2>MERCHÉ Catalog</h2>
                        <p>Manage DTF t-shirts, brand merch, web solutions, and design pieces.</p>
                    </div>
                    <button type="button" onClick={() => openEdit()} className="btn-primary">
                        <Plus size={18} /> Upload Art / Merch
                    </button>
                </div>

                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Piece</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>
                                        <div className="admin-piece-cell">
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="admin-thumb"
                                                />
                                            ) : (
                                                <div className="admin-thumb-fallback">
                                                    <Package size={20} />
                                                </div>
                                            )}
                                            <div>
                                                <div className="admin-piece-name">{product.name}</div>
                                                <div className="admin-piece-sub">
                                                    {product.tagline || 'MERCHÉ Studio Edition'}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="admin-cat-pill">{product.category}</span>
                                    </td>
                                    <td className="admin-price">GH₵{product.price}</td>
                                    <td>
                                        <div className="admin-actions">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(product)}
                                                className="admin-icon-btn"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(product.id)}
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

            {/* Add / Edit Modal */}
            <AnimatePresence>
                {isEditing && currentProduct && (
                    <div className="admin-modal-backdrop">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 16 }}
                            className="admin-modal"
                        >
                            <div className="admin-modal-header">
                                <div>
                                    <h2>{currentProduct.id ? 'Edit MERCHÉ Piece' : 'Upload New Art or Merch'}</h2>
                                    <p>Upload your design image and set Ghana Cedi pricing.</p>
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
                                <form id="productForm" onSubmit={handleSave} className="admin-form">
                                    {/* Artwork Upload */}
                                    <div>
                                        <label className="admin-label">Artwork / Merch Photo</label>
                                        <div className="admin-upload-box">
                                            {currentProduct.image ? (
                                                <div className="admin-upload-preview">
                                                    <img src={currentProduct.image} alt="Preview" />
                                                    <button
                                                        type="button"
                                                        onClick={() => setCurrentProduct({ ...currentProduct, image: null })}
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
                                                {uploadError && <p className="admin-error" style={{ textAlign: 'left', marginTop: '4px' }}>{uploadError}</p>}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="admin-form-grid">
                                        <div className="admin-form-full">
                                            <label className="admin-label">Title</label>
                                            <input
                                                type="text"
                                                value={currentProduct.name}
                                                onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                                                className="admin-input"
                                                placeholder="e.g. Cobalt Heavyweight DTF Tee"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="admin-label">Price (GH₵)</label>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={currentProduct.price}
                                                onChange={(e) =>
                                                    setCurrentProduct({
                                                        ...currentProduct,
                                                        price: parseFloat(e.target.value) || 0,
                                                    })
                                                }
                                                className="admin-input"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="admin-label">Category</label>
                                            <select
                                                value={currentProduct.category}
                                                onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                                                className="admin-input"
                                            >
                                                {CATEGORIES.map((cat) => (
                                                    <option key={cat} value={cat}>
                                                        {cat}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="admin-label">Tagline</label>
                                        <input
                                            type="text"
                                            value={currentProduct.tagline}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, tagline: e.target.value })}
                                            className="admin-input"
                                            placeholder="Short editorial subtitle"
                                        />
                                    </div>

                                    <div>
                                        <label className="admin-label">Description</label>
                                        <textarea
                                            rows={3}
                                            value={currentProduct.description}
                                            onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                                            className="admin-input"
                                            placeholder="Materials, print technique, dimensions, or licensing details..."
                                        />
                                    </div>

                                    <div>
                                        <label className="admin-label">Fallback Studio Icon (if no photo)</label>
                                        <div className="admin-icon-chips">
                                            {ICON_OPTIONS.map(({ name, label, Icon }) => (
                                                <button
                                                    key={name}
                                                    type="button"
                                                    onClick={() => setCurrentProduct({ ...currentProduct, iconName: name })}
                                                    className={`admin-icon-chip ${currentProduct.iconName === name ? 'active' : ''}`}
                                                >
                                                    <Icon size={14} /> {label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </form>
                            </div>

                            <div className="admin-modal-footer">
                                <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">
                                    Cancel
                                </button>
                                <button type="submit" form="productForm" disabled={saving || uploading} className="btn-primary">
                                    <Save size={16} /> {saving ? 'Saving...' : 'Save Piece'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
