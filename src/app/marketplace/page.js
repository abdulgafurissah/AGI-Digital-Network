'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, ArrowRight, Shirt, Palette, PenTool, Layers, Package, Sparkles, Globe } from 'lucide-react';

const icons = {
    Shirt,
    Palette,
    PenTool,
    Layers,
    Package,
    Sparkles,
    Globe,
};

export default function Marketplace() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(() => {
                setProducts([]);
                setLoading(false);
            });
    }, []);

    const categories = ['All', 'DTF T-Shirts', 'Brand Merch', 'Web Solutions', 'Brand & Design'];

    const filteredProducts = products.filter(product => {
        const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
        const matchesSearch =
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const renderIcon = (iconName) => {
        const IconComponent = icons[iconName] || Package;
        return <IconComponent size={30} />;
    };

    return (
        <div className="marketplace-page">
            <div className="container">
                {/* Header */}
                <div className="mb-12 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        <span className="kicker">
                            <span className="kicker-dot" aria-hidden="true"></span>
                            AGI Network Storefront
                        </span>
                        <h1 className="section-title">
                            MERCH<span className="serif-italic">É</span> Studio
                        </h1>
                        <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                            Curated brand merch, heavyweight DTF t-shirts, tactile print craft, and controlled graphic design systems.
                        </p>
                    </motion.div>
                </div>

                {/* Controls */}
                <div className="controls-container">
                    <div className="category-filters">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="search-container">
                        <Search className="search-icon" size={17} />
                        <input
                            type="text"
                            placeholder="Search merch, DTF tees, designs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="flex justify-center items-center py-20 text-[var(--text-muted)]">
                        Loading MERCHÉ collection...
                    </div>
                ) : (
                    <div className="product-grid">
                        <AnimatePresence mode="popLayout">
                            {filteredProducts.map((product) => (
                                <motion.div
                                    layout
                                    key={product.id}
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                                    className="product-card group"
                                >
                                    <div
                                        style={{ background: product.color || '#2563EB' }}
                                        className="absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-15 rounded-full pointer-events-none transition-opacity duration-500 group-hover:opacity-30"
                                    ></div>

                                    <div className="card-padding">
                                        {product.image ? (
                                            <div className="relative mb-5 rounded-2xl overflow-hidden border border-[var(--border-light)] aspect-[4/3] bg-[var(--bg-secondary)]">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="rating-badge absolute top-3 right-3 bg-white/90 backdrop-blur-sm">
                                                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                                    <span>{product.rating}</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="card-header">
                                                <div className="product-icon group-hover:scale-105 transition-transform duration-300">
                                                    {renderIcon(product.iconName)}
                                                </div>
                                                <div className="rating-badge">
                                                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                                    <span>{product.rating}</span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="product-info">
                                            <h3 className="group-hover:text-[var(--blue)] transition-colors">{product.name}</h3>
                                            <p className="line-clamp-2">{product.description}</p>
                                        </div>

                                        <div className="tags-container">
                                            {product.features?.slice(0, 3).map(tag => (
                                                <span key={tag} className="tag">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="card-footer">
                                            <div className="price">GH₵{product.price}</div>
                                            <Link href={`/marketplace/${product.id}`} className="buy-btn">
                                                View Piece
                                                <ArrowRight size={15} />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {!loading && filteredProducts.length === 0 && (
                    <div className="empty-state">
                        <p>No merch or designs found matching your criteria.</p>
                        <button
                            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                            className="clear-filters"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
