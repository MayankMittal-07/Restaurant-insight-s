import React from 'react';
import { useBooking } from '../context/BookingContext';
import { Calendar, Clock, User, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MyBookings = () => {
    const { bookings } = useBooking();

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-800 mb-8">My Reservations</h1>

                {bookings.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                        <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-slate-700 mb-2">No bookings yet</h2>
                        <p className="text-slate-500 mb-8">You haven't made any table reservations yet.</p>
                        <Link
                            to="/reservation"
                            className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                        >
                            Book a Table
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {bookings.map((booking) => (
                            <motion.div
                                key={booking.id}
                                initial={{ opacity: 0, y: 10 }}
                                amount={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-xl shadow-sm border-l-4 border-primary-500 overflow-hidden"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                                                {booking.status}
                                            </span>
                                            <h3 className="text-xl font-bold text-slate-800">{booking.date}</h3>
                                        </div>
                                        <div className="text-right text-slate-500 text-sm">
                                            Ref: #{booking.id.slice(-6)}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="flex items-center gap-3 text-slate-600">
                                            <Clock className="w-5 h-5 text-primary-400" />
                                            <span>{booking.time}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-600">
                                            <User className="w-5 h-5 text-primary-400" />
                                            <span>{booking.guests} Guests</span>
                                        </div>
                                        {booking.notes && (
                                            <div className="flex items-center gap-3 text-slate-600 md:col-span-3 bg-slate-50 p-3 rounded-lg">
                                                <MessageSquare className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                                <span className="text-sm italic">"{booking.notes}"</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
