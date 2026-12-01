'use client';

import React, { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ArrowLeft, Star, ShoppingCart, Shield, Shirt, Palette, PenTool, Layers, Package, Sparkles, CheckCircle, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const icons = {
    Shirt,
    Palette,
    PenTool,
    Layers,
    Package,
    Sparkles,
    Globe,
};

export default function ProductPage({ params }) {
    const unwrappedParams = use(params);
    const router = useRouter();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                const list = Array.isArray(data) ? data : [];
                const found = list.find(p => p.id === parseInt(unwrappedParams.id));
                if (found) setProduct(found);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [unwrappedParams.id]);

    if (loading) {
        return (
            <div className="min-h-screen pt-[120px] pb-20 container flex items-center justify-center text-[var(--text-muted)]">
                Loading MERCHÉ piece...
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen pt-[140px] pb-20 container text-center">
                <h1 className="section-title">Piece not found</h1>
                <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                    This MERCHÉ item may have been archived or moved.
                </p>
                <button onClick={() => router.push('/marketplace')} className="btn-primary">
                    Return to MERCHÉ
                </button>
            </div>
        );
    }

    const ProductIcon = icons[product.iconName] || Package;

    return (
        <div className="marketplace-page overflow-x-hidden">
            <div className="container relative z-10">
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--ink)] mb-8 transition-colors group"
                    style={{ background: 'transparent' }}
                >
                    <div className="p-2 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-light)] group-hover:border-[var(--ink)] transition-colors">
                        <ArrowLeft size={16} />
                    </div>
                    <span className="font-medium">Back to MERCHÉ</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
                    <div className="lg:col-span-5">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                            className="sticky top-28"
                        >
                            <div
                                className="relative aspect-square rounded-3xl overflow-hidden border border-[var(--border-light)] flex items-center justify-center"
                                style={{
                                    background: 'linear-gradient(155deg, #FFFFFF 0%, #F6F8FB 60%, #DBEAFE 100%)',
                                    boxShadow: '0 26px 56px -30px rgba(10, 13, 20, 0.2)',
                                }}
                            >
                                {product.image ? (
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="p-12 rounded-full bg-white border border-[var(--border-light)] shadow-sm text-[var(--blue)]">
                                        <ProductIcon size={76} />
                                    </div>
                                )}

                                <div className="absolute bottom-5 left-5 right-5 flex justify-between gap-2">
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 border border-[var(--border-light)] text-xs font-medium text-[var(--ink)]">
                                        MERCHÉ Studio
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 border border-[var(--border-light)] text-xs font-medium text-[var(--accent-green)]">
                                        <Shield size={14} /> Studio Verified
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                        >
                            <div className="flex flex-wrap items-center gap-3 mb-6">
                                <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-[var(--border-light)] bg-[var(--blue-soft)] text-[var(--blue-deep)]">
                                    {product.category}
                                </span>
                                <div className="flex items-center gap-1 text-yellow-400">
                                    <Star size={16} fill="currentColor" />
                                    <span className="text-sm font-bold text-[var(--ink)]">{product.rating}</span>
                                    <span className="text-sm text-[var(--text-muted)] ml-1">
                                        ({product.reviews} verified reviews)
                                    </span>
                                </div>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight text-[var(--ink)]">
                                {product.name}
                            </h1>
                            <p className="text-xl text-[var(--text-muted)] mb-8 leading-relaxed max-w-2xl">
                                {product.tagline}
                            </p>

                            <div className="p-6 rounded-2xl bg-white border border-[var(--border-light)] mb-10 inline-flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
                                <div>
                                    <div className="text-sm text-[var(--text-muted)] mb-1">Studio Price</div>
                                    <div className="text-4xl font-bold text-[var(--ink)]">GH₵{product.price}</div>
                                </div>
                                <div className="h-12 w-[1px] bg-[var(--border-light)] hidden md:block"></div>
                                <div className="flex flex-col gap-2">
                                    <span className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                                        <CheckCircle size={15} className="text-[var(--blue)]" /> Custom Brand Ready
                                    </span>
                                    <span className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                                        <CheckCircle size={15} className="text-[var(--blue)]" /> Studio Quality Guarantee
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 mb-12">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="btn-primary py-4 px-8 text-base flex items-center justify-center gap-3"
                                >
                                    <ShoppingCart size={20} /> Add to Cart
                                </button>
                                <button
                                    onClick={() => router.push('/#contact')}
                                    className="btn-secondary py-4 px-8 text-base"
                                >
                                    Request Custom Branding
                                </button>
                            </div>

                            <div className="border-b border-[var(--border-light)] mb-8">
                                <div className="flex gap-8">
                                    {['Overview', 'Craft & Specs'].map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab.toLowerCase())}
                                            style={{ background: 'transparent' }}
                                            className={`pb-4 text-sm font-semibold transition-colors relative ${
                                                activeTab === tab.toLowerCase()
                                                    ? 'text-[var(--ink)]'
                                                    : 'text-[var(--text-muted)] hover:text-[var(--ink)]'
                                            }`}
                                        >
                                            {tab}
                                            {activeTab === tab.toLowerCase() && (
                                                <motion.div
                                                    className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--blue)]"
                                                    layoutId="activeTab"
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="min-h-[180px]">
                                {activeTab === 'overview' && (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                                        <p className="text-[var(--text-muted)] leading-relaxed mb-8">
                                            {product.description}
                                        </p>
                                        <h3 className="text-lg font-bold text-[var(--ink)] mb-4">Craft Highlights</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {product.features?.map((feature, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[var(--border-light)]"
                                                >
                                                    <CheckCircle size={16} className="text-[var(--blue)] mt-0.5 shrink-0" />
                                                    <span className="text-sm font-medium text-[var(--ink)]">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'craft & specs' && (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {product.specs &&
                                                Object.entries(product.specs).map(([key, value]) => (
                                                    <div key={key} className="p-4 rounded-xl border border-[var(--border-light)] bg-white">
                                                        <div className="text-xs uppercase text-[var(--text-muted)] tracking-wider mb-1">
                                                            {key}
                                                        </div>
                                                        <div className="font-semibold text-[var(--ink)]">{value}</div>
                                                    </div>
                                                ))}
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
