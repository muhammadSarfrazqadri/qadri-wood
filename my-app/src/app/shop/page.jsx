"use client";
import React, { useState, useEffect } from 'react';
import { FaSlidersH } from 'react-icons/fa';
import { useCart } from '../../../context/CartContext';
import { ShoppingBagIcon } from 'lucide-react';
import { supabase } from '../../lib/SupabaseClient'; // Supabase client instance import karein

export default function ShopPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [maxPrice, setMaxPrice] = useState(150000);
    const { addToCart } = useCart();

    // Database se products fetch karne ka logic
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('products')
                    .select('*');

                if (error) throw error;
                setProducts(data || []);
            } catch (error) {
                console.error('Error fetching products from Supabase:', error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Filter Logic (Jo data Supabase se aya uspar query filter chalega)
    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesPrice = Number(product.price) <= maxPrice;
        return matchesCategory && matchesPrice;
    });

    return (
        <div className="w-full bg-[#FCFBF7] text-[#2C2520] min-h-screen py-10 px-4 sm:px-8">
            <div className="max-w-7xl mx-auto">

                {/* PAGE BREADCRUMB & TITLE */}
                <div className="mb-8 space-y-1">
                    <p className="text-xs tracking-widest uppercase text-[#8C6D4D]">Home / Shop</p>
                    <h1 className="text-3xl font-serif tracking-wide">Our Collection</h1>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* LEFT SIDEBAR: FILTERS */}
                    <aside className="w-full lg:w-1/4 space-y-8 bg-[#F4EFEA]/50 p-6 rounded-xl border border-[#EADCC9]/30 h-fit">
                        <div>
                            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 flex items-center gap-2">
                                <FaSlidersH size={16} /> Filter By Category
                            </h3>
                            <div className="space-y-2.5 text-sm">
                                {['All', 'Bedroom', 'Living Room', 'Dining Room', 'Wardrobes', 'Office'].map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`block w-full text-left transition-colors py-1 ${
                                            selectedCategory === cat 
                                            ? 'text-[#8C6D4D] font-semibold' 
                                            : 'text-[#2C2520]/70 hover:text-[#2C2520]'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* PRICE RANGE FILTER */}
                        <div className="border-t border-[#EADCC9]/40 pt-6">
                            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4">Price Range</h3>
                            <input
                                type="range"
                                min="20000"
                                max="150000"
                                step="5000"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="w-full accent-[#8C6D4D]"
                            />
                            <div className="flex justify-between text-xs text-[#2C2520]/60 mt-2 font-medium">
                                <span>PKR 20,000</span>
                                <span className="text-[#8C6D4D]">Max: PKR {maxPrice.toLocaleString()}</span>
                            </div>
                        </div>
                    </aside>

                    {/* RIGHT SIDE: PRODUCTS GRID */}
                    <main className="w-full lg:w-3/4">
                        {loading ? (
                            /* Minimalist Loading Skeletons */
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                {[...Array(3)].map((_, idx) => (
                                    <div key={idx} className="flex flex-col space-y-3 p-3 animate-pulse">
                                        <div className="w-full aspect-[4/3] bg-[#F4EFEA] rounded-lg" />
                                        <div className="h-3 bg-[#F4EFEA] w-1/4 rounded" />
                                        <div className="h-4 bg-[#F4EFEA] w-3/4 rounded" />
                                        <div className="h-3 bg-[#F4EFEA] w-1/3 rounded" />
                                    </div>
                                ))}
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="text-center py-20 text-[#2C2520]/50 text-xs tracking-wider">
                                No premium items match your selected filters.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <div key={product.id} className="group flex flex-col space-y-3 bg-[#FCFBF7] border border-[#EADCC9]/20 rounded-xl p-3 hover:shadow-md transition-all duration-300 relative">
                                        
                                        {/* PRODUCT IMAGE CONTAINER */}
                                        <div className="w-full aspect-[4/3] bg-[#F4EFEA] rounded-lg overflow-hidden flex items-center justify-center p-4 relative">
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="object-contain max-h-full max-w-full group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                            
                                            {/* DESKTOP HOVER BUTTON */}
                                            <div className="absolute inset-0 bg-[#2C2520]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <button
                                                    onClick={() => addToCart(product, 1)}
                                                    className="bg-[#8C6D4D] hover:bg-[#2C2520] text-[#FCFBF7] p-3 rounded-full shadow-md flex items-center justify-center transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                                                    title="Add to Cart"
                                                >
                                                    <ShoppingBagIcon size={18} />
                                                </button>
                                            </div>
                                        </div>

                                        {/* PRODUCT DETAILS */}
                                        <div className="px-1 space-y-1">
                                            <span className="text-[10px] uppercase tracking-widest text-[#8C6D4D] font-medium">{product.category}</span>
                                            <h2 className="text-sm font-medium tracking-wide truncate group-hover:text-[#8C6D4D] transition-colors">{product.title}</h2>
                                            
                                            <div className="flex justify-between items-center pt-0.5">
                                                <p className="text-xs font-bold text-[#2C2520]">PKR {Number(product.price).toLocaleString()}</p>
                                                
                                                {/* MOBILE RESPONSIVE QUICK ADD */}
                                                <button 
                                                    onClick={() => addToCart(product, 1)}
                                                    className="lg:hidden text-[11px] font-bold text-[#8C6D4D] hover:text-[#2C2520] border border-[#EADCC9] px-2 py-0.5 rounded bg-[#FCFBF7] transition"
                                                >
                                                    + Add
                                                </button>
                                            </div>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        )}
                    </main>

                </div>
            </div>
        </div>
    );
}