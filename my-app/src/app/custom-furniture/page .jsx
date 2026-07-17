"use client";
import React from 'react';
import { ClipboardList, Upload } from 'lucide-react';

export default function CustomFurniturePage() {
  return (
    <div className="w-full bg-[#FCFBF7] text-[#2C2520] min-h-screen py-12 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header Text */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <h1 className="text-3xl font-serif tracking-wide">Bespoke Custom Orders</h1>
          <p className="text-xs sm:text-sm text-[#2C2520]/60 font-light leading-relaxed">
            Have a specific dimensions or design inspiration in mind? Share the details with our expert artisans, and we will bring your imagination to life.
          </p>
        </div>

        {/* Form Details */}
        <form className="bg-[#F4EFEA]/30 border border-[#EADCC9]/40 p-6 sm:p-10 rounded-xl space-y-6">
          <h2 className="text-sm font-semibold tracking-wider uppercase border-b border-[#EADCC9]/30 pb-2 flex items-center gap-2">
            <ClipboardList size={16} /> Specifications Form
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">Your Name *</label>
              <input required type="text" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5">Contact Number *</label>
              <input required type="tel" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">Wood Type Preference</label>
              <select className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]">
                <option>Sheesham Wood (Solid)</option>
                <option>Oak Wood</option>
                <option>Walnut Wood</option>
                <option>Teak Wood</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5">Approximate Dimensions (if known)</label>
              <input type="text" placeholder="e.g., 6ft x 4ft" className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">Describe Your Design Requirements *</label>
            <textarea required rows={4} placeholder="Describe the style, polishing tone, layout, or any structural adjustment you need..." className="w-full bg-[#FCFBF7] border border-[#EADCC9] px-3 py-2 text-sm rounded focus:outline-none focus:border-[#8C6D4D]" />
          </div>

          {/* Upload File Zone */}
          <div>
            <label className="block text-xs font-medium mb-1.5">Upload Design Reference / Sketch</label>
            <div className="border border-dashed border-[#EADCC9] bg-[#FCFBF7]/50 rounded-lg p-6 text-center cursor-pointer hover:bg-[#F4EFEA]/50 transition flex flex-col items-center gap-2">
              <Upload size={24} className="text-[#8C6D4D]/70" />
              <p className="text-xs text-[#2C2520]/60">Drag and drop your images here or click to browse</p>
              <p className="text-[10px] text-[#2C2520]/40">Supports PNG, JPG (Max 5MB)</p>
            </div>
          </div>

          <div className="pt-2">
            <button type="submit" className="w-full bg-[#2C2520] hover:bg-[#40352d] text-[#FCFBF7] text-xs font-semibold tracking-widest uppercase py-3.5 rounded shadow transition">
              SUBMIT CUSTOM REQUEST
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}