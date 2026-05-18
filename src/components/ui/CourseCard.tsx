import { motion } from 'motion/react';
import { LucideIcon, ChevronRight } from 'lucide-react';
import { Button } from './Button';

interface CourseCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  duration: string;
  features: string[];
  color: string;
}

export function CourseCard({ title, description, icon: Icon, duration, features, color }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="glass rounded-[2.5rem] p-8 border border-gray-100 card-shadow flex flex-col h-full hover:bg-white transition-all transform duration-300"
    >
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-6 shadow-sm`}>
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold text-blue-950 mb-3 uppercase tracking-tight">{title}</h3>
      <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed">{description}</p>
      
      <div className="space-y-4 mb-8">
        <div className="flex items-center text-[10px] font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full w-fit uppercase tracking-widest">
          {duration}
        </div>
        <ul className="space-y-2">
          {features.slice(0, 3).map((feature, idx) => (
            <li key={idx} className="flex items-center text-gray-600 text-[11px] font-bold uppercase tracking-tight">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mr-2" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <Button variant="primary" size="sm" className="w-full h-12 shadow-md">
        Apply Now
      </Button>
    </motion.div>
  );
}
