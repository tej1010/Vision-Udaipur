import { motion } from 'motion/react';
import { Target, Users, BookOpen, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export function About() {
  const features = [
    { title: 'Experienced Faculty', icon: Users, color: 'bg-blue-50 text-blue-600' },
    { title: 'Daily Practice Tests', icon: Target, color: 'bg-red-50 text-red-600' },
    { title: 'Doubt Solving Sessions', icon: BookOpen, color: 'bg-yellow-50 text-yellow-600' },
    { title: 'Offline + Online Classes', icon: Clock, color: 'bg-green-50 text-green-600' },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50">
              <img 
                src="https://picsum.photos/seed/visioncenter/800/1000" 
                alt="The Vision Coaching Centre" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400 rounded-full mix-blend-multiply opacity-70 animate-blob" />
            <div className="absolute -bottom-10 -left-10 w-56 h-56 bg-red-400 rounded-full mix-blend-multiply opacity-70 animate-blob animation-delay-2000" />
            
            <div className="absolute bottom-10 right-10 p-6 bg-white rounded-3xl shadow-2xl z-20 max-w-[240px]">
              <div className="flex items-center gap-2 mb-2 text-red-600">
                <CheckCircle size={24} />
                <span className="font-black text-xl">10+ Years</span>
              </div>
              <p className="text-sm font-bold text-slate-800 italic">Of Excellence in Student Selections</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-red-600 font-bold text-xs uppercase tracking-[0.3em] mb-4 block">About Our Institute</span>
            <h2 className="text-4xl lg:text-5xl font-black text-blue-950 mb-8 leading-tight">
              Empowering Aspirants <br />
              <span className="gradient-text">Beyond Education.</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-xl font-medium">
              The Vision Coaching Centre is Udaipur's premier destination for competitive exam preparation. Founded with a vision to provide quality education and mentorship.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 glass rounded-[2rem] card-shadow group transition-all hover:border-blue-900/10 hover:bg-white">
                  <div className={`w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110`}>
                    <feature.icon className="text-blue-900" size={20} />
                  </div>
                  <span className="font-bold text-blue-950 leading-tight text-sm uppercase tracking-tight">{feature.title}</span>
                </div>
              ))}
            </div>

            <Button variant="primary" size="lg" className="px-10" href="#courses">
              Explore Our Courses
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
