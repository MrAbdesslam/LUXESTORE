import React from 'react';
import Hero from '../components/Hero';
import FeaturedCategories from '../components/FeaturedCategories';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const HomePage = () => {
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <main>
      <Hero />
      <FeaturedCategories />

      {/* New Arrivals Section */}
      <section className="py-24 bg-surface">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-muted mb-4 block">Seasonal Picks</span>
              <h2 className="text-4xl md:text-5xl font-serif">New Arrivals</h2>
            </div>
            <Link to="/shop" className="group flex items-center gap-2 text-xs uppercase tracking-widest font-bold hover:text-accent transition-colors pb-1 border-b border-transparent hover:border-accent">
              Explore All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <ProductGrid products={newArrivals} />
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20 bg-primary overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-white max-w-xl text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">Join The Luxe Club & Save 15% On Your First Order</h2>
              <p className="text-white/60 mb-8 uppercase tracking-widest text-xs">Exclusively for new members. Sign up for our newsletter today.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/10 border border-white/20 py-4 px-6 outline-none text-white focus:border-accent min-w-[300px]"
                />
                <Button variant="accent">Subscribe</Button>
              </div>
            </div>
            <div className="relative w-full md:w-1/3 aspect-square">
                <img 
                  src="/assets/images/pexels-aksioart-4690496.jpg" 
                  alt="Promo" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed (Static) */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-muted mb-4 block">Follow Us @LUXESTORE</span>
            <h2 className="text-4xl font-serif">Inspiration Everywhere</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              "/assets/images/pexels-alena-shekhovtcova-6995886.jpg",
              "/assets/images/pexels-pedro-furtado-2149998739-31450733.jpg",
              "/assets/images/pexels-aksioart-4690496.jpg",
              "/assets/images/pexels-shvetsa-3732660.jpg",
              "/assets/images/pexels-kari-alfonso-2151442665-31692229.jpg",
              "/assets/images/pexels-valentin-ivantsov-2154772556-36365228.jpg"
            ].map((img, idx) => (
              <div key={idx} className="aspect-square overflow-hidden group">
                <img src={img} alt="Insta" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
