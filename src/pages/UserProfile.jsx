import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { User, ShoppingBag, CreditCard, Gift, HelpCircle, MessageSquare, LogOut, MapPin, ChevronRight, Package } from 'lucide-react';
import { motion } from 'framer-motion';

const UserProfile = () => {
    const { currentUser, logout } = useAuth();
    const { orders } = useOrder();
    const [activeTab, setActiveTab] = useState('profile');

    if (!currentUser) return <div className="p-10 text-center">Please log in to view your profile.</div>;

    const tabs = [
        { id: 'profile', label: 'Profile Information', icon: User },
        { id: 'orders', label: 'My Orders', icon: ShoppingBag },
        { id: 'payments', label: 'Saved Payments', icon: CreditCard },
        { id: 'giftcards', label: 'Gift Cards', icon: Gift },
        { id: 'help', label: 'Help Center', icon: HelpCircle },
        { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    ];

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="container mx-auto max-w-6xl">
                <h1 className="text-3xl font-bold text-slate-800 mb-8">My Account</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="lg:w-1/4">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 bg-slate-50">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-xl">
                                        {currentUser.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800">{currentUser.name}</p>
                                        <p className="text-xs text-slate-500">{currentUser.email}</p>
                                    </div>
                                </div>
                            </div>
                            <nav className="p-2">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors
                       ${activeTab === tab.id
                                                ? 'bg-primary-50 text-primary-700'
                                                : 'text-slate-600 hover:bg-slate-50'}`}
                                    >
                                        <tab.icon className="w-5 h-5" />
                                        {tab.label}
                                    </button>
                                ))}
                                {currentUser.email === 'admin@gmail.com' && (
                                    <button
                                        onClick={() => window.location.href = '/admin/dashboard'}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-lg text-white bg-slate-900 hover:bg-slate-800 transition-colors mt-2 border-t border-slate-100 shadow-md"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-dashboard"><rect width="7" height="9" x="3" y="3" /><rect width="7" height="5" x="14" y="3" /><rect width="7" height="9" x="14" y="12" /><rect width="7" height="5" x="3" y="16" /></svg>
                                        Admin Dashboard
                                    </button>
                                )}
                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 transition-colors mt-2 border-t border-slate-100"
                                >
                                    <LogOut className="w-5 h-5" />
                                    Logout
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 min-h-[500px]">
                            {/* Profile Tab */}
                            {activeTab === 'profile' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <User className="w-6 h-6 text-primary-500" /> Personal Information
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-600">Full Name</label>
                                            <input type="text" value={currentUser.name} readOnly className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-500" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-600">Email Address</label>
                                            <input type="email" value={currentUser.email} readOnly className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-500" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-600">Phone Number</label>
                                            <input type="tel" placeholder="+1 (555) 000-0000" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-600">Gender</label>
                                            <select className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none">
                                                <option>Select Gender</option>
                                                <option>Male</option>
                                                <option>Female</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <button className="mt-8 px-6 py-2 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors">
                                        Save Changes
                                    </button>
                                </motion.div>
                            )}

                            {/* Orders Tab */}
                            {activeTab === 'orders' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <ShoppingBag className="w-6 h-6 text-primary-500" /> My Orders
                                    </h2>
                                    {orders.length === 0 ? (
                                        <div className="text-center py-12">
                                            <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                            <p className="text-slate-500">You haven't placed any orders yet.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-6">
                                            {orders.map(order => (
                                                <div key={order.id} className="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                                                    <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-wrap justify-between items-center gap-4">
                                                        <div>
                                                            <p className="text-xs text-slate-500 uppercase font-semibold">Order ID</p>
                                                            <p className="text-sm font-bold text-slate-800">{order.id}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-xs text-slate-500 uppercase font-semibold">Date</p>
                                                            <p className="text-sm text-slate-700">{formatDate(order.date)}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-xs text-slate-500 uppercase font-semibold">Total</p>
                                                            <p className="text-sm font-bold text-slate-800">${order.total ? order.total.toFixed(2) : '0.00'}</p>
                                                        </div>
                                                        <div>
                                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                                                order.status === 'Processing' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                                                                }`}>
                                                                {order.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="p-4">
                                                        {order.items && order.items.map((item, idx) => (
                                                            <div key={idx} className="flex items-center gap-4 mb-2 last:mb-0">
                                                                <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover" />
                                                                <div className="flex-1">
                                                                    <p className="font-semibold text-slate-800 text-sm">{item.name}</p>
                                                                    <p className="text-slate-500 text-xs">Qty: {item.quantity}</p>
                                                                </div>
                                                                <span className="font-medium text-slate-700">${(item.price * item.quantity).toFixed(2)}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    {order.address && (
                                                        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 text-sm text-slate-600 flex items-start gap-2">
                                                            <MapPin className="w-4 h-4 mt-0.5 text-slate-400" />
                                                            <span>
                                                                {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pincode}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {/* Other Tabs (Placeholders for now) */}
                            {/* Payments Tab */}
                            {activeTab === 'payments' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <CreditCard className="w-6 h-6 text-primary-500" /> Saved Payments
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-4 border border-slate-200 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-lg relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                                <CreditCard className="w-32 h-32" />
                                            </div>
                                            <div className="relative z-10">
                                                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Debit Card</p>
                                                <p className="font-bold text-lg tracking-widest mb-6">4532 •••• •••• 9012</p>
                                                <div className="flex justify-between items-end">
                                                    <div>
                                                        <p className="text-xs text-slate-400 uppercase">Card Holder</p>
                                                        <p className="font-medium">{currentUser.name.toUpperCase()}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xs text-slate-400 uppercase">Expires</p>
                                                        <p className="font-medium">12/25</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="p-4 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:border-primary-500 hover:text-primary-600 transition-colors h-full min-h-[180px]">
                                            <span className="bg-slate-100 p-3 rounded-full mb-2">
                                                <ChevronRight className="w-6 h-6 rotate-90" />
                                            </span>
                                            <span className="font-bold">Add New Card</span>
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {/* Gift Cards Tab */}
                            {activeTab === 'giftcards' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <Gift className="w-6 h-6 text-primary-500" /> Gift Cards
                                    </h2>
                                    <div className="bg-primary-50 p-6 rounded-xl border border-primary-100 mb-8 flex items-center justify-between">
                                        <div>
                                            <h3 className="text-slate-800 font-bold text-lg">Total Balance</h3>
                                            <p className="text-slate-500 text-sm">Available to use on next order</p>
                                        </div>
                                        <p className="text-3xl font-bold text-primary-600">$0.00</p>
                                    </div>
                                    <div className="bg-white border border-slate-200 rounded-xl p-6">
                                        <h3 className="font-bold text-slate-800 mb-4">Redeem Gift Card</h3>
                                        <div className="flex gap-4">
                                            <input type="text" placeholder="Enter 16-digit voucher code" className="flex-1 p-3 border border-slate-300 rounded-lg outline-none focus:border-primary-500" />
                                            <button className="px-6 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800">Check</button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* Help Center Tab */}
                            {activeTab === 'help' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <HelpCircle className="w-6 h-6 text-primary-500" /> Help Center
                                    </h2>
                                    <div className="space-y-4">
                                        {[
                                            { q: "How do I track my order?", a: "You can track your order in real-time from the 'My Orders' section in your profile." },
                                            { q: "Can I change my delivery address?", a: "Address changes are only allowed before the restaurant starts preparing your food. Please contact support immediately." },
                                            { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards, UPI, and Cash on Delivery." },
                                            { q: "How do I cancel my booking?", a: "Go to 'My Bookings', select the reservation you want to cancel, and click the 'Cancel' button." }
                                        ].map((faq, idx) => (
                                            <div key={idx} className="border border-slate-200 rounded-lg p-4 cursor-pointer hover:bg-slate-50 transition-colors">
                                                <h3 className="font-bold text-slate-800 mb-2">{faq.q}</h3>
                                                <p className="text-slate-600 text-sm">{faq.a}</p>
                                            </div>
                                        ))}
                                        <button className="w-full py-3 bg-primary-100 text-primary-700 font-bold rounded-lg mt-4 hover:bg-primary-200 transition-colors">
                                            Chat with Support
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {/* Feedback Tab */}
                            {activeTab === 'feedback' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                        <MessageSquare className="w-6 h-6 text-primary-500" /> Send Feedback
                                    </h2>
                                    <div className="max-w-xl">
                                        <div className="mb-4">
                                            <label className="block text-sm font-bold text-slate-700 mb-2">How was your experience?</label>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map(star => (
                                                    <button key={star} className="w-10 h-10 rounded-full border border-slate-300 hover:bg-yellow-50 hover:border-yellow-400 hover:text-yellow-500 flex items-center justify-center transition-colors">
                                                        ★
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Your Comments</label>
                                            <textarea rows="5" placeholder="Tell us what you liked or how we can improve..." className="w-full p-3 border border-slate-300 rounded-lg outline-none focus:border-primary-500 resize-none"></textarea>
                                        </div>
                                        <button onClick={() => alert('Thank you for your feedback!')} className="px-8 py-3 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors shadow-lg">
                                            Submit Feedback
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
