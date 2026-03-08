import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import ProductGrid from '../components/ProductGrid';
import { Heart, ShoppingBag } from 'lucide-react';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const { wishlist } = useWishlist();

  return (
    <main className="py-20 min-h-screen bg-surface">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-muted mb-4 block">Your Collection</span>
          <h1 className="text-5xl font-serif">Saved Items</h1>
          <p className="text-muted text-sm mt-4 uppercase tracking-widest">{wishlist.length} Items</p>
        </div>

        {wishlist.length > 0 ? (
          <ProductGrid products={wishlist} />
        ) : (
          <div className="max-w-md mx-auto text-center py-20 flex flex-col items-center gap-6">
            <Heart size={48} className="text-gray-200" />
            <h2 className="text-2xl font-serif">Your wishlist is empty</h2>
            <p className="text-muted leading-relaxed uppercase tracking-widest text-xs">
              Save items you love to keep track of them and see when they're back in stock.
            </p>
            <Link to="/shop">
              <Button>Explore The Shop</Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default WishlistPage;
