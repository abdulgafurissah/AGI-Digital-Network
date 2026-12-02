'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    Inbox,
    FileSpreadsheet,
    BarChart3,
    Briefcase,
    Package,
    ExternalLink,
    LogOut,
    Compass,
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, href, active }) => (
    <Link href={href} className={`admin-nav-item ${active ? 'active' : ''}`}>
        <Icon size={18} />
        <span>{label}</span>
    </Link>
);

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const router = useRouter();

    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/admin/login');
    };

    return (
        <div className="admin-shell">
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <div className="admin-brand-mark">
                        <Compass size={18} />
                    </div>
                    <div>
                        <span className="admin-brand-title">AGI Network</span>
                        <span className="admin-brand-sub">Research CMS</span>
                    </div>
                </div>

                <nav className="admin-nav">
                    <SidebarItem
                        icon={Inbox}
                        label="Overview & Leads"
                        href="/admin"
                        active={pathname === '/admin'}
                    />
                    <SidebarItem
                        icon={FileSpreadsheet}
                        label="Case Studies"
                        href="/admin/case-studies"
                        active={pathname.startsWith('/admin/case-studies')}
                    />
                    <SidebarItem
                        icon={BarChart3}
                        label="Data Stories"
                        href="/admin/data-stories"
                        active={pathname.startsWith('/admin/data-stories')}
                    />
                    <SidebarItem
                        icon={Briefcase}
                        label="Services & FAQs"
                        href="/admin/services"
                        active={pathname.startsWith('/admin/services')}
                    />
                    <SidebarItem
                        icon={Package}
                        label="Shop (MERCHÉ)"
                        href="/admin/shop"
                        active={pathname.startsWith('/admin/shop')}
                    />
                </nav>

                <div className="admin-sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <Link href="/" className="admin-back-link">
                        <ExternalLink size={14} /> View Public Site
                    </Link>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="admin-back-link"
                        style={{ background: 'transparent', textAlign: 'left', padding: 0 }}
                    >
                        <LogOut size={14} /> Sign Out
                    </button>
                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <h1>AGI Network CMS</h1>
                        <p>Manage case studies, data stories, services, FAQs, leads, and shop inventory.</p>
                    </div>

                    <Link href="/work" className="btn-secondary">
                        View Live Work <ExternalLink size={15} />
                    </Link>
                </header>

                {children}
            </main>
        </div>
    );
}
