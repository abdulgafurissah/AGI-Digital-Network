'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <Link href="/" className="logo">
                    <span className="logo-mark">
                        <Compass size={18} />
                    </span>
                    <span className="logo-text">AGI <span className="highlight">Network</span></span>
                </Link>

                <div className={`nav-links ${isOpen ? 'open' : ''}`}>
                    <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link href="/#services" onClick={() => setIsOpen(false)}>Services</Link>
                    <Link href="/#projects" onClick={() => setIsOpen(false)}>Projects</Link>
                    <Link href="/marketplace" onClick={() => setIsOpen(false)}>MERCHÉ</Link>
                    <Link href="/#contact" onClick={() => setIsOpen(false)}>Contact</Link>
                </div>

                <div className="nav-actions">
                    <Link href="/#contact" className="btn-primary btn-go desktop-btn">
                        Get Started
                        <span className="go-arrow" aria-hidden="true">
                            <ArrowRight size={15} />
                        </span>
                    </Link>
                    <button
                        type="button"
                        className="menu-icon"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
