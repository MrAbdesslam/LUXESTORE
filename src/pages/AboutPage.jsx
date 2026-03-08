import React from 'react';
import { Quote } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="py-20 lg:py-32 overflow-hidden">
      <div className="container-custom">
        {/* Hero Section */}
        <div className="relative mb-32">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.4em] text-accent mb-6 block font-bold">Our Heritage</span>
            <h1 className="text-5xl md:text-8xl font-serif mb-12 leading-[1.1] italic">
              Crafting Elegance <br /> Since 2026
            </h1>
            <p className="text-lg text-muted leading-relaxed mb-8">
              LUXE STORE was founded on a simple yet profound principle: that true luxury is found in the perfect balance of heritage craftsmanship and contemporary vision.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
            <div className="relative h-full">
              <img 
                src="/assets/images/pexels-pedro-furtado-2149998739-31450733.jpg" 
                alt="Our Heritage" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-white via-white/50 to-transparent" />
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-[4/5] bg-surface overflow-hidden shadow-2xl">
              <img 
                src="/assets/images/pexels-alena-shekhovtcova-6995886.jpg" 
                alt="Atelier" 
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent p-12 text-white hidden md:flex flex-col justify-center italic">
              <Quote size={40} className="mb-4 opacity-50" />
              <p className="text-lg font-serif">"Quality is never an accident; it is always the result of intelligent effort."</p>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl font-serif italic">The LUXE Philosophy</h2>
            <div className="space-y-6 text-muted leading-relaxed">
              <p>
                We believe that every garment tells a story. From the selection of the finest ethically-sourced materials to the final hand-finished detail, our process is defined by deliberate care and unwavering dedication to excellence.
              </p>
              <p>
                In a world of fast fashion, we champion the slow, the sustainable, and the meaningful. Our collections are designed to transcend seasons, becoming cherished staples of a curated wardrobe.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-12 pt-8">
              <div>
                <span className="text-3xl font-serif italic block mb-2">100%</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-muted">Ethical Sourcing</span>
              </div>
              <div>
                <span className="text-3xl font-serif italic block mb-2">24k+</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-muted">Happy Clients</span>
              </div>
            </div>
          </div>
        </div>

        {/* Values section */}
        <div className="bg-primary py-24 px-12 text-white text-center">
            <span className="text-xs uppercase tracking-[0.2em] opacity-60 mb-8 block">Our Core Values</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-5xl mx-auto italic">
                <div className="space-y-4">
                    <h3 className="text-2xl font-serif">Integrity</h3>
                    <p className="text-white/60 text-sm leading-relaxed not-italic">Honesty in every stitch and transparency in our entire supply chain.</p>
                </div>
                <div className="space-y-4">
                    <h3 className="text-2xl font-serif">Innovation</h3>
                    <p className="text-white/60 text-sm leading-relaxed not-italic">Constantly evolving our techniques while respecting traditional methods.</p>
                </div>
                <div className="space-y-4">
                    <h3 className="text-2xl font-serif">Experience</h3>
                    <p className="text-white/60 text-sm leading-relaxed not-italic">Creating not just products, but moments of luxury for our clients.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
