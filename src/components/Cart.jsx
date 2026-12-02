'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { ShoppingCart, X, Plus, Minus, Trash2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const pathname = usePathname();
    const {
        cart,
        isCartOpen,
        setIsCartOpen,
        removeFromCart,
        updateQuantity,
        cartTotal,
        cartCount
    } = useCart();

    const [email, setEmail] = React.useState('');
    const [isProcessing, setIsProcessing] = React.useState(false);

    const handleCheckout = async () => {
        setIsProcessing(true);
        try {
            const res = await fetch('/api/paystack/initialize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email,
                    amount: cartTotal,
                    metadata: { cart }
                })
            });
            const data = await res.json();
            if (data.status && data.data.authorization_url) {
                window.location.href = data.data.authorization_url;
            } else {
                alert('Payment initialization failed: ' + (data.message || 'Unknown error'));
                setIsProcessing(false);
            }
        } catch (error) {
            console.error(error);
            alert('Checkout failed.');
            setIsProcessing(false);
        }
    };

    // Only show cart button on shop pages or if there are items in the cart
    const isMarketplace = pathname.startsWith('/shop') || pathname.startsWith('/marketplace');

    if (!isMarketplace && cart.length === 0) return null;

    return (
        <>
            {/* Floating Cart Button */}
            {isMarketplace && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="fixed bottom-8 right-8 z-50 bg-[var(--accent-blue)] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(59,130,246,0.5)] flex items-center justify-center hover:scale-110 transition-transform"
                    onClick={() => setIsCartOpen(true)}
                >
                    <ShoppingCart size={24} />
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-[var(--bg-primary)]">
                            {cartCount}
                        </span>
                    )}
                </motion.button>
            )}

            {/* Cart Sidebar Overlay */}
            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1001]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full max-w-md bg-[var(--bg-secondary)] border-l border-[var(--border-light)] z-[1002] shadow-2xl flex flex-col"
                        >
                            {/* Header */}
                            <div className="p-6 border-b border-[var(--border-light)] flex justify-between items-center bg-[var(--bg-primary)]">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <ShoppingCart size={20} /> Your Cart ({cartCount})
                                </h2>
                                <button
                                    onClick={() => setIsCartOpen(false)}
                                    className="p-2 hover:bg-[rgba(255,255,255,0.1)] rounded-full transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Items */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {cart.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-[var(--text-muted)] text-center">
                                        <ShoppingCart size={48} className="mb-4 opacity-20" />
                                        <p>Your cart is empty.</p>
                                        <button
                                            onClick={() => setIsCartOpen(false)}
                                            className="mt-4 text-[var(--accent-blue)] hover:underline"
                                        >
                                            Browse Marketplace
                                        </button>
                                    </div>
                                ) : (
                                    cart.map((item) => (
                                        <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[var(--border-light)]">
                                            <div className="w-20 h-20 rounded-lg bg-[var(--bg-primary)] flex items-center justify-center border border-[var(--border-light)] text-[var(--accent-blue)]">
                                                {/* Placeholder for icon/image if passed as component it might fail in localStorage, better to use simple strings or SVGs in real app. For now we assume we just show a box */}
                                                <ShoppingCart size={24} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold mb-1">{item.name}</h3>
                                                <div className="text-[var(--accent-blue)] font-bold mb-3">GH₵{item.price}</div>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex items-center gap-2 bg-[var(--bg-primary)] rounded-lg p-1 border border-[var(--border-light)]">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="p-1 hover:text-[var(--accent-blue)] transition-colors"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="p-1 hover:text-[var(--accent-blue)] transition-colors"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors ml-auto"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Footer */}
                            {cart.length > 0 && (
                                <div className="p-6 border-t border-[var(--border-light)] bg-[var(--bg-primary)]">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-[var(--text-muted)]">Subtotal</span>
                                        <span className="text-2xl font-bold">GH₵{cartTotal}</span>
                                    </div>

                                    <div className="space-y-4">
                                        {!email && (
                                            <input
                                                type="email"
                                                placeholder="Enter your email to checkout"
                                                className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--border-light)] rounded-lg p-3 outline-none focus:border-[var(--accent-blue)]"
                                                onBlur={(e) => setEmail(e.target.value)}
                                            />
                                        )}
                                        <button
                                            onClick={handleCheckout}
                                            disabled={isProcessing || !email}
                                            className="w-full btn-primary py-4 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isProcessing ? (
                                                <>Processing... <Loader2 className="animate-spin" size={20} /></>
                                            ) : (
                                                'Checkout with Paystack'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Cart;
