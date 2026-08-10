import React from 'react';

export const Hero = () => {
  return (
    <div
      className="relative h-[70vh] bg-cover bg-center"
      style={{
        backgroundImage:
          'url(https://pixabay.com/photos/indian-artisan-pottery-wheel-2936488/)',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative h-full flex items-center justify-center text-center px-4 sm:px-6">
        <div className="max-w-4xl text-amber-50">
          {/* Hero Title */}
          <h1 className="text-3xl sm:text-5xl font-serif font-bold mb-4 sm:mb-6 leading-snug text-amber-50 drop-shadow-lg">
            Where Timeless Craftsmanship Meets Modern Marketplaces
          </h1>
          {/* Hero Subtitle */}
          <p className="text-base sm:text-2xl mb-4 sm:mb-8 text-amber-200 drop-shadow-md">
            Discover unique handcrafted treasures from India's finest artisans.
          </p>
          {/* Additional Paragraph */}
          <p className="text-sm sm:text-lg leading-relaxed text-amber-100">
            Step into a world where tradition meets innovation, and timeless craftsmanship is celebrated in every piece. Explore a curated collection of handcrafted treasures, each a testament to India's rich cultural heritage. From intricate designs to unparalleled artistry.
          </p>
        </div>
      </div>
    </div>
  );
};
