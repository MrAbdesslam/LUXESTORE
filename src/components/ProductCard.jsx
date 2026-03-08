import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Badge from './ui/Badge';
import StarRating from './ui/StarRating';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  return (
    <div 
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <Link to={`/product/${product.id}`}>
          <img
            src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && <Badge variant="new">New</Badge>}
          {product.isSale && <Badge variant="sale">-{product.discount}%</Badge>}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product)}
          className={`absolute top-4 right-4 p-2 rounded-full shadow-sm transition-all duration-300 ${
            isInWishlist(product.id) ? 'bg-accent text-white' : 'bg-white text-primary hover:bg-accent hover:text-white'
          }`}
        >
          <Heart size={18} className={isInWishlist(product.id) ? 'fill-current' : ''} />
        </button>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none group-hover:pointer-events-auto">
          <div className="flex gap-2">
            <button
              onClick={() => addToCart(product)}
              className="flex-grow bg-white text-primary py-3 px-4 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-colors shadow-lg"
            >
              <ShoppingBag size={14} /> Add to Cart
            </button>
            <Link
              to={`/product/${product.id}`}
              className="bg-white text-primary p-3 hover:bg-primary hover:text-white transition-colors shadow-lg"
            >
              <Eye size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Info Container */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-start">
          <Link to={`/product/${product.id}`} className="text-sm font-medium hover:text-accent transition-colors">
            {product.name}
          </Link>
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold">${product.price}</span>
            {product.isSale && (
              <span className="text-xs text-muted line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-muted uppercase tracking-widest">{product.category}</span>
          <StarRating rating={product.rating} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
