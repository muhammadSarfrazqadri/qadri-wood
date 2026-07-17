"use client";
import React, { useState } from 'react';
import { ShoppingBag, Heart, Truck, ShieldCheck } from 'lucide-react';

export default function ProductDetailsPage({ params }) {
  const [quantity, setQuantity] = useState(1);
  
  // Mock data for single item representation
  const product = {
    title: "Solid Wood Bed",
    price: "PKR 85,000",
    description: "Crafted from premium seasoned Sheesham wood. This bed features a luxury minimalist design built to last generations, providing both structural elegance and modern comfort to your master bedroom.",
    sku: "QWW-BED-004",
    availability: "In Stock",
    images: ['/images/prod-bed.jpg', '/images/cat-bedroom.jpg']
  };

  return (
    <div className="w-full bg-[#FCFBF7] text-[#2C2520] min-h-screen py-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* LEFT COLUMN: IMAGES VISUALS */}
        <div className="space-y-4">
          <div className="w-full aspect-[4/3] bg-[#F4EFEA] border border-[#EADCC9]/30 rounded-xl flex items-center justify-center p-8">
            <img src={product.images[0]} alt={product.title} className="object-contain max-h-full max-w-full" />
          </div>
          {/* Thumbnails Row */}
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((img, index) => (
              <div key={index} className="aspect-square bg-[#F4EFEA] rounded-lg p-2 border border-[#EADCC9]/40 cursor-pointer hover:border-[#8C6D4D]">
                <img src={img} alt="" className="object-contain w-full h-full" />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: PRODUCT CONFIGURATION */}
        <div className="space-y-6">
          <div className="space-y-2 border-b border-[#EADCC9]/40 pb-4">
            <span className="text-xs uppercase tracking-widest text-[#8C6D4D] font-medium">{product.availability}</span>
            <h1 className="text-2xl sm:text-3xl font-serif tracking-wide">{product.title}</h1>
            <p className="text-xl font-bold text-[#8C6D4D]">{product.price}</p>
          </div>

          <p className="text-sm text-[#2C2520]/70 font-light leading-relaxed tracking-wide">
            {product.description}
          </p>

          {/* QUANTITY & ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-4 items-center border-t border-b border-[#EADCC9]/30 py-6">
            <div className="flex items-center border border-[#EADCC9] rounded-md bg-[#F4EFEA]/30">
              <button onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)} className="px-3 py-2 text-sm font-semibold hover:bg-[#EADCC9]/20">-</button>
              <span className="px-4 py-2 text-sm font-medium w-12 text-center">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2 text-sm font-semibold hover:bg-[#EADCC9]/20">+</button>
            </div>

            <button className="flex-1 w-full bg-[#2C2520] hover:bg-[#40352d] text-[#FCFBF7] text-xs font-semibold tracking-widest uppercase py-3.5 px-6 rounded flex items-center justify-center gap-2 transition">
              <ShoppingBag size={16} /> ADD TO CART
            </button>

            <button className="p-3 border border-[#EADCC9] hover:bg-[#F4EFEA] text-[#2C2520] rounded transition">
              <Heart size={18} />
            </button>
          </div>

          {/* META INFO & TRUST BADGES */}
          <div className="space-y-2 text-xs text-[#2C2520]/60 font-light">
            <p><span className="font-medium text-[#2C2520]">SKU:</span> {product.sku}</p>
            <p><span className="font-medium text-[#2C2520]">Category:</span> Bedroom Furniture</p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EADCC9]/20">
            <div className="flex items-center gap-2.5 text-xs text-[#2C2520]/80">
              <Truck size={16} className="text-[#8C6D4D]" />
              <span>Free Shipping above 50k</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#2C2520]/80">
              <ShieldCheck size={16} className="text-[#8C6D4D]" />
              <span>100% Seasoned Solid Wood</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}