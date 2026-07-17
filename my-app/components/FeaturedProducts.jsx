"use client";
import React, { useEffect, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { supabase } from '../src/lib/SupabaseClient'; // Import Supabase instance

const FeaturedProducts = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetching data from Supabase Table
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
        console.error('Error fetching data from Supabase:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="w-full bg-[#FCFBF7] py-16 text-center text-sm font-light text-[#2C2520]/60">
        Loading exquisite collection...
      </div>
    );
  }

  return (
    <section className="w-full bg-[#FCFBF7] py-16 px-4 sm:px-8 relative">
      <div className="max-w-7xl mx-auto relative group/slider">
        
        {/* SECTION HEADING */}
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2520] tracking-wide">
            Featured Products
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
            <div className="w-1.5 h-1.5 rotate-45 border border-[#C49A6C] bg-transparent"></div>
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="relative">
          {products.length === 0 ? (
            <p className="text-center text-xs text-[#2C2520]/50">No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {products.map((product) => (
                <div key={product.id} className="group flex flex-col space-y-3 cursor-pointer relative">
                  
                  {/* PRODUCT IMAGE CONTAINER */}
                  <div className="w-full aspect-[4/3] bg-[#F4EFEA] border border-[#EADCC9]/30 rounded-lg overflow-hidden flex items-center justify-center p-4 relative">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="object-contain max-h-full max-w-full transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* FLOATING QUICK ADD BUTTON */}
                    <div className="absolute inset-0 bg-[#2C2520]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product, 1);
                        }}
                        className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-[#8C6D4D] hover:bg-[#2C2520] text-white p-3 rounded-full shadow-lg flex items-center justify-center"
                        title="Add to Cart"
                      >
                        <ShoppingBag size={14} />
                      </button>
                    </div>
                  </div>

                  {/* PRODUCT INFO */}
                  <div className="space-y-1 px-1">
                    <h3 className="text-sm font-medium text-[#2C2520] tracking-wide line-clamp-1 group-hover:text-[#8C6D4D] transition-colors">
                      {product.title}
                    </h3>
                    
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-bold text-[#8C6D4D] tracking-wider">
                        PKR {Number(product.price).toLocaleString()}
                      </p>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product, 1);
                        }}
                        className="lg:hidden text-[11px] font-bold text-[#2C2520] hover:text-[#8C6D4D] border border-[#EADCC9] px-2 py-0.5 rounded bg-[#FCFBF7] transition"
                      >
                        + Add
                      </button>
                    </div>

                    {/* RATINGS & REVIEWS */}
                    <div className="flex items-center gap-1 pt-0.5">
                      <div className="flex items-center text-[#C49A6C]">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={11} 
                            fill={i < product.rating ? "#C49A6C" : "transparent"} 
                            strokeWidth={1.5}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#2C2520]/50 font-sans font-medium">
                        ({String(product.reviews).padStart(2, '0')})
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* SLIDER CONTROLS */}
          <button className="absolute -left-4 top-[35%] -translate-y-1/2 w-9 h-9 rounded-full bg-[#FCFBF7] text-[#2C2520] border border-[#EADCC9] shadow-md flex items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 z-10 hidden lg:flex hover:bg-[#F4EFEA]">
            <ChevronLeft size={18} />
          </button>
          <button className="absolute -right-4 top-[35%] -translate-y-1/2 w-9 h-9 rounded-full bg-[#FCFBF7] text-[#2C2520] border border-[#EADCC9] shadow-md flex items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300 z-10 hidden lg:flex hover:bg-[#F4EFEA]">
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;