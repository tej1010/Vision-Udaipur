import { motion } from 'motion/react';
import { TESTIMONIALS } from '../../data/siteData';
import { TestimonialCard } from '../ui/TestimonialCard';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20 px-4">
          <div className="max-w-2xl">
            <span className="text-red-600 font-black text-sm uppercase tracking-widest mb-4 block">Student Stories</span>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              What Our Successful<br />
              <span className="text-red-600">Students Are Saying</span>
            </h2>
          </div>
          <p className="text-slate-600 text-lg max-w-sm mb-2 font-medium">
            Join the community of successful aspirants who transformed their preparation strategy with our expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
