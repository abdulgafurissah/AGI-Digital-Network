'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function GlobalLayout({ children }) {
    const pathname = usePathname();
    // Check if current path is an admin route
    const isAdmin = pathname.startsWith('/admin');

    return (
        <>
            <div className="bg-grid"></div>
            {!isAdmin && <Navbar />}
            {children}
            {!isAdmin && <Footer />}
        </>
    );
}
