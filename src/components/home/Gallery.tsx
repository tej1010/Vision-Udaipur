import { motion } from 'motion/react';
import { GALLERY_IMAGES } from '../../data/siteData';

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-red-600 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Infrastructure</span>
          <h2 className="text-4xl lg:text-5xl font-black text-blue-950 mb-6 uppercase tracking-tighter">Inside Our <span className="gradient-text">Institute.</span></h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium">Premium learning environment in the heart of Udaipur to keep you focused and motivated.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {GALLERY_IMAGES.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`relative rounded-[2rem] overflow-hidden shadow-lg group ${
                idx === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img 
                src={image} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <span className="text-white font-bold text-lg">Our Campus</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
