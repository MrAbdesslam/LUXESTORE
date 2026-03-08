import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Check, ChevronRight, CreditCard, Truck, User, ShoppingBag } from 'lucide-react';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const CheckoutPage = () => {
  const { cart, subtotal } = useCart();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success

  const steps = [
    { id: 1, name: 'Shipping', icon: User },
    { id: 2, name: 'Payment', icon: CreditCard },
    { id: 3, name: 'Success', icon: Check },
  ];

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="py-40 text-center">
        <h2 className="text-3xl font-serif mb-6">Your cart is empty</h2>
        <Link to="/shop">
          <Button>Back to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <main className="py-20 bg-surface min-h-screen">
      <div className="container-custom">
        {/* Step Indicator */}
        <div className="flex justify-center mb-16">
          <div className="flex items-center gap-4">
            {steps.map((s, idx) => (
              <React.Fragment key={s.id}>
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    step >= s.id ? 'bg-primary border-primary text-white' : 'border-gray-200 text-muted'
                  }`}>
                    {step > s.id ? <Check size={18} /> : <s.icon size={18} />}
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold ${step === s.id ? 'text-black' : 'text-muted'}`}>
                    {s.name}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`w-12 md:w-24 h-[1px] mb-6 ${step > s.id ? 'bg-primary' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-8 md:p-12 border border-gray-100 shadow-sm"
                >
                  <h2 className="text-2xl font-serif mb-8">Shipping Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-muted">First Name</label>
                      <input type="text" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-muted">Last Name</label>
                      <input type="text" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-muted">Address</label>
                      <input type="text" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-muted">City</label>
                      <input type="text" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-muted">Zip Code</label>
                      <input type="text" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                    </div>
                  </div>
                  <Button onClick={() => setStep(2)} className="w-full md:w-auto">Continue to Payment</Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white p-8 md:p-12 border border-gray-100 shadow-sm"
                >
                  <h2 className="text-2xl font-serif mb-8">Payment Method</h2>
                  <div className="flex flex-col gap-8 mb-10">
                    <div className="flex gap-4 p-6 border-2 border-primary bg-surface/50">
                       <CreditCard className="text-accent" />
                       <div className="flex-grow">
                          <span className="text-sm font-bold uppercase tracking-widest">Credit / Debit Card</span>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2 flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-muted">Card Number</label>
                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-muted">Expiry Date</label>
                        <input type="text" placeholder="MM / YY" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-muted">CVV</label>
                        <input type="text" placeholder="XXX" className="border-b border-gray-200 py-3 outline-none focus:border-accent transition-colors" />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button variant="outline" onClick={() => setStep(1)} className="order-2 sm:order-1">Back</Button>
                    <Button onClick={() => setStep(3)} className="order-1 sm:order-2 flex-grow">Complete Order</Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-12 md:p-20 border border-gray-100 shadow-sm text-center flex flex-col items-center"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-8">
                    <Check size={40} />
                  </div>
                  <h2 className="text-4xl font-serif mb-4">Thank You For Your Order</h2>
                  <p className="text-muted text-sm uppercase tracking-widest mb-10">Your order #LUXE-2026-889 has been placed.</p>
                  <p className="max-w-md text-muted leading-relaxed mb-12 italic">
                    We've sent a confirmation email to your inbox. You can track your shipping progress in your account dashboard.
                  </p>
                  <Link to="/">
                    <Button>Return to Home</Button>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          {step !== 3 && (
            <div className="lg:col-span-4">
              <div className="bg-white p-8 border border-gray-100 shadow-sm sticky top-32">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-8 border-b pb-4">Order Summary</h3>
                <div className="flex flex-col gap-6 mb-8 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                      <div className="w-20 h-24 bg-gray-50 shrink-0">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <span className="text-xs font-bold mb-1 truncate max-w-[150px]">{item.name}</span>
                        <div className="text-[10px] text-muted uppercase tracking-widest flex flex-col">
                          <span>Qty: {item.quantity}</span>
                          {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                        </div>
                        <span className="text-xs font-bold mt-2">${item.price * item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col gap-4 border-t pt-6">
                   <div className="flex justify-between text-sm">
                      <span className="text-muted">Subtotal</span>
                      <span>${subtotal}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-muted">Shipping</span>
                      <span className="text-green-600 uppercase text-[10px] font-bold tracking-widest">Free</span>
                   </div>
                   <div className="flex justify-between text-lg font-bold pt-4 border-t">
                      <span>Total</span>
                      <span>${subtotal}</span>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
