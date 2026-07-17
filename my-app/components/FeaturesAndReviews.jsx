import React from 'react';
import { Star, Quote } from 'lucide-react';

const coreValues = [
  { id: 1, title: 'Premium Quality Wood', desc: 'We use only high quality seasoned wood.', icon: '🪵' },
  { id: 2, title: 'Expert Craftsmanship', desc: 'Skilled craftsmen with years of experience.', icon: '🪚' },
  { id: 3, title: 'Durable & Long Lasting', desc: 'Built to last for generations.', icon: '🛡️' },
  { id: 4, title: 'Timely Delivery', desc: 'On-time delivery at your place.', icon: '📦' },
  { id: 5, title: 'Customer Satisfaction', desc: 'Your satisfaction is our priority.', icon: '🤝' },
];

const reviews = [
  {
    id: 1,
    name: 'Ali Raza',
    location: 'Lahore',
    rating: 5,
    comment: 'Excellent quality and finish. The bed I ordered is exactly like shown in the pictures.',
    avatar: '/images/user-ali.jpg'
  },
  {
    id: 2,
    name: 'Sara Khan',
    location: 'Karachi',
    rating: 5,
    comment: 'Very professional team and on-time delivery. Highly recommended!',
    avatar: '/images/user-sara.jpg'
  },
  {
    id: 3,
    name: 'Usman Ahmed',
    location: 'Islamabad',
    rating: 5,
    comment: 'Great craftsmanship and durable wood. Worth every rupee spent!',
    avatar: '/images/user-usman.jpg'
  }
];

const FeaturesAndReviews = () => {
  return (
    <section className="w-full bg-[#FCFBF7] py-16 px-4 sm:px-8 space-y-20">
      
      {/* ================= 1. WHY CHOOSE US SECTION ================= */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2520] tracking-wide">
            Why Choose Us
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
            <div className="w-1.5 h-1.5 rotate-45 border border-[#C49A6C] bg-transparent"></div>
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {coreValues.map((value) => (
            <div key={value.id} className="flex flex-col items-center space-y-2 p-4 group">
              <div className="w-12 h-12 rounded-full border border-[#C49A6C]/40 flex items-center justify-center text-xl bg-[#F4EFEA] group-hover:bg-[#C49A6C] group-hover:text-white transition-all duration-300">
                {value.icon}
              </div>
              <h3 className="text-sm font-semibold text-[#2C2520] tracking-wide pt-2">
                {value.title}
              </h3>
              <p className="text-[11px] text-[#2C2520]/60 max-w-[150px] mx-auto font-light leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 2. CUSTOMER REVIEWS SECTION ================= */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2520] tracking-wide">
            Customer Reviews
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
            <div className="w-1.5 h-1.5 rotate-45 border border-[#C49A6C] bg-transparent"></div>
            <div className="w-12 h-[1px] bg-[#C49A6C]/50"></div>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-[#F4EFEA]/40 border border-[#EADCC9]/30 rounded-xl p-6 relative flex flex-col justify-between space-y-6 hover:shadow-sm transition-all duration-300"
            >
              {/* Quote Icon Overlay */}
              <span className="absolute top-4 left-4 text-[#C49A6C]/15 pointer-events-none">
                <Quote size={32} fill="currentColor" stroke="none" />
              </span>

              {/* Comment Content */}
              <div className="space-y-3 relative z-10">
                <div className="flex items-center text-[#C49A6C]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={12} fill="#C49A6C" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-xs sm:text-[13px] text-[#2C2520]/80 italic leading-relaxed tracking-wide font-light">
                  "{review.comment}"
                </p>
              </div>

              {/* User Profile Footer */}
              <div className="flex items-center gap-3 border-t border-[#EADCC9]/40 pt-4">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200 relative">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#2C2520] tracking-wide">
                    {review.name}
                  </h4>
                  <p className="text-[10px] text-[#2C2520]/50 font-medium">
                    {review.location}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Small Slider Dots for Mobile Vibe */}
        <div className="flex justify-center items-center gap-1.5 mt-8">
          <div className="w-1.5 h-1.5 rounded-full bg-[#C49A6C]" />
          <div className="w-1 h-1 rounded-full bg-[#C49A6C]/40" />
          <div className="w-1 h-1 rounded-full bg-[#C49A6C]/40" />
        </div>

      </div>

    </section>
  );
};

export default FeaturesAndReviews;