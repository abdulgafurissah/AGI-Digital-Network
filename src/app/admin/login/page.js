'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock } from 'lucide-react';

export default function AdminLogin() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: 'admin@aginetwork.com', password }),
            });

            const data = await res.json();

            if (res.ok) {
                router.push('/admin');
            } else {
                setError(data.message || 'Login failed');
            }
        } catch {
            setError('An error occurred');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)] p-4">
            <div className="bg-white border border-[var(--border-light)] p-8 rounded-3xl w-full max-w-md shadow-sm">
                <div className="text-center mb-8">
                    <div className="w-14 h-14 bg-[var(--blue-soft)] rounded-2xl flex items-center justify-center mx-auto mb-4 text-[var(--blue)]">
                        <Lock size={24} />
                    </div>
                    <h1 className="text-2xl font-bold text-[var(--ink)]">MERCHÉ Admin Access</h1>
                    <p className="text-sm text-[var(--text-muted)] mt-2">
                        Enter your studio password to upload art and manage merch.
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <input
                            type="password"
                            placeholder="Enter Admin Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-xl px-4 py-3 text-[var(--ink)] focus:border-[var(--blue)] focus:bg-white outline-none transition-colors"
                            required
                        />
                    </div>

                    {error && <p className="text-red-600 text-sm text-center">{error}</p>}

                    <button type="submit" className="w-full btn-primary py-3">
                        Login to Studio
                    </button>
                </form>
            </div>
        </div>
    );
}
