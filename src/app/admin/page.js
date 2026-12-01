'use client';

import React, { useState, useEffect } from 'react';
import {
    Plus,
    Edit,
    Trash2,
    Package,
    DollarSign,
    Save,
    X,
    Upload,
    Image as ImageIcon,
    Loader2,
    Shirt,
    Palette,
    PenTool,
    Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
    'DTF Apparel',
    'Brand Merch',
    'Graphic Design',
    'Print & Craft',
    'Identity Kits',
];

const ICON_OPTIONS = [
    { name: 'Shirt', label: 'DTF Tee', Icon: Shirt },
    { name: 'Palette', label: 'Brand Kit', Icon: Palette },
    { name: 'PenTool', label: 'Graphic Design', Icon: PenTool },
    { name: 'Layers', label: 'Print / Art', Icon: Layers },
    { name: 'Package', label: 'Merch Capsule', Icon: Package },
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
            category: product.category || 'DTF Apparel',
            color: product.color || '#2563EB',
            iconName: product.iconName || 'Shirt',
            image: product.image || null,
        });
        setIsEditing(true);
    };

    return (
        <div>
            {/* Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <div className="bg-white border border-[var(--border-light)] p-6 rounded-2xl">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        Published Pieces
                    </div>
                    <div className="text-3xl font-bold text-[var(--ink)]">{products.length}</div>
                </div>
                <div className="bg-white border border-[var(--border-light)] p-6 rounded-2xl">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        With Custom Artwork
                    </div>
                    <div className="text-3xl font-bold text-[var(--blue)]">
                        {products.filter((p) => p.image).length}
                    </div>
                </div>
                <div className="bg-white border border-[var(--border-light)] p-6 rounded-2xl">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        Storefront
                    </div>
                    <div className="text-lg font-bold text-[var(--ink)]">MERCHÉ Live</div>
                </div>
            </div>

            {/* Catalog Table */}
            <div className="bg-white border border-[var(--border-light)] rounded-2xl overflow-hidden shadow-sm">
                <div className="p-6 border-b border-[var(--border-light)] flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-[var(--ink)]">MERCHÉ Catalog</h2>
                        <p className="text-sm text-[var(--text-muted)]">
                            Upload artwork, DTF tees, print pieces, and brand designs.
                        </p>
                    </div>
                    <button onClick={() => openEdit()} className="btn-primary text-sm">
                        <Plus size={18} /> Upload Art / Merch
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[var(--bg-secondary)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
                                <th className="p-5 font-semibold">Piece</th>
                                <th className="p-5 font-semibold">Category</th>
                                <th className="p-5 font-semibold">Price</th>
                                <th className="p-5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-light)]">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-[var(--bg-secondary)]/60 transition-colors">
                                    <td className="p-5">
                                        <div className="flex items-center gap-3">
                                            {product.image ? (
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-12 h-12 rounded-xl object-cover border border-[var(--border-light)] shrink-0"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 rounded-xl bg-[var(--blue-soft)] text-[var(--blue)] flex items-center justify-center shrink-0">
                                                    <Package size={20} />
                                                </div>
                                            )}
                                            <div>
                                                <div className="font-semibold text-[var(--ink)]">{product.name}</div>
                                                <div className="text-xs text-[var(--text-muted)] line-clamp-1">
                                                    {product.tagline || 'MERCHÉ Studio Edition'}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-5">
                                        <span className="px-3 py-1 rounded-full bg-[var(--bg-secondary)] text-xs font-medium border border-[var(--border-light)] text-[var(--ink)]">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="p-5 font-bold text-[var(--ink)]">${product.price}</td>
                                    <td className="p-5 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => openEdit(product)}
                                                className="p-2 text-[var(--text-muted)] hover:text-[var(--blue)] hover:bg-[var(--blue-soft)] rounded-lg transition-all"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 text-[var(--text-muted)] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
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
                    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[2000] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 16 }}
                            className="bg-white border border-[var(--border-light)] rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
                        >
                            <div className="p-6 border-b border-[var(--border-light)] flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-bold text-[var(--ink)]">
                                        {currentProduct.id ? 'Edit MERCHÉ Piece' : 'Upload New Art or Merch'}
                                    </h2>
                                    <p className="text-sm text-[var(--text-muted)]">
                                        Upload your design image and set pricing details.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="p-2 hover:bg-[var(--bg-secondary)] rounded-full transition-colors text-[var(--ink)]"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="overflow-y-auto p-6 md:p-8">
                                <form id="productForm" onSubmit={handleSave} className="space-y-6">
                                    {/* Artwork Upload */}
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-[var(--ink)]">
                                            Artwork / Merch Photo
                                        </label>
                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl border border-dashed border-[var(--border-light)] bg-[var(--bg-secondary)]">
                                            {currentProduct.image ? (
                                                <div className="relative">
                                                    <img
                                                        src={currentProduct.image}
                                                        alt="Preview"
                                                        className="w-24 h-24 rounded-xl object-cover border border-[var(--border-light)] bg-white"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setCurrentProduct({ ...currentProduct, image: null })}
                                                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[var(--ink)] text-white flex items-center justify-center text-xs"
                                                        title="Remove image"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="w-24 h-24 rounded-xl bg-white border border-[var(--border-light)] flex items-center justify-center text-[var(--text-muted)] shrink-0">
                                                    <ImageIcon size={28} />
                                                </div>
                                            )}

                                            <div className="flex-1">
                                                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--ink)] text-white text-sm font-medium cursor-pointer hover:bg-[var(--blue)] transition-colors">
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
                                                <p className="text-xs text-[var(--text-muted)] mt-2">
                                                    PNG, JPG, WEBP, or SVG up to 10MB.
                                                </p>
                                                {uploadError && (
                                                    <p className="text-xs text-red-600 mt-1">{uploadError}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium mb-2 text-[var(--ink)]">
                                                Title
                                            </label>
                                            <input
                                                type="text"
                                                value={currentProduct.name}
                                                onChange={(e) =>
                                                    setCurrentProduct({ ...currentProduct, name: e.target.value })
                                                }
                                                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-xl p-3 text-[var(--ink)] focus:border-[var(--blue)] focus:bg-white outline-none transition-all"
                                                placeholder="e.g. Cobalt Heavyweight DTF Tee"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2 text-[var(--ink)]">
                                                Price ($)
                                            </label>
                                            <div className="relative">
                                                <DollarSign
                                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                                                    size={16}
                                                />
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
                                                    className="w-full bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-xl p-3 pl-9 text-[var(--ink)] focus:border-[var(--blue)] focus:bg-white outline-none transition-all"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2 text-[var(--ink)]">
                                                Category
                                            </label>
                                            <select
                                                value={currentProduct.category}
                                                onChange={(e) =>
                                                    setCurrentProduct({ ...currentProduct, category: e.target.value })
                                                }
                                                className="w-full bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-xl p-3 text-[var(--ink)] focus:border-[var(--blue)] focus:bg-white outline-none"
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
                                        <label className="block text-sm font-medium mb-2 text-[var(--ink)]">
                                            Tagline
                                        </label>
                                        <input
                                            type="text"
                                            value={currentProduct.tagline}
                                            onChange={(e) =>
                                                setCurrentProduct({ ...currentProduct, tagline: e.target.value })
                                            }
                                            className="w-full bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-xl p-3 text-[var(--ink)] focus:border-[var(--blue)] focus:bg-white outline-none transition-all"
                                            placeholder="Short editorial subtitle"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-[var(--ink)]">
                                            Description
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={currentProduct.description}
                                            onChange={(e) =>
                                                setCurrentProduct({ ...currentProduct, description: e.target.value })
                                            }
                                            className="w-full bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-xl p-3 text-[var(--ink)] focus:border-[var(--blue)] focus:bg-white outline-none transition-all"
                                            placeholder="Materials, print technique, dimensions, or licensing details..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-[var(--ink)]">
                                            Fallback Studio Icon (if no photo)
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {ICON_OPTIONS.map(({ name, label, Icon }) => (
                                                <button
                                                    key={name}
                                                    type="button"
                                                    onClick={() =>
                                                        setCurrentProduct({ ...currentProduct, iconName: name })
                                                    }
                                                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                                                        currentProduct.iconName === name
                                                            ? 'bg-[var(--ink)] text-white border-[var(--ink)]'
                                                            : 'bg-[var(--bg-secondary)] text-[var(--ink)] border-[var(--border-light)]'
                                                    }`}
                                                >
                                                    <Icon size={15} /> {label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </form>
                            </div>

                            <div className="p-6 border-t border-[var(--border-light)] flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="btn-secondary text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    form="productForm"
                                    disabled={saving || uploading}
                                    className="btn-primary text-sm"
                                >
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
