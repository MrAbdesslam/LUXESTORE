import React from 'react';
import { motion as Motion } from 'framer-motion';
import Button from './ui/Button';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/pexels-kari-alfonso-2151442665-31692229.jpg"
          alt="Hero Fashion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-2xl text-white">
          <Motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-accent mb-4 block">
              Spring / Summer 2026 Collection
            </span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[1.1] tracking-tighter">
              Timeless <br /> Elegance Redefined
            </h1>
            <p className="text-lg text-white/80 mb-10 max-w-lg leading-relaxed">
              Explore our latest curated collection of premium fashion, designed for those who appreciate the finer details of modern luxury.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
                <Button variant="accent">Shop The Collection</Button>
              </Link>
              <Link to="/shop">
                <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black">
                  View Lookbook
                </Button>
              </Link>
            </div>
          </Motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/60">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </Motion.div>
    </section>
  );
};

export default Hero;
