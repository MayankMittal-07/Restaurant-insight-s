import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';
import { menuItems } from '../data/mockData';
import { useCart } from '../context/CartContext';

const Home = () => {
    const featuredItems = menuItems.filter(item => item.popular).slice(0, 3);
    const { addToCart } = useCart();

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 bg-slate-900">
                    {/* Abstract Blue Waves/Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-800/80 to-slate-900/90 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                        alt="Restaurant Interior"
                        className="w-full h-full object-cover opacity-60"
                    />
                </div>

                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
                    >
                        Taste the <span className="text-primary-300">Ocean's</span> Essence
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-primary-100 mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        A culinary journey inspired by the azure depths. Sustainable seafood, exquisite flavors, and an unforgettable atmosphere.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col md:flex-row gap-4 justify-center"
                    >
                        <Link
                            to="/menu"
                            className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30"
                        >
                            Explore Menu <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            to="/reservation"
                            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 rounded-full font-semibold transition-all"
                        >
                            Book a Table
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="py-20 bg-primary-50/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Chef's Favorites</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2">Signature Dishes</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group"
                            >
                                <div className="h-64 overflow-hidden relative">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm flex items-center gap-1">
                                        <Star className="w-3 h-3 text-orange-400 fill-orange-400" /> Popular
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-slate-800">{item.name}</h3>
                                        <span className="text-primary-600 font-bold text-lg">${item.price}</span>
                                    </div>
                                    <p className="text-slate-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                                    <button
                                        onClick={() => addToCart(item)}
                                        className="w-full py-2 border border-primary-200 text-primary-600 rounded-lg hover:bg-primary-600 hover:text-white transition-all font-medium text-sm flex items-center justify-center gap-2"
                                    >
                                        <ShoppingBag className="w-4 h-4" /> Add to Order
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/menu" className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center group">
                            View Full Menu <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
