import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        if (currentUser) {
            const saved = localStorage.getItem(`bookings_${currentUser.id}`);
            setBookings(saved ? JSON.parse(saved) : []);
        } else {
            setBookings([]);
        }
    }, [currentUser]);

    useEffect(() => {
        if (currentUser) {
            localStorage.setItem(`bookings_${currentUser.id}`, JSON.stringify(bookings));
        }
    }, [bookings, currentUser]);

    const addBooking = (bookingDetails) => {
        if (!currentUser) return; // Should ensure user is logged in or handle guest flow appropriately

        const newBooking = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            status: 'Confirmed',
            ...bookingDetails
        };
        setBookings(prev => [newBooking, ...prev]);
    };

    return (
        <BookingContext.Provider value={{ bookings, addBooking }}>
            {children}
        </BookingContext.Provider>
    );
};
