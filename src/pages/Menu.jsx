import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuItems } from '../data/mockData';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const categories = ["All", "Starters", "Mains", "Desserts", "Drinks"];

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const { addToCart } = useCart();
    const [addedItem, setAddedItem] = useState(null);

    const filteredItems = activeCategory === "All"
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    const handleAddToCart = (item) => {
        addToCart(item);
        setAddedItem(item.id);
        setTimeout(() => setAddedItem(null), 1000);
    };

    return (
        <div className="bg-primary-50 min-h-screen py-12">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Our Menu</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Discover our curated selection of fine dishes, crafted with the freshest ingredients and culinary passion.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
                ${activeCategory === cat
                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30 scale-105'
                                    : 'bg-white text-slate-600 hover:bg-white/80 hover:text-primary-600 shadow-sm'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col group"
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                                        <span className="text-white font-medium text-sm">{item.category}</span>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-lg font-bold text-slate-800">{item.name}</h3>
                                        <span className="text-primary-600 font-bold">${item.price}</span>
                                    </div>
                                    <p className="text-slate-500 text-sm mb-6 flex-1">{item.description}</p>

                                    <button
                                        onClick={() => handleAddToCart(item)}
                                        className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg transition-all duration-300 font-medium text-sm border
                      ${addedItem === item.id
                                                ? 'bg-green-500 border-green-500 text-white'
                                                : 'bg-slate-50 border-transparent text-slate-700 hover:bg-primary-600 hover:text-white group-hover:shadow-md'
                                            }`}
                                    >
                                        {addedItem === item.id ? (
                                            <>
                                                <Check className="w-4 h-4" /> Added
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingBag className="w-4 h-4" /> Add to Order
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredItems.length === 0 && (
                    <div className="text-center py-20 text-slate-400">
                        <p>No items found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Menu;
