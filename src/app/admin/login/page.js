'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, ArrowRight, ArrowLeft } from 'lucide-react';

export default function AdminLogin() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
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
                setError(data.message || 'Invalid password. Please try again.');
            }
        } catch {
            setError('Connection error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">
            <div className="admin-login-card">
                <div className="admin-login-header">
                    <div className="admin-login-icon">
                        <Lock size={24} />
                    </div>
                    <h1>MERCHÉ Studio Access</h1>
                    <p>Sign in to upload artwork, DTF tees, and web solutions.</p>
                </div>

                <form onSubmit={handleLogin} className="admin-login-form">
                    <div>
                        <label className="admin-label" htmlFor="admin-password">
                            Studio Password
                        </label>
                        <input
                            id="admin-password"
                            type="password"
                            placeholder="Enter studio password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="admin-input"
                            required
                        />
                    </div>

                    {error && <p className="admin-error">{error}</p>}

                    <button type="submit" className="btn-primary btn-go w-full" disabled={loading}>
                        {loading ? 'Signing in...' : 'Login to Studio'}
                        <span className="go-arrow" aria-hidden="true">
                            <ArrowRight size={15} />
                        </span>
                    </button>
                </form>

                <div style={{ marginTop: '24px', textAlign: 'center' }}>
                    <Link href="/marketplace" className="admin-back-link">
                        <ArrowLeft size={14} /> Back to MERCHÉ Storefront
                    </Link>
                </div>
            </div>
        </div>
    );
}
