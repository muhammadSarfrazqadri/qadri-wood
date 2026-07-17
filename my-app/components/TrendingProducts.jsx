import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const bestSellers = [
  { id: 1, title: 'King Size Bed', price: 'PKR 110,000', image: '/images/best-bed.jpg' },
  { id: 2, title: 'Dressing Table', price: 'PKR 40,000', image: '/images/best-dressing.jpg' },
  { id: 3, title: 'Wooden Sofa Set', price: 'PKR 65,000', image: '/images/best-sofa.jpg' },
];

const newArrivals = [
  { id: 1, title: 'Sliding Wardrobe', price: 'PKR 105,000', image: '/images/new-wardrobe.jpg' },
  { id: 2, title: 'Center Table', price: 'PKR 25,000', image: '/images/new-center.jpg' },
  { id: 3, title: 'Study Table', price: 'PKR 30,000', image: '/images/new-study.jpg' },
];

const TrendingProducts = () => {
  return (
    <section className="w-full bg-[#FCFBF7] py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* ================= BEST SELLERS COLUMN ================= */}
        <div className="space-y-6 relative group/best">
          {/* Header */}
          <div className="flex justify-between items-baseline border-b border-[#EADCC9]/40 pb-3">
            <h2 className="text-xl font-serif text-[#2C2520] tracking-wide relative after:absolute after:bottom-[-13px] after:left-0 after:w-16 after:h-[2px] after:bg-[#8C6D4D]">
              Best Sellers
            </h2>
            <Link href="/best-sellers" className="text-xs text-[#8C6D4D] font-medium tracking-wider uppercase hover:underline">
              View All
            </Link>
          </div>

          {/* Product Items Slider Row */}
          <div className="relative grid grid-cols-3 gap-4">
            {bestSellers.map((product) => (
              <div key={product.id} className="group/item flex flex-col space-y-2 cursor-pointer">
                <div className="w-full aspect-[4/5] bg-[#F4EFEA] border border-[#EADCC9]/20 rounded-lg overflow-hidden flex items-center justify-center p-3">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="object-contain max-h-full max-w-full transition-transform duration-500 group-hover/item:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="px-0.5">
                  <h3 className="text-[13px] font-medium text-[#2C2520] tracking-wide truncate group-hover/item:text-[#8C6D4D] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-xs font-bold text-[#8C6D4D] mt-0.5">
                    {product.price}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Inline Little Next Arrow for Slider Vibe */}
            <button className="absolute -right-3 top-[40%] -translate-y-1/2 w-7 h-7 rounded-full bg-[#FCFBF7] text-[#2C2520] border border-[#EADCC9] shadow flex items-center justify-center opacity-0 group-hover/best:opacity-100 transition-opacity hidden sm:flex hover:bg-[#F4EFEA]">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* ================= NEW ARRIVALS COLUMN ================= */}
        <div className="space-y-6 relative group/new">
          {/* Header */}
          <div className="flex justify-between items-baseline border-b border-[#EADCC9]/40 pb-3">
            <h2 className="text-xl font-serif text-[#2C2520] tracking-wide relative after:absolute after:bottom-[-13px] after:left-0 after:w-16 after:h-[2px] after:bg-[#8C6D4D]">
              New Arrivals
            </h2>
            <Link href="/new-arrivals" className="text-xs text-[#8C6D4D] font-medium tracking-wider uppercase hover:underline">
              View All
            </Link>
          </div>

          {/* Product Items Slider Row */}
          <div className="relative grid grid-cols-3 gap-4">
            {newArrivals.map((product) => (
              <div key={product.id} className="group/item flex flex-col space-y-2 cursor-pointer">
                <div className="w-full aspect-[4/5] bg-[#F4EFEA] border border-[#EADCC9]/20 rounded-lg overflow-hidden flex items-center justify-center p-3">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="object-contain max-h-full max-w-full transition-transform duration-500 group-hover/item:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="px-0.5">
                  <h3 className="text-[13px] font-medium text-[#2C2520] tracking-wide truncate group-hover/item:text-[#8C6D4D] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-xs font-bold text-[#8C6D4D] mt-0.5">
                    {product.price}
                  </p>
                </div>
              </div>
            ))}

            {/* Inline Little Next Arrow for Slider Vibe */}
            <button className="absolute -right-3 top-[40%] -translate-y-1/2 w-7 h-7 rounded-full bg-[#FCFBF7] text-[#2C2520] border border-[#EADCC9] shadow flex items-center justify-center opacity-0 group-hover/new:opacity-100 transition-opacity hidden sm:flex hover:bg-[#F4EFEA]">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrendingProducts;