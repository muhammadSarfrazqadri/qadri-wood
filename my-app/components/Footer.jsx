import React from 'react';
import Link from 'next/link';
import { 
  FaFacebook, 
  FaInstagram, 
  FaYoutube,
} from 'react-icons/fa';
import { IoIosMail } from 'react-icons/io';
import { IoLogoWhatsapp } from 'react-icons/io5';
import { FaLocationDot } from 'react-icons/fa6';

const materials = [
  { name: 'Sheesham Wood', color: 'bg-[#5C4033]' },
  { name: 'Oak Wood', color: 'bg-[#B8860B]' },
  { name: 'Walnut Wood', color: 'bg-[#4B3621]' },
  { name: 'Pine Wood', color: 'bg-[#D2B48C]' },
  { name: 'MDF Board', color: 'bg-[#A0522D]' },
  { name: 'Teak Wood', color: 'bg-[#8B5A2B]' }
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#2C2520] text-[#FCFBF7] font-sans">
      
      {/* ================= 1. OUR WOOD / MATERIALS SECTION ================= */}
      <div className="bg-[#FCFBF7] py-16 px-4 sm:px-8 border-b border-[#EADCC9]/30">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2520] tracking-wide">
              Our Wood / Materials
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
              <div className="w-1.5 h-1.5 rotate-45 border border-[#C49A6C] bg-transparent"></div>
              <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
            </div>
          </div>

          {/* Materials Swatches Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {materials.map((mat, index) => (
              <div key={index} className="group flex flex-col items-center space-y-3 cursor-pointer">
                {/* Texture Block */}
                <div className={`w-full aspect-[16/10] ${mat.color} rounded-lg shadow-inner transition-transform duration-300 group-hover:scale-[1.03] border border-black/10 relative overflow-hidden`}>
                  {/* Grain effect overlay overlay layer */}
                  <div className="absolute inset-0 bg-black/5 mix-blend-overlay opacity-40 pattern-grain" />
                </div>
                <span className="text-xs font-semibold tracking-wide text-[#2C2520]/80 group-hover:text-[#8C6D4D] transition-colors">
                  {mat.name}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ================= 2. MID BANNER CALL TO ACTION ================= */}
      <div 
        className="w-full py-16 px-4 sm:px-8 text-center bg-cover bg-center relative"
        style={{ 
          backgroundImage: `linear-gradient(rgba(44,37,32,0.85), rgba(44,37,32,0.85)), url('/images/footer-banner-bg.jpg')`
        }}
      >
        <div className="max-w-2xl mx-auto space-y-5">
          <h3 className="text-2xl sm:text-4xl font-serif tracking-wide leading-tight">
            Transform Your Space With <br />
            <span className="text-[#C49A6C] italic font-normal">Premium Wooden Furniture</span>
          </h3>
          <div className="pt-2">
            <button className="bg-[#C49A6C] hover:bg-[#A37B50] text-[#2C2520] text-xs font-bold tracking-widest uppercase px-8 py-3 transition duration-300">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>

      {/* ================= 3. NEWSLETTER AREA ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 border-b border-[#FCFBF7]/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="text-[#C49A6C] hidden sm:block">
            <IoIosMail size={32} strokeWidth={1.2} />
          </div>
          <div>
            <h4 className="text-base font-serif tracking-wide">Subscribe to Our Newsletter</h4>
            <p className="text-xs text-[#FCFBF7]/50 font-light tracking-wide mt-0.5">Get updates on new arrivals, offers and more.</p>
          </div>
        </div>
        
        {/* Form Input */}
        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-2 max-w-md md:max-w-none">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="bg-[#FCFBF7]/5 border border-[#FCFBF7]/10 px-4 py-2.5 text-sm text-[#FCFBF7] placeholder:text-[#FCFBF7]/30 focus:outline-none focus:border-[#C49A6C] w-full sm:w-64"
          />
          <button className="bg-[#FCFBF7] hover:bg-[#F4EFEA] text-[#2C2520] font-bold text-xs tracking-widest uppercase px-6 py-2.5 transition">
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* ================= 4. MAIN LINKS DIRECTORY ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold tracking-wider uppercase">Qadri</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C49A6C] font-medium -mt-1">Wood Work</span>
          </div>
          <p className="text-xs text-[#FCFBF7]/60 font-light leading-relaxed tracking-wide">
            We craft premium wooden furniture that blends quality, style and durability for your home and office.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-4 text-[#FCFBF7]/70 pt-2">
            <a href="#" className="hover:text-[#C49A6C] transition"><FaFacebook size={16} /></a>
            <a href="#" className="hover:text-[#C49A6C] transition"><FaInstagram size={16} /></a>
            <a href="#" className="hover:text-[#C49A6C] transition"><FaYoutube size={16} /></a>
            <a href="#" className="hover:text-[#C49A6C] transition"><IoLogoWhatsapp size={16} /></a>
            <a href="#" className="hover:text-[#C49A6C] transition"><IoIosMail size={16} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider uppercase border-b border-[#FCFBF7]/10 pb-2">Quick Links</h4>
          <ul className="space-y-2 text-xs text-[#FCFBF7]/60 font-light">
            <li><Link href="/" className="hover:text-[#C49A6C] transition">Home</Link></li>
            <li><Link href="/shop" className="hover:text-[#C49A6C] transition">Shop</Link></li>
            <li><Link href="/about" className="hover:text-[#C49A6C] transition">About Us</Link></li>
            <li><Link href="/custom-furniture" className="hover:text-[#C49A6C] transition">Custom Furniture</Link></li>
            <li><Link href="/contact" className="hover:text-[#C49A6C] transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Categories Directory */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider uppercase border-b border-[#FCFBF7]/10 pb-2">Categories</h4>
          <ul className="space-y-2 text-xs text-[#FCFBF7]/60 font-light">
            <li><Link href="#" className="hover:text-[#C49A6C] transition">Bedroom</Link></li>
            <li><Link href="#" className="hover:text-[#C49A6C] transition">Living Room</Link></li>
            <li><Link href="#" className="hover:text-[#C49A6C] transition">Dining Room</Link></li>
            <li><Link href="#" className="hover:text-[#C49A6C] transition">Office Furniture</Link></li>
            <li><Link href="#" className="hover:text-[#C49A6C] transition">Wardrobes</Link></li>
          </ul>
        </div>

        {/* Contact Us Info */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider uppercase border-b border-[#FCFBF7]/10 pb-2">Contact Us</h4>
          <ul className="space-y-3 text-xs text-[#FCFBF7]/60 font-light">
            <li className="flex items-center gap-2.5">
              <IoLogoWhatsapp size={14} className="text-[#C49A6C]" />
              <span>+92 300 1234567</span>
            </li>
            <li className="flex items-center gap-2.5">
              <IoIosMail size={14} className="text-[#C49A6C]" />
              <span className="break-all">info@qadriwoodwork.com</span>
            </li>
            <li className="flex items-start gap-2.5">
              <FaLocationDot size={14} className="text-[#C49A6C] mt-0.5 shrink-0" />
              <span>Lahore, Pakistan</span>
            </li>
          </ul>
        </div>

      </div>

      {/* ================= 5. COPYRIGHT FOOTER LINE ================= */}
      <div className="bg-black/20 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-[#FCFBF7]/40 font-light">
          <p>© 2026 Qadri Wood Work. All Rights Reserved.</p>
          {/* Payment Badges (Mockup Text Representation) */}
          <div className="flex items-center gap-2 font-mono text-[9px] tracking-widest font-bold text-[#FCFBF7]/60">
            <span className="bg-[#FCFBF7]/5 border border-[#FCFBF7]/10 px-1.5 py-0.5 rounded">VISA</span>
            <span className="bg-[#FCFBF7]/5 border border-[#FCFBF7]/10 px-1.5 py-0.5 rounded">MC</span>
            <span className="bg-[#FCFBF7]/5 border border-[#FCFBF7]/10 px-1.5 py-0.5 rounded">COD</span>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;