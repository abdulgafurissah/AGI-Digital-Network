'use client';

import { CartProvider } from '@/context/CartContext';
import Cart from '@/components/Cart';

export default function Providers({ children }) {
    return (
        <CartProvider>
            {children}
            <Cart />
        </CartProvider>
    );
}
