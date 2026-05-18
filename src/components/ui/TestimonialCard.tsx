import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  course: string;
  text: string;
  image: string;
}

export function TestimonialCard({ name, course, text, image }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass rounded-[2rem] p-8 border border-gray-100 card-shadow relative hover:bg-white transition-all transform hover:scale-[1.02]"
    >
      <div className="absolute top-6 right-8 text-yellow-400 opacity-20">
        <Quote size={40} />
      </div>
      
      <p className="text-gray-600 font-medium mb-8 relative z-10 leading-relaxed italic">
        "{text}"
      </p>
      
      <div className="flex items-center gap-4">
        <img 
          src={image} 
          alt={name} 
          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
          referrerPolicy="no-referrer"
        />
        <div>
          <h4 className="font-bold text-blue-950 leading-tight uppercase tracking-tight text-sm">{name}</h4>
          <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest">{course}</p>
        </div>
      </div>
    </motion.div>
  );
}
