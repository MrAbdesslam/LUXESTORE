import React from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import Button from './ui/Button';
import QuantitySelector from './ui/QuantitySelector';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, isCartOpen, setIsCartOpen } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-[100]"
          />

          {/* Drawer */}
          <Motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white z-[110] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <h2 className="text-lg font-bold uppercase tracking-widest">Your Cart</h2>
                <span className="text-xs text-muted">({cart.length} items)</span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-8">
              {cart.length === 0 ? (
                <div className="flex-grow flex flex-col items-center justify-center gap-6 text-center">
                  <ShoppingBag size={48} className="text-gray-200" />
                  <div>
                    <h3 className="text-lg font-serif">Your cart is empty</h3>
                    <p className="text-sm text-muted mt-2">Looks like you haven't added anything yet.</p>
                  </div>
                  <Button onClick={() => setIsCartOpen(false)} size="sm">Start Shopping</Button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4">
                    <div className="w-24 h-32 bg-gray-100 shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <Link 
                          to={`/product/${item.id}`} 
                          onClick={() => setIsCartOpen(false)}
                          className="text-sm font-medium hover:text-accent transition-colors"
                        >
                          {item.name}
                        </Link>
                        <span className="text-sm font-bold">${item.price}</span>
                      </div>
                      <div className="flex flex-col gap-1 text-[10px] text-muted uppercase tracking-widest mb-4">
                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                        {item.selectedColor && (
                          <div className="flex items-center gap-1">
                            <span>Color:</span>
                            <div className="w-2 h-2 rounded-full border border-gray-200" style={{ backgroundColor: item.selectedColor }} />
                          </div>
                        )}
                      </div>
                      <div className="flex justify-between items-center mt-auto">
                        <QuantitySelector
                          quantity={item.quantity}
                          onIncrease={() => updateQuantity(item.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                          onDecrease={() => updateQuantity(item.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                        />
                        <button
                          onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                          className="text-muted hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t bg-gray-50 flex flex-col gap-4">
                <div className="flex justify-between items-center font-bold">
                  <span className="uppercase tracking-widest text-sm text-muted">Subtotal</span>
                  <span className="text-xl">${subtotal}</span>
                </div>
                <p className="text-[10px] text-muted uppercase text-center">Shipping & taxes calculated at checkout</p>
                <Link to="/checkout" className="w-full" onClick={() => setIsCartOpen(false)}>
                  <Button className="w-full">Proceed to Checkout</Button>
                </Link>
              </div>
            )}
          </Motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
