import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import StarRating from '../components/ui/StarRating';
import QuantitySelector from '../components/ui/QuantitySelector';
import ProductGrid from '../components/ProductGrid';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const relatedProducts = useMemo(() => 
    products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4),
  [product]);

  if (!product) return <div className="py-40 text-center font-serif text-3xl">Product not found</div>;

  return (
    <main className="pb-24">
      {/* Breadcrumbs */}
      <div className="bg-surface py-4 border-b">
        <div className="container-custom flex items-center gap-2 text-[10px] uppercase tracking-widest font-medium text-muted">
          <Link to="/" className="hover:text-black">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-black">Shop</Link>
          <ChevronRight size={12} />
          <Link to={`/shop`} className="hover:text-black">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-black">{product.name}</span>
        </div>
      </div>

      <div className="container-custom py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          {/* Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto max-h-[600px] scrollbar-hide">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 lg:w-24 aspect-[3/4] shrink-0 border-2 transition-colors ${activeImage === idx ? 'border-accent' : 'border-transparent'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-grow aspect-[3/4] bg-gray-100 relative group overflow-hidden">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.isSale && <Badge variant="sale" className="absolute top-6 left-6 px-4 py-2 text-xs">-{product.discount}% OFF</Badge>}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                 <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent">{product.category}</span>
                 {product.isNew && <Badge variant="new">New Arrival</Badge>}
              </div>
              <h1 className="text-4xl lg:text-5xl font-serif mb-6 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold">${product.price}</span>
                    {product.isSale && <span className="text-lg text-muted line-through">${product.originalPrice}</span>}
                </div>
                <div className="h-6 w-[1px] bg-gray-200" />
                <StarRating rating={product.rating} count={product.reviewCount} />
              </div>
              <p className="text-muted leading-relaxed mb-10">{product.description}</p>
            </div>

            {/* Selectors */}
            <div className="flex flex-col gap-8 mb-12">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Select Size</h4>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 flex items-center justify-center text-xs font-bold border transition-all ${
                        selectedSize === size ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-gray-200 hover:border-black hover:text-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Colorway</h4>
                <div className="flex gap-4">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 p-0.5 transition-all ${
                        selectedColor === color ? 'border-accent scale-110' : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <div className="w-full h-full rounded-full" style={{ backgroundColor: color }} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Quantity</h4>
                <QuantitySelector 
                  quantity={quantity}
                  onIncrease={() => setQuantity(prev => prev + 1)}
                  onDecrease={() => setQuantity(prev => Math.max(1, prev - 1))}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-12">
              <Button 
                onClick={() => addToCart(product, quantity, selectedSize, selectedColor)}
                className="flex-grow flex items-center gap-3 py-6"
              >
                <ShoppingBag size={20} /> Add to Shopping Bag
              </Button>
              <button 
                onClick={() => toggleWishlist(product)}
                className={`w-16 h-16 flex items-center justify-center border transition-all duration-300 ${
                    isInWishlist(product.id) ? 'bg-accent border-accent text-white' : 'border-gray-200 hover:border-black'
                }`}
              >
                <Heart size={20} className={isInWishlist(product.id) ? "fill-current" : ""} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
               <div className="flex flex-col items-center text-center gap-2">
                 <Truck size={20} className="text-muted" />
                 <span className="text-[10px] uppercase tracking-widest font-bold">Free Shipping</span>
               </div>
               <div className="flex flex-col items-center text-center gap-2">
                 <RotateCcw size={20} className="text-muted" />
                 <span className="text-[10px] uppercase tracking-widest font-bold">30-Day Returns</span>
               </div>
               <div className="flex flex-col items-center text-center gap-2">
                 <ShieldCheck size={20} className="text-muted" />
                 <span className="text-[10px] uppercase tracking-widest font-bold">Secure Payment</span>
               </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-24">
          <div className="flex justify-center border-b border-gray-100 mb-10">
            {['description', 'reviews', 'shipping'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-10 py-6 text-xs uppercase tracking-widest font-bold border-b-2 transition-all ${
                  activeTab === tab ? 'border-accent text-black' : 'border-transparent text-muted hover:text-black'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="max-w-4xl mx-auto px-6">
             {activeTab === 'description' && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <p className="text-muted leading-relaxed text-center italic">
                    {product.description} Plus, every piece in our collection is crafted with attention to detail and sustainable practices. We believe in quality that lasts far beyond a single season.
                  </p>
                </div>
             )}
              {activeTab === 'reviews' && (
                <div className="text-center py-10 animate-in fade-in duration-500">
                  <h3 className="text-xl font-serif mb-4">Customer Reviews</h3>
                  <StarRating rating={product.rating} count={product.reviewCount} />
                  <p className="text-muted text-sm mt-6 uppercase tracking-widest">Share your thoughts on this item.</p>
                  <Button variant="outline" size="sm" className="mt-6">Write a Review</Button>
                </div>
             )}
             {activeTab === 'shipping' && (
                <div className="text-muted text-sm leading-relaxed max-w-2xl mx-auto animate-in fade-in duration-500">
                  <h4 className="font-bold text-black uppercase tracking-widest mb-4">Standard Shipping</h4>
                  <p className="mb-6">Orders are typically processed within 24-48 hours. Standard delivery takes 3-5 business days.</p>
                  <h4 className="font-bold text-black uppercase tracking-widest mb-4">International Returns</h4>
                  <p>We accept returns for up to 30 days from the date of delivery. Items must be in original condition with tags attached.</p>
                </div>
             )}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-3xl font-serif text-center mb-12">You May Also Like</h2>
          {relatedProducts.length > 0 && <ProductGrid products={relatedProducts} />}
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
