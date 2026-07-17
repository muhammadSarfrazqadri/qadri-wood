import React from 'react';
import { PenTool, Award, ShieldCheck, Clock } from 'lucide-react';

const CustomFurnitureBanner = () => {
  return (
    <section className="w-full bg-[#2C2520] text-[#FCFBF7] overflow-hidden flex flex-col md:flex-row min-h-[420px]">
      
      {/* LEFT SIDE: WORKSHOP IMAGE */}
      <div 
        className="w-full md:w-1/2 min-h-[250px] md:min-h-full bg-cover bg-center relative"
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.1), rgba(44,37,32,0.8) 95%), url('/images/workshop-bg.jpg')`
        }}
      >
        {/* Subtle layer to merge smoothly into the right container on desktop */}
        <div className="absolute inset-0 bg-black/10 md:bg-transparent" />
      </div>

      {/* RIGHT SIDE: FEATURES & CONTENT */}
      <div className="w-full md:w-1/2 bg-[#2C2520] px-6 py-12 sm:p-16 flex flex-col justify-center space-y-8">
        
        {/* Main Content Info */}
        <div className="space-y-3 max-w-md">
          <h2 className="text-2xl sm:text-3xl font-serif tracking-wide leading-tight">
            Custom Furniture <br />
            <span className="text-[#C49A6C] font-normal italic">Made Just For You</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#FCFBF7]/70 font-light tracking-wide leading-relaxed">
            Share your ideas, we'll design and craft furniture that fits your space and style perfectly.
          </p>
          <div className="pt-2">
            <button className="bg-[#FCFBF7] hover:bg-[#F4EFEA] text-[#2C2520] text-[11px] font-semibold tracking-widest uppercase px-6 py-2.5 transition duration-300 shadow-md">
              GET A QUOTE
            </button>
          </div>
        </div>

        {/* Vertical Features List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-lg border-t border-[#FCFBF7]/10 pt-6">
          
          {/* Feature 1 */}
          <div className="flex items-start gap-3 group">
            <div className="text-[#C49A6C] pt-0.5 group-hover:scale-110 transition-transform">
              <PenTool size={18} strokeWidth={1.8} />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wide text-[#FCFBF7]">Custom Design</h4>
              <p className="text-[11px] text-[#FCFBF7]/50 font-light mt-0.5">Tailored exactly to your blueprint</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-3 group">
            <div className="text-[#C49A6C] pt-0.5 group-hover:scale-110 transition-transform">
              <Award size={18} strokeWidth={1.8} />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wide text-[#FCFBF7]">Premium Quality</h4>
              <p className="text-[11px] text-[#FCFBF7]/50 font-light mt-0.5">Finest seasoned solid wood</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-3 group">
            <div className="text-[#C49A6C] pt-0.5 group-hover:scale-110 transition-transform">
              <ShieldCheck size={18} strokeWidth={1.8} />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wide text-[#FCFBF7]">Perfect Fit</h4>
              <p className="text-[11px] text-[#FCFBF7]/50 font-light mt-0.5">Accurate space measurements</p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex items-start gap-3 group">
            <div className="text-[#C49A6C] pt-0.5 group-hover:scale-110 transition-transform">
              <Clock size={18} strokeWidth={1.8} />
            </div>
            <div>
              <h4 className="text-sm font-medium tracking-wide text-[#FCFBF7]">Timely Delivery</h4>
              <p className="text-[11px] text-[#FCFBF7]/50 font-light mt-0.5">On-time delivery guaranteed</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CustomFurnitureBanner;