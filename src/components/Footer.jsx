import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="text-2xl font-serif font-bold tracking-tighter">
              LUXE<span className="text-accent">STORE</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Elevating your lifestyle with curated fashion and timeless design. Experience the pinnacle of modern luxury.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-white/10 rounded-full hover:border-accent hover:text-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 border border-white/10 rounded-full hover:border-accent hover:text-accent transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 border border-white/10 rounded-full hover:border-accent hover:text-accent transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-widest">Shop</h4>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link to="/shop" className="hover:text-white transition-colors">New Arrivals</Link>
              <Link to="/shop" className="hover:text-white transition-colors">Best Sellers</Link>
              <Link to="/shop" className="hover:text-white transition-colors">Men's Collection</Link>
              <Link to="/shop" className="hover:text-white transition-colors">Women's Collection</Link>
            </div>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-widest">Company</h4>
            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link to="#" className="hover:text-white transition-colors">About Us</Link>
              <Link to="#" className="hover:text-white transition-colors">Sustainability</Link>
              <Link to="#" className="hover:text-white transition-colors">Careers</Link>
              <Link to="#" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-widest">Newsletter</h4>
            <p className="text-gray-400 text-sm">Join the club and get 15% off your first order.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent border-b border-white/20 py-2 outline-none flex-grow text-sm focus:border-accent transition-colors"
              />
              <button className="p-2 border-b border-white/20 hover:text-accent transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10 gap-6">
          <p className="text-gray-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} LUXE STORE. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Shipping & Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
