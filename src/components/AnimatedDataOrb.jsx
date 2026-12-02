'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedDataOrb() {
    return (
        <div
            aria-hidden="true"
            style={{
                position: 'relative',
                width: '100%',
                maxWidth: '460px',
                height: '86px',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
            }}
        >
            {/* Continuously rotating & pulsing minimalist pipeline orb */}
            <div style={{ position: 'relative', width: '64px', height: '64px', flexShrink: 0 }}>
                <motion.svg
                    viewBox="0 0 64 64"
                    width="64"
                    height="64"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    style={{ position: 'absolute', inset: 0 }}
                >
                    <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="rgba(15, 118, 110, 0.25)"
                        strokeWidth="1.5"
                        strokeDasharray="6 6"
                    />
                    <circle cx="32" cy="4" r="3.5" fill="#0F766E" />
                    <circle cx="60" cy="32" r="2.5" fill="#0B1F3A" />
                </motion.svg>

                <motion.svg
                    viewBox="0 0 64 64"
                    width="64"
                    height="64"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    style={{ position: 'absolute', inset: 0 }}
                >
                    <circle
                        cx="32"
                        cy="32"
                        r="18"
                        fill="none"
                        stroke="rgba(11, 31, 58, 0.22)"
                        strokeWidth="1.5"
                        strokeDasharray="10 5"
                    />
                    <circle cx="32" cy="14" r="3" fill="#0284C7" />
                </motion.svg>

                <motion.div
                    animate={{ scale: [1, 1.25, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: '12px',
                        height: '12px',
                        marginTop: '-6px',
                        marginLeft: '-6px',
                        borderRadius: '999px',
                        background: '#0F766E',
                        boxShadow: '0 0 16px rgba(15, 118, 110, 0.45)',
                    }}
                />
            </div>

            {/* Subtle live flow status bar */}
            <div style={{ display: 'grid', gap: '4px', fontSize: '0.82rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--ink)', letterSpacing: '0.01em' }}>
                    Live Research Pipeline
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                    <span>Survey</span>
                    <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ color: '#0F766E', fontWeight: 700 }}
                    >
                        &rarr;
                    </motion.span>
                    <span>Clean</span>
                    <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.8, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ color: '#0F766E', fontWeight: 700 }}
                    >
                        &rarr;
                    </motion.span>
                    <span>Story</span>
                </div>
            </div>
        </div>
    );
}
