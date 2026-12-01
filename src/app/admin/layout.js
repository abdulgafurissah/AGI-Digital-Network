'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, ExternalLink, Compass } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, href, active }) => (
    <Link
        href={href}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            active
                ? 'bg-[var(--ink)] text-white shadow-sm'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--ink)]'
        }`}
    >
        <Icon size={19} />
        <span className="font-medium text-sm">{label}</span>
    </Link>
);

export default function AdminLayout({ children }) {
    const pathname = usePathname();

    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-[var(--bg-secondary)] flex flex-col lg:flex-row">
            {/* Sidebar */}
            <aside className="lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:w-68 bg-white border-b lg:border-b-0 lg:border-r border-[var(--border-light)] p-6 z-40 flex flex-col gap-6">
                <div className="flex items-center justify-between lg:justify-start gap-3 px-1">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-[var(--ink)] text-white rounded-xl flex items-center justify-center">
                            <Compass size={18} />
                        </div>
                        <div>
                            <span className="font-bold text-lg tracking-tight text-[var(--ink)] block leading-none">
                                MERCHÉ
                            </span>
                            <span className="text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                                Studio Admin
                            </span>
                        </div>
                    </div>
                </div>

                <nav className="flex lg:flex-col gap-2 overflow-x-auto">
                    <SidebarItem
                        icon={LayoutDashboard}
                        label="Art & Merch"
                        href="/admin"
                        active={pathname === '/admin'}
                    />
                    <SidebarItem
                        icon={Package}
                        label="View Storefront"
                        href="/marketplace"
                        active={false}
                    />
                </nav>

                <div className="hidden lg:block mt-auto pt-4 border-t border-[var(--border-light)]">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--blue)]"
                    >
                        <ExternalLink size={14} /> Back to AGI Network
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 lg:ml-68 p-5 md:p-8 max-w-full">
                <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-[var(--ink)]">
                            MERCHÉ Studio Manager
                        </h1>
                        <p className="text-sm text-[var(--text-muted)]">
                            Upload your artwork, DTF apparel, graphic designs, and brand merch.
                        </p>
                    </div>

                    <Link href="/marketplace" className="btn-secondary text-sm">
                        Open MERCHÉ <ExternalLink size={15} />
                    </Link>
                </header>

                {children}
            </main>
        </div>
    );
}
