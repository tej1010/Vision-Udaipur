import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../../data/siteData';
import { Button } from '../ui/Button';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-red-600 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Get In Touch</span>
            <h2 className="text-4xl lg:text-5xl font-black text-blue-950 mb-8 leading-tight uppercase tracking-tighter">
              Visit Us or Join <br />
              <span className="gradient-text">The Vision.</span>
            </h2>
            
            <div className="space-y-10 mb-12">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-red-600 rounded-lg flex items-center justify-center text-white shrink-0 shadow-lg group-hover:rotate-6 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-blue-950 text-sm uppercase tracking-widest mb-2">Our Location</h4>
                  <p className="text-gray-500 leading-relaxed font-bold text-xs uppercase tracking-tight">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-yellow-400 rounded-lg flex items-center justify-center text-blue-950 shrink-0 shadow-lg group-hover:rotate-6 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-blue-950 text-sm uppercase tracking-widest mb-2">Call Us</h4>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="text-2xl font-black text-blue-950 hover:text-red-600 transition-colors">
                    {CONTACT_INFO.phone}
                  </a>
                  <p className="text-gray-400 text-[10px] font-bold mt-1 uppercase tracking-widest">Available 9:00 AM - 7:00 PM</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-slate-200">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-lg mb-2">Email Address</h4>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-600 hover:text-red-600 transition-colors font-medium">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="lg" className="px-10 gap-2">
                <Send size={20} />
                Send Inquiry
              </Button>
              <Button variant="secondary" size="lg" className="px-10 gap-2 bg-green-500 text-white hover:bg-green-600 shadow-green-100">
                <MessageCircle size={20} />
                WhatsApp Us
              </Button>
            </div>
          </motion.div>

          {/* Map / Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="glass p-10 rounded-[3rem] shadow-2xl border border-gray-100 card-shadow">
              <h3 className="text-xl font-bold text-blue-950 mb-8 uppercase tracking-widest">Quick Inquiry Form</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input type="text" className="w-full px-6 py-4 rounded-xl bg-white/50 border border-gray-100 focus:ring-2 focus:ring-yellow-400 transition-all font-bold text-sm" placeholder="Ex: Rahul Singh" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                    <input type="tel" className="w-full px-6 py-4 rounded-xl bg-white/50 border border-gray-100 focus:ring-2 focus:ring-yellow-400 transition-all font-bold text-sm" placeholder="Ex: 9876543210" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Interested Course</label>
                  <select className="w-full px-6 py-4 rounded-xl bg-white/50 border border-gray-100 focus:ring-2 focus:ring-yellow-400 transition-all font-bold text-sm appearance-none">
                    <option>Select a course</option>
                    <option>SSC Coaching</option>
                    <option>Bank Coaching</option>
                    <option>Railway Coaching</option>
                    <option>REET/Teachers</option>
                    <option>NDA/Defence</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea rows={4} className="w-full px-6 py-4 rounded-xl bg-white/50 border border-gray-100 focus:ring-2 focus:ring-yellow-400 transition-all font-bold text-sm" placeholder="How can we help you?"></textarea>
                </div>
                <Button variant="primary" size="lg" className="w-full h-16 text-sm uppercase tracking-[0.2em] shadow-lg shadow-yellow-200/50">
                  Submit Now
                </Button>
              </form>
            </div>

            {/* Map */}
            <div className="h-64 rounded-[2rem] overflow-hidden shadow-xl border-4 border-white grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src={CONTACT_INFO.mapsLink} 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
