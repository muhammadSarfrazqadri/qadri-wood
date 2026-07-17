'use client'
import React from 'react';
import Link from 'next/link';
import { 
  Search, 
  User, 
  Heart, 
  ShoppingBag, 
  Menu, 
  ShoppingBagIcon
} from 'lucide-react'; // icons ke liye lucide-react best hai, aap manually SVG bhi laga sakte hain.
import { useCart } from '../context/CartContext';

const NavBar = () => {
const { totalQuantity } = useCart();
  return (
      <header className="w-full bg-[#FCFBF7] text-[#2C2520] font-sans border-b border-[#EADCC9]/50 sticky top-0 z-50">
      
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#2C2520] text-[#FCFBF7] text-xs py-2 px-4 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="tracking-wide text-center sm:text-left">
          Free Delivery on orders above PKR 50,000
        </p>
        <div className="flex gap-4 items-center opacity-90 text-[11px] sm:text-xs">
          <Link href="/track-order" className="hover:underline transition">Track Order</Link>
          <span className="opacity-40">|</span>
          <Link href="/about" className="hover:underline transition">About Us</Link>
          <span className="opacity-40">|</span>
          <Link href="/contact" className="hover:underline transition">Contact Us</Link>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex justify-between items-center">
        
        {/* LOGO AREA */}
        <Link href="/" className="flex flex-col items-start select-none">
          <span className="text-xl sm:text-2xl font-serif font-bold tracking-wider text-[#2C2520] uppercase">
            Qadri
          </span>
          <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase -mt-1 text-[#8C6D4D] font-medium">
            Wood Work
          </span>
        </Link>

        {/* DESKTOP NAVIGATION LINKS */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link href="/" className="hover:text-[#8C6D4D] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-[#8C6D4D]">
            HOME
          </Link>
          <div className="group relative cursor-pointer hover:text-[#8C6D4D] transition-colors flex items-center gap-1">
            <span>SHOP</span>
            <span className="text-[10px] opacity-70">▼</span>
            {/* Dropdown can go here */}
          </div>
          <div className="group relative cursor-pointer hover:text-[#8C6D4D] transition-colors flex items-center gap-1">
            <span>CATEGORIES</span>
            <span className="text-[10px] opacity-70">▼</span>
          </div>
          <Link href="/custom-furniture" className="hover:text-[#8C6D4D] transition-colors">
            CUSTOM FURNITURE
          </Link>
          <Link href="/blog" className="hover:text-[#8C6D4D] transition-colors">
            BLOG
          </Link>
          <Link href="/contact" className="hover:text-[#8C6D4D] transition-colors">
            CONTACT
          </Link>
        </nav>

        {/* RIGHT SIDE ICONS */}
        <div className="flex items-center gap-4 sm:gap-6 text-[#2C2520]">
          <button className="hover:text-[#8C6D4D] transition-colors p-1" aria-label="Search">
            <Search size={20} strokeWidth={1.8} />
          </button>
          
          <Link href="/account" className="hover:text-[#8C6D4D] transition-colors p-1" aria-label="Account">
            <User size={20} strokeWidth={1.8} />
          </Link>
          
          <Link href="/wishlist" className="hover:text-[#8C6D4D] transition-colors p-1 relative" aria-label="Wishlist">
            <Heart size={20} strokeWidth={1.8} />
          </Link>
          
          <Link href="/cart" className="hover:text-[#8C6D4D] transition-colors p-1 relative flex items-center">
  <ShoppingBagIcon size={20} strokeWidth={1.8} />
  {totalQuantity > 0 && (
    <span className="absolute -top-1 -right-1 bg-[#8C6D4D] text-[#FCFBF7] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
      {totalQuantity}
    </span>
  )}
</Link>

          {/* MOBILE MENU BUTTON */}
          <button className="md:hidden hover:text-[#8C6D4D] transition-colors p-1" aria-label="Menu">
            <Menu size={22} />
          </button>
        </div>

      </div>
    </header>
  );
};

export default NavBar;