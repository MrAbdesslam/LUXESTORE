import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: "Women's Fashion",
    image: "/assets/images/pexels-alena-shekhovtcova-6995886.jpg",
    size: "large",
  },
  {
    name: "Men's Collection",
    image: "/assets/images/pexels-pedro-furtado-2149998739-31450733.jpg",
    size: "medium",
  },
  {
    name: "Accessories",
    image: "/assets/images/pexels-shvetsa-3732660.jpg",
    size: "medium",
  },
  {
    name: "Exclusive Shoes",
    image: "/assets/images/pexels-olcayertem06-9942929.jpg",
    size: "small",
  },
  {
    name: "New Arrivals",
    image: "/assets/images/pexels-kari-alfonso-2151442665-31692229.jpg",
    size: "small",
  },
];

const CategoryCard = ({ category }) => {
  return (
    <Link 
      to="/shop" 
      className={`relative group overflow-hidden block ${category.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}`}
    >
      <div className="aspect-[4/5] md:aspect-auto md:h-full">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/40" />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
        <h3 className="text-2xl font-serif mb-2">{category.name}</h3>
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold border-b border-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          Discover Now
        </span>
      </div>
    </Link>
  );
};

const FeaturedCategories = () => {
  return (
    <section id="categories" className="py-24 bg-white">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-muted mb-4 block">Curated Collections</span>
          <h2 className="text-4xl md:text-5xl font-serif">Explore Our Categories</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[1200px] md:h-[800px]">
          {categories.map((cat, idx) => (
            <CategoryCard key={idx} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
