'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PIPELINE_STEPS } from './PipelineSteps';

export default function InteractivePipeline() {
    const [activeIdx, setActiveIdx] = useState(0);
    const active = PIPELINE_STEPS[activeIdx];

    return (
        <div className="min-pipeline">
            <div className="min-pipeline-list" role="tablist" aria-label="7-step research automation pipeline">
                {PIPELINE_STEPS.map((step, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                        <button
                            key={step.num}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveIdx(idx)}
                            className={`min-pipeline-item ${isActive ? 'active' : ''}`}
                        >
                            <span className="min-pipeline-num">{step.num}</span>
                            <span className="min-pipeline-title">{step.title}</span>
                        </button>
                    );
                })}
            </div>

            <div className="min-pipeline-detail">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active.num}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        <span className="ra-step-num">Step {active.num} of 07</span>
                        <h3 className="min-detail-heading">{active.title}</h3>
                        <p className="min-detail-copy">{active.desc}</p>
                        <div className="min-detail-output">
                            <span>Deliverable</span>
                            <strong>{active.output}</strong>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
