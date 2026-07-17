import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const categoriesData = [
  { id: 1, name: 'Bedroom', image: '/images/cat-bedroom.jpg' },
  { id: 2, name: 'Living Room', image: '/images/cat-living.jpg' },
  { id: 3, name: 'Dining Room', image: '/images/cat-dining.jpg' },
  { id: 4, name: 'Office Furniture', image: '/images/cat-office.jpg' },
  { id: 5, name: 'Wardrobes', image: '/images/cat-wardrobes.jpg' },
  { id: 6, name: 'Doors', image: '/images/cat-doors.jpg' },
  { id: 7, name: 'TV Units', image: '/images/cat-tv.jpg' },
  { id: 8, name: 'Kitchen Cabinets', image: '/images/cat-kitchen.jpg' },
  { id: 9, name: 'More', isMore: true },
];

const Categories = () => {
  return (
    <section className="w-full bg-[#FCFBF7] py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADING */}
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2520] tracking-wide">
            Shop By Categories
          </h2>
          {/* Elegant Divider */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
            <div className="w-1.5 h-1.5 rotate-45 border border-[#C49A6C] bg-transparent"></div>
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
          </div>
        </div>

        {/* CATEGORIES GRID / SCROLL */}
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4 sm:gap-6 justify-center">
          {categoriesData.map((category) => (
            <Link 
              href={category.isMore ? "/categories" : `/category/${category.name.toLowerCase().replace(' ', '-')}`}
              key={category.id}
              className="group flex flex-col items-center space-y-3 cursor-pointer"
            >
              {/* CARD BOX */}
              <div className="w-full aspect-square bg-[#F4EFEA] border border-[#EADCC9]/40 rounded-xl flex items-center justify-center p-3 transition-all duration-300 group-hover:bg-[#EADCC9]/30 group-hover:shadow-md group-hover:-translate-y-1">
                
                {category.isMore ? (
                  // "More" icon grid representation
                  <div className="grid grid-cols-2 gap-1.5 w-6 h-6 opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="w-2.5 h-2.5 rounded-full border border-[#2C2520]" />
                    <div className="w-2.5 h-2.5 rounded-full border border-[#2C2520]" />
                    <div className="w-2.5 h-2.5 rounded-full border border-[#2C2520]" />
                    <div className="w-2.5 h-2.5 rounded-full border border-[#2C2520]" />
                  </div>
                ) : (
                  // Standard Product Image
                  <div className="relative w-full h-full min-h-[60px] flex items-center justify-center">
                    {/* fallback content placeholder text if image path is not yet ready */}
                    <span className="text-[10px] text-gray-400 absolute inset-0 flex items-center justify-center text-center p-1 font-sans hidden">IMG</span>
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="object-contain max-h-full max-w-full mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                )}

              </div>

              {/* CATEGORY LABEL */}
              <span className="text-xs sm:text-[13px] font-medium tracking-wide text-[#2C2520]/90 group-hover:text-[#8C6D4D] transition-colors text-center line-clamp-1">
                {category.name}
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;