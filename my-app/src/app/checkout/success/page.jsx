import React from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <div className="w-full bg-[#FCFBF7] text-[#2C2520] min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6 bg-[#F4EFEA]/30 border border-[#EADCC9]/30 p-8 rounded-xl">
        <div className="flex justify-center text-[#8C6D4D]">
          <CheckCircle size={56} strokeWidth={1.5} />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-serif tracking-wide">Thank You For Your Order!</h1>
          <p className="text-xs text-[#2C2520]/60 font-light leading-relaxed">
            Your order has been placed successfully. A confirmation email along with the invoice detail details will be sent to you shortly.
          </p>
        </div>

        <div className="bg-[#FCFBF7] p-4 rounded-lg border border-[#EADCC9]/40 text-left text-xs space-y-1.5 font-light">
          <p><span className="font-semibold">Order ID:</span> #QWW-2026-8941</p>
          <p><span className="font-semibold">Estimated Delivery:</span> 7 - 10 Working Days</p>
          <p><span className="font-semibold">Payment Status:</span> Cash on Delivery</p>
        </div>

        <div className="pt-2">
          <Link href="/shop" className="inline-block bg-[#8C6D4D] hover:bg-[#73593f] text-[#FCFBF7] text-xs font-semibold tracking-widest uppercase px-8 py-3 rounded transition shadow">
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    </div>
  );
}