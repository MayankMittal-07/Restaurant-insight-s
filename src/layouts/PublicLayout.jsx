import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Github, ShoppingBag, X, Plus, Minus, Trash2, User, LogOut, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const PublicLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
    const { currentUser, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/menu', label: 'Menu' },
        { path: '/reservation', label: 'Book a Table' },
        { path: '/my-bookings', label: 'My Bookings' },
        { path: '/about', label: 'Story' },
    ];

    if (location.pathname === '/login' || location.pathname === '/signup') {
        return <Outlet />;
    }

    return (
        <div className="min-h-screen flex flex-col bg-primary-50 text-slate-800 font-sans">
            {/* Navbar */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary-100 shadow-sm">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="p-2 bg-slate-900 rounded-lg group-hover:bg-slate-800 transition-colors">
                            <Github className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                            Azure Bites
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-sm font-medium transition-colors hover:text-primary-600 relative
                    ${location.pathname === item.path ? 'text-primary-700' : 'text-slate-600'}`}
                            >
                                {item.label}
                                {location.pathname === item.path && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute left-0 right-0 -bottom-1 h-0.5 bg-primary-500 rounded-full"
                                    />
                                )}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        {/* User Logic */}
                        {currentUser ? (
                            <div className="hidden md:flex items-center gap-4">
                                <Link to="/profile" className="text-sm font-semibold text-slate-700 flex items-center gap-2 hover:text-primary-600 transition-colors">
                                    <User className="w-4 h-4 text-primary-500" />
                                    {currentUser.name.split(' ')[0]}
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="text-slate-400 hover:text-red-500"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-2">
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary-600">Login</Link>
                                <Link to="/signup" className="px-4 py-2 text-sm font-bold bg-primary-600 text-white rounded-full hover:bg-primary-700 shadow-lg shadow-primary-500/30 transition-all">Sign Up</Link>
                            </div>
                        )}

                        {/* Cart Trigger */}
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-2 hover:bg-slate-100 rounded-full transition-colors"
                        >
                            <ShoppingBag className="w-6 h-6 text-slate-700" />
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 w-5 h-5 bg-orange-500 text-white text-xs font-bold flex items-center justify-center rounded-full shadow-sm ring-2 ring-white">
                                    {totalItems}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Cart Drawer - Overlay */}
            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
                        />

                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
                        >
                            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-primary-50/50">
                                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    <ShoppingBag className="w-5 h-5" /> Your Order
                                </h2>
                                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                {cartItems.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                                        <ShoppingBag className="w-16 h-16 opacity-20" />
                                        <p>Your cart is empty</p>
                                        <button
                                            onClick={() => setIsCartOpen(false)}
                                            className="px-6 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold hover:bg-primary-200 transition-colors"
                                        >
                                            Browse Menu
                                        </button>
                                    </div>
                                ) : (
                                    cartItems.map((item) => (
                                        <motion.div
                                            layout
                                            key={item.id}
                                            className="flex gap-4 p-3 bg-white border border-slate-100 rounded-xl shadow-sm"
                                        >
                                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="font-semibold text-slate-800 line-clamp-1">{item.name}</h3>
                                                    <p className="text-primary-600 font-bold text-sm">${item.price}</p>
                                                </div>
                                                <div className="flex items-center justify-between mt-2">
                                                    <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="w-6 h-6 flex items-center justify-center bg-white rounded-md shadow-sm hover:text-red-500 disabled:opacity-50"
                                                        >
                                                            <Minus className="w-3 h-3" />
                                                        </button>
                                                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, 1)}
                                                            className="w-6 h-6 flex items-center justify-center bg-white rounded-md shadow-sm hover:text-green-500"
                                                        >
                                                            <Plus className="w-3 h-3" />
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-slate-400 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>

                            {cartItems.length > 0 && (
                                <div className="p-6 border-t border-slate-100 bg-slate-50">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-slate-500">Subtotal</span>
                                        <span className="text-xl font-bold text-slate-800">${totalPrice.toFixed(2)}</span>
                                    </div>
                                    <button className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center gap-2">
                                        <Link to="/checkout" onClick={() => setIsCartOpen(false)} className="flex items-center gap-2 w-full justify-center">
                                            Checkout <ShoppingBag className="w-4 h-4" />
                                        </Link>
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-12">
                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Github className="w-6 h-6 text-white" />
                            <span className="text-xl font-bold">Azure Bites</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Experience the finest culinary delights in a serene, ocean-inspired atmosphere.
                            Fresh ingredients, crafted with passion.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-4 text-slate-200">Contact</h3>
                        <ul className="space-y-2 text-slate-400 text-sm">
                            <li>123 Ocean Drive, Seaside City</li>
                            <li>+1 (555) 123-4567</li>
                            <li>reservations@azurebites.com</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-4 text-slate-200">Hours</h3>
                        <ul className="space-y-2 text-slate-400 text-sm">
                            <li className="flex justify-between"><span>Mon-Fri</span> <span>11am - 10pm</span></li>
                            <li className="flex justify-between"><span>Sat-Sun</span> <span>10am - 11pm</span></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg mb-4 text-slate-200">Follow Us</h3>
                        <div className="flex gap-4">
                            <a href="https://www.instagram.com/__mayank__mittal__/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.instagram.com/__mayank__mittal__/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="https://www.instagram.com/__mayank__mittal__/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="https://www.instagram.com/__mayank__mittal__/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs">
                    © {new Date().getFullYear()} Azure Bites Restaurant. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
