import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Button from '../components/ui/Button';

const ContactPage = () => {
  return (
    <div className="py-20 lg:py-32">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-muted mb-4 block">Get In Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 italic">Contact Us</h1>
          <p className="text-muted leading-relaxed max-w-2xl mx-auto">
            Our dedicated support team is here to assist you with any inquiries regarding our collections, orders, or bespoke services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-serif mb-8 italic">Our Boutique</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-surface p-3 rounded-full">
                    <MapPin size={20} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Location</h4>
                    <p className="text-muted text-sm leading-relaxed">
                      123 Luxury Avenue, Fashion District<br />
                      New York, NY 10001, USA
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-surface p-3 rounded-full">
                    <Mail size={20} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Email</h4>
                    <p className="text-muted text-sm">concierge@luxestore.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-surface p-3 rounded-full">
                    <Phone size={20} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Phone</h4>
                    <p className="text-muted text-sm">+1 (234) 567-890</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-serif mb-8 italic">Business Hours</h2>
              <div className="flex gap-4">
                <div className="bg-surface p-3 rounded-full">
                  <Clock size={20} className="text-accent" />
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                  <span className="text-muted">Mon - Fri</span>
                  <span className="font-medium">10:00 AM - 8:00 PM</span>
                  <span className="text-muted">Sat</span>
                  <span className="font-medium">11:00 AM - 6:00 PM</span>
                  <span className="text-muted">Sun</span>
                  <span className="font-medium">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 lg:p-12 shadow-xl border border-surface">
            <h2 className="text-2xl font-serif mb-8 italic">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-surface border-none py-4 px-6 focus:ring-1 focus:ring-accent outline-none"
                    placeholder="Jane"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-surface border-none py-4 px-6 focus:ring-1 focus:ring-accent outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-surface border-none py-4 px-6 focus:ring-1 focus:ring-accent outline-none"
                  placeholder="jane@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold">Message</label>
                <textarea 
                  rows="4"
                  className="w-full bg-surface border-none py-4 px-6 focus:ring-1 focus:ring-accent outline-none resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <Button variant="primary" className="w-full py-5 text-sm">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
