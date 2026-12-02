'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MinimalFaq({ faqs }) {
    const [openId, setOpenId] = useState(faqs?.[0]?.id || null);

    return (
        <div className="min-faq-list">
            {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                    <div key={faq.id} className="min-faq-row">
                        <button
                            type="button"
                            className="min-faq-trigger"
                            aria-expanded={isOpen}
                            onClick={() => setOpenId(isOpen ? null : faq.id)}
                        >
                            <span>{faq.question}</span>
                            {isOpen ? <Minus size={18} color="#0F766E" /> : <Plus size={18} color="#475569" />}
                        </button>
                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                                    style={{ overflow: 'hidden' }}
                                >
                                    <p className="min-faq-answer">{faq.answer}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}
