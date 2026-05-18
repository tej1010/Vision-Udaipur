/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/home/Hero';
import { About } from './components/home/About';
import { Courses } from './components/home/Courses';
import { WhyChooseUs } from './components/home/WhyChooseUs';
import { Results } from './components/home/Results';
import { Testimonials } from './components/home/Testimonials';
import { Gallery } from './components/home/Gallery';
import { Contact } from './components/home/Contact';
import { Footer } from './components/layout/Footer';
import { Button } from './components/ui/Button';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from './data/siteData';

export default function App() {
  return (
    <div className="min-h-screen bg-bento-bg font-sans selection:bg-blue-900 selection:text-white scroll-smooth">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Courses />
        <WhyChooseUs />
        <Results />
        <Testimonials />
        <Gallery />
        
        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="glass rounded-[4rem] p-12 lg:p-20 text-center relative overflow-hidden card-shadow">
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(30,58,138,0.05)_0%,transparent_70%)]" />
              
              <div className="relative z-10">
                <h2 className="text-4xl lg:text-6xl font-black text-blue-950 mb-8 leading-tight uppercase tracking-tighter">
                  Join The Vision Coaching <br />
                  <span className="gradient-text">Centre Today.</span>
                </h2>
                <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto font-bold uppercase tracking-tight">
                  Take the first step towards your dream government career. Expert faculty, proven results, and personal mentorship await you.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <Button variant="primary" size="lg" className="px-12 h-16 text-lg shadow-xl shadow-yellow-200/50" href="#contact">
                    Enroll Now
                  </Button>
                  <Button variant="outline" size="lg" className="px-12 h-16 text-lg" href={`tel:${CONTACT_INFO.phone}`}>
                    Call for Enquiry
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a 
        href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 hover:scale-110 transition-all z-40 animate-bounce"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}

