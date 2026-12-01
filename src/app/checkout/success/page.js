'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, XCircle, Loader2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CheckoutSuccess({ searchParams }) {
    const unwrappedParams = use(searchParams);
    const router = useRouter();
    const { clearCart } = useCart();
    const [status, setStatus] = useState('verifying'); // verifying, success, failed
    const [message, setMessage] = useState('Verifying your payment...');

    useEffect(() => {
        const reference = unwrappedParams.reference;

        if (!reference) {
            setStatus('failed');
            setMessage('No payment reference found.');
            return;
        }

        const verifyPayment = async () => {
            try {
                const res = await fetch(`/api/paystack/verify?reference=${reference}`);
                const data = await res.json();

                if (data.status && data.data.status === 'success') {
                    setStatus('success');
                    setMessage('Payment successful! Your order has been confirmed.');
                    clearCart();
                } else {
                    setStatus('failed');
                    setMessage(data.message || 'Payment verification failed.');
                }
            } catch (error) {
                setStatus('failed');
                setMessage('An error occurred while verifying payment.');
            }
        };

        verifyPayment();
    }, [unwrappedParams.reference, clearCart]);

    return (
        <div className="min-h-screen pt-[120px] pb-20 container flex items-center justify-center">
            <div className="bg-[var(--bg-card)] border border-[var(--border-light)] p-12 rounded-3xl max-w-lg w-full text-center">

                {status === 'verifying' && (
                    <>
                        <Loader2 className="animate-spin text-[var(--accent-blue)] mx-auto mb-6" size={64} />
                        <h1 className="text-2xl font-bold mb-2">Verifying Payment</h1>
                        <p className="text-[var(--text-muted)]">{message}</p>
                    </>
                )}

                {status === 'success' && (
                    <>
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/50">
                            <CheckCircle className="text-green-500" size={40} />
                        </div>
                        <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
                        <p className="text-[var(--text-muted)] mb-8">{message}</p>
                        <div className="flex flex-col gap-3">
                            <Link href="/marketplace" className="btn-primary py-3 flex items-center justify-center gap-2">
                                Continue Shopping <ArrowRight size={18} />
                            </Link>
                            <Link href="/" className="py-3 text-[var(--text-muted)] hover:text-white transition-colors">
                                Go Home
                            </Link>
                        </div>
                    </>
                )}

                {status === 'failed' && (
                    <>
                        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/50">
                            <XCircle className="text-red-500" size={40} />
                        </div>
                        <h1 className="text-3xl font-bold mb-4">Payment Failed</h1>
                        <p className="text-[var(--text-muted)] mb-8">{message}</p>
                        <div className="flex flex-col gap-3">
                            <Link href="/marketplace" className="btn-primary py-3">
                                Try Again
                            </Link>
                            <Link href="/#contact" className="py-3 text-[var(--text-muted)] hover:text-white transition-colors">
                                Contact Support
                            </Link>
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}
