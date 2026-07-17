"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: "Crafted With Passion,\nMade For Generations",
    subtitle: "Premium quality wooden furniture for your beautiful living.",
    ctaText: "SHOP NOW",
    ctaLink: "/shop",
    // Replace with your image path or import
    bgImage: "/images/hero-banner-1.jpg", 
  },
  {
    id: 2,
    title: "Elegance & Elegance In Every Detail",
    subtitle: "Discover our hand-carved solid wood dining sets.",
    ctaText: "EXPLORE COLLECTION",
    ctaLink: "/categories/dining",
    bgImage: "/images/hero-banner-2.jpg",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full h-[520px] sm:h-[620px] lg:h-[700px] bg-[#1E1713] overflow-hidden text-[#FCFBF7]">
      
      {/* SLIDE BACKGROUND & CONTENT */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-10000"
            style={{ backgroundImage: `url('${slide.bgImage}')` }}
          >
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-black/35" />
          </div>

          {/* Text Content Area */}
          <div className="relative z-20 max-w-7xl mx-auto h-full px-6 sm:px-12 flex items-center">
            <div className="max-w-xl text-left space-y-5">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif leading-tight whitespace-pre-line font-medium drop-shadow-md">
                {slide.title}
              </h1>
              
              <p className="text-sm sm:text-base text-[#EADCC9] max-w-md font-light tracking-wide leading-relaxed">
                {slide.subtitle}
              </p>

              <div className="pt-2">
                <Link
                  href={slide.ctaLink}
                  className="inline-block bg-[#C49A6C] hover:bg-[#A87E50] text-[#2C2520] font-medium text-xs sm:text-sm tracking-widest uppercase px-8 py-3.5 rounded-sm transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  {slide.ctaText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* NAVIGATION ARROWS */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/70 hover:bg-white text-[#2C2520] flex items-center justify-center transition-all duration-300 backdrop-blur-sm shadow-md"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/70 hover:bg-white text-[#2C2520] flex items-center justify-center transition-all duration-300 backdrop-blur-sm shadow-md"
      >
        <ChevronRight size={24} />
      </button>

      {/* DOTS INDICATOR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-6 h-2 bg-[#C49A6C]"
                : "w-2 h-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>

    </section>
  );
};

export default HeroSlider;