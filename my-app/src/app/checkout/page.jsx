"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Truck, ClipboardList } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', postalCode: '', paymentMethod: 'cod'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan aap order placement API call kar sakte hain
    router.push('/checkout/success');
  };

  return (
    <div className="w-full bg-[#FCFBF7] text-[#2C2520] min-h-screen py-12 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-serif tracking-wide mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT: SHIPPING & BILLING DETAILS */}
          <div className="lg:col-span-2 space-y-6 bg-[#F4EFEA]/30 border border-[#EADCC9]/30 p-6 rounded-xl">
            <h2 className="text-sm font-semibold tracking-wider uppercase border-b border-[#EADCC9]/40 pb-2 flex items-center gap-2">
              <Truck size={16} /> Shipping Information
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">First Name *</label>
                <input required type="text" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" 
                  onChange={e => setFormData({...formData, firstName: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Last Name *</label>
                <input required type="text" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">Email Address *</label>
                <input required type="email" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Phone Number *</label>
                <input required type="tel" placeholder="e.g., 03001234567" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">Street Address *</label>
              <input required type="text" placeholder="House number and street name" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">City *</label>
                <input required type="text" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5">Postal Code</label>
                <input type="text" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
              </div>
            </div>
          </div>

          {/* RIGHT: PAYMENT METHOD & PLACE ORDER */}
          <div className="space-y-6">
            <div className="bg-[#F4EFEA]/50 border border-[#EADCC9]/40 p-6 rounded-xl space-y-4">
              <h2 className="text-sm font-semibold tracking-wider uppercase border-b border-[#EADCC9]/40 pb-2 flex items-center gap-2">
                <CreditCard size={16} /> Payment Method
              </h2>

              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 bg-[#FCFBF7] border border-[#EADCC9] rounded cursor-pointer transition hover:border-[#8C6D4D]">
                  <input type="radio" name="payment" value="cod" defaultChecked onChange={() => setFormData({...formData, paymentMethod: 'cod'})} className="accent-[#8C6D4D]" />
                  <div className="text-xs">
                    <p className="font-semibold">Cash on Delivery (COD)</p>
                    <p className="text-[#2C2520]/50 mt-0.5">Pay with cash upon delivery.</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-[#FCFBF7] border border-[#EADCC9]/40 opacity-60 rounded cursor-not-allowed">
                  <input disabled type="radio" name="payment" value="bank" className="accent-[#8C6D4D]" />
                  <div className="text-xs">
                    <p className="font-semibold">Direct Bank Transfer (Online)</p>
                    <p className="text-[#2C2520]/50 mt-0.5">Temporarily unavailable.</p>
                  </div>
                </label>
              </div>

              <div className="border-t border-[#EADCC9]/40 pt-4 text-xs space-y-2">
                <div className="flex justify-between font-bold text-sm">
                  <span>Total Payable:</span>
                  <span className="text-[#8C6D4D]">PKR 85,000</span>
                </div>
              </div>

              <button type="submit" className="w-full bg-[#2C2520] hover:bg-[#40352d] text-[#FCFBF7] text-xs font-semibold tracking-widest uppercase py-3.5 rounded shadow transition">
                PLACE ORDER
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}