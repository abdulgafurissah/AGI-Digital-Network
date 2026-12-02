'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Work', href: '/work' },
    { label: 'Insights', href: '/insights' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
            <div className="container nav-content">
                <Link href="/" className="logo">
                    <span className="logo-mark">
                        <Compass size={18} />
                    </span>
                    <span className="logo-text">AGI <span className="highlight">Network</span></span>
                </Link>

                <div className={`nav-links ${isOpen ? 'open' : ''}`}>
                    {NAV_ITEMS.map((item) => {
                        const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                aria-current={isActive ? 'page' : undefined}
                                style={isActive ? { color: 'var(--accent-text)', fontWeight: 600 } : undefined}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="nav-actions">
                    <Link href="/contact?type=sample-report" className="btn-primary btn-go desktop-btn">
                        Book a Free Sample Report
                        <span className="go-arrow" aria-hidden="true">
                            <ArrowRight size={15} />
                        </span>
                    </Link>
                    <button
                        type="button"
                        className="menu-icon"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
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
