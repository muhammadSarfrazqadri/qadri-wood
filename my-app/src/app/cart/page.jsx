"use client";
import React from 'react';
import Link from 'next/link';
import { Trash2, ArrowLeft } from 'lucide-react';
import { useCart } from '../../../context/CartContext';

export default function CartPage() {
  const { cartItems, removeFromCart, cartSubtotal } = useCart();

  return (
    <div className="w-full bg-[#FCFBF7] text-[#2C2520] min-h-screen py-12 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <h1 className="text-2xl sm:text-3xl font-serif tracking-wide">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-16 bg-[#F4EFEA]/30 border border-dashed border-[#EADCC9] rounded-xl space-y-4">
            <p className="text-sm text-[#2C2520]/60">Your cart is currently empty.</p>
            <Link href="/shop" className="inline-block bg-[#2C2520] text-[#FCFBF7] text-xs font-semibold tracking-widest uppercase px-6 py-3 rounded">
              Return To Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* DYNAMIC ITEMS LIST */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 bg-[#F4EFEA]/30 border border-[#EADCC9]/30 p-4 rounded-xl">
                  <div className="w-20 h-20 bg-[#F4EFEA] border border-[#EADCC9]/20 rounded-lg p-2 flex items-center justify-center shrink-0">
                    <img src={item.image} alt={item.title} className="object-contain max-h-full max-w-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium tracking-wide truncate">{item.title}</h3>
                    <p className="text-xs text-[#8C6D4D] font-bold mt-0.5">PKR {item.price.toLocaleString()}</p>
                    <p className="text-[11px] text-[#2C2520]/50 mt-1">Qty: {item.quantity}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-[#2C2520]/40 hover:text-red-600 transition p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8C6D4D] uppercase hover:underline pt-2">
                <ArrowLeft size={14} /> Continue Shopping
              </Link>
            </div>

            {/* DYNAMIC SUMMARY */}
            <div className="bg-[#F4EFEA]/50 border border-[#EADCC9]/40 p-6 rounded-xl space-y-4">
              <h4 className="text-sm font-semibold tracking-wider uppercase border-b border-[#EADCC9]/40 pb-2">Order Summary</h4>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[#2C2520]/70">
                  <span>Subtotal</span>
                  <span>PKR {cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#2C2520]/70">
                  <span>Shipping</span>
                  <span className="text-green-700 font-medium">FREE</span>
                </div>
                <div className="border-t border-[#EADCC9]/40 pt-3 flex justify-between text-sm font-bold text-[#2C2520]">
                  <span>Total</span>
                  <span className="text-[#8C6D4D]">PKR {cartSubtotal.toLocaleString()}</span>
                </div>
              </div>

              <Link href="/checkout" className="block text-center w-full bg-[#8C6D4D] hover:bg-[#73593f] text-[#FCFBF7] text-xs font-semibold tracking-widest uppercase py-3.5 rounded tracking-wider shadow transition mt-2">
                PROCEED TO CHECKOUT
              </Link>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}