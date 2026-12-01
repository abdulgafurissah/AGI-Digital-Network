'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, ExternalLink, Compass, Layers } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, href, active }) => (
    <Link href={href} className={`admin-nav-item ${active ? 'active' : ''}`}>
        <Icon size={18} />
        <span>{label}</span>
    </Link>
);

export default function AdminLayout({ children }) {
    const pathname = usePathname();

    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    return (
        <div className="admin-shell">
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <div className="admin-brand-mark">
                        <Compass size={18} />
                    </div>
                    <div>
                        <span className="admin-brand-title">MERCHÉ</span>
                        <span className="admin-brand-sub">Studio Admin</span>
                    </div>
                </div>

                <nav className="admin-nav">
                    <SidebarItem
                        icon={LayoutDashboard}
                        label="Art & Merch"
                        href="/admin"
                        active={pathname === '/admin'}
                    />
                    <SidebarItem
                        icon={Layers}
                        label="Projects"
                        href="/admin/projects"
                        active={pathname.startsWith('/admin/projects')}
                    />
                    <SidebarItem
                        icon={Package}
                        label="View Storefront"
                        href="/marketplace"
                        active={false}
                    />
                </nav>

                <div className="admin-sidebar-footer">
                    <Link href="/" className="admin-back-link">
                        <ExternalLink size={14} /> Back to AGI Network
                    </Link>
                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <h1>MERCHÉ Studio Manager</h1>
                        <p>Upload your artwork, DTF t-shirts, brand merch, and web solutions.</p>
                    </div>

                    <Link href="/marketplace" className="btn-secondary">
                        Open MERCHÉ <ExternalLink size={15} />
                    </Link>
                </header>

                {children}
            </main>
        </div>
    );
}
