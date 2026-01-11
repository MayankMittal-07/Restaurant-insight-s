import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const OrderContext = createContext();

export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const [orders, setOrders] = useState([]);

    // Load orders when user changes
    useEffect(() => {
        if (currentUser) {
            const savedOrders = localStorage.getItem(`orders_${currentUser.id}`);
            setOrders(savedOrders ? JSON.parse(savedOrders) : []);
        } else {
            setOrders([]);
        }
    }, [currentUser]);

    const placeOrder = (orderData) => {
        if (!currentUser) return; // Should handle guest order mapping if needed later

        const newOrder = {
            id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            date: new Date().toISOString(),
            status: 'Processing',
            ...orderData
        };

        const updatedOrders = [newOrder, ...orders];
        setOrders(updatedOrders);
        localStorage.setItem(`orders_${currentUser.id}`, JSON.stringify(updatedOrders));

        return newOrder;
    };

    return (
        <OrderContext.Provider value={{ orders, placeOrder }}>
            {children}
        </OrderContext.Provider>
    );
};
