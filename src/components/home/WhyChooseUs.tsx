import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../../data/siteData';

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-8 glass rounded-3xl border border-gray-100 hover:bg-white card-shadow transition-all group"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-900 mb-4 shadow-sm group-hover:btn-primary-gradient group-hover:text-blue-950 transition-colors">
                    <item.icon size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-blue-950 mb-2 uppercase tracking-tight">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-bold uppercase tracking-tight">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="text-red-600 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Our Unique Edge</span>
            <h2 className="text-4xl lg:text-5xl font-black text-blue-950 mb-8 leading-tight">
              Why Students <span className="gradient-text">Choose Us</span> Over Others?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium">
              We don't just teach subjects; we build careers. Our methodology is refined through years of experience and thousands of successful student stories in Udaipur.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                'Tailored study plans for every student',
                'Modern classrooms with digital aid',
                'Regular parent-teacher coordination',
                '24/7 library access for students'
              ].map((point, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-800 font-bold">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-slate-900">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      ✓
                    </motion.div>
                  </div>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
