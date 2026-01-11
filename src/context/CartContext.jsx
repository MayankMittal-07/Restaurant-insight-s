import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Load cart based on user
    useEffect(() => {
        if (currentUser) {
            // Load user specific cart
            const savedCart = localStorage.getItem(`cart_${currentUser.id}`);
            setCartItems(savedCart ? JSON.parse(savedCart) : []);
        } else {
            // Load guest cart
            const savedCart = localStorage.getItem('cart_guest');
            setCartItems(savedCart ? JSON.parse(savedCart) : []);
        }
    }, [currentUser]);

    // Save cart whenever it changes
    useEffect(() => {
        const key = currentUser ? `cart_${currentUser.id}` : 'cart_guest';
        localStorage.setItem(key, JSON.stringify(cartItems));
    }, [cartItems, currentUser]);

    const addToCart = (item) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((i) => i.id === item.id);
            if (existingItem) {
                return prevItems.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prevItems, { ...item, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (itemId) => {
        setCartItems((prevItems) => prevItems.filter((i) => i.id !== itemId));
    };

    const updateQuantity = (itemId, delta) => {
        setCartItems((prevItems) =>
            prevItems.map(item => {
                if (item.id === itemId) {
                    const newQuantity = Math.max(0, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            }).filter(item => item.quantity > 0)
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
            isCartOpen,
            setIsCartOpen
        }}>
            {children}
        </CartContext.Provider>
    );
};
