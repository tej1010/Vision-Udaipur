import { motion } from 'motion/react';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { STATS } from '../../data/siteData';

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[80%] bg-blue-100/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[60%] bg-yellow-100/30 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 text-red-600 text-sm font-bold mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse" />
            Admissions Open for 2026 Batches
          </motion.div>
          
          <h1 className="text-5xl lg:text-7xl font-black text-blue-950 leading-[1.1] mb-6 tracking-tight">
            Your Success <br />
            <span className="gradient-text">Starts Here.</span>
          </h1>
          
          <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-xl">
            Best Coaching Institute in Udaipur for SSC, Railway, Bank, REET & NDA Preparation. Join 5000+ students on their path to government excellence.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Button variant="primary" size="lg" className="px-8 shadow-lg group">
              Enroll Now
              <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="secondary" size="lg" className="px-8">
              Explore Courses
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="glass rounded-2xl p-4 text-center card-shadow"
              >
                <span className="text-2xl font-black text-blue-900 block">{stat.value}</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Visual / Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative lg:h-[600px] flex items-center justify-center p-8"
        >
          {/* Main Image Replacement Wrapper */}
          <div className="relative w-full h-full bg-white/50 backdrop-blur-sm rounded-[4rem] border border-white p-4 shadow-2xl overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/eduhero/1000/1000" 
              alt="Coaching Success" 
              className="w-full h-full object-cover rounded-[3rem] transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            {/* Floating Elements */}
            <div className="absolute top-10 left-10 p-4 bg-white rounded-3xl shadow-xl flex items-center gap-3 animate-bounce">
              <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-white">
                <CheckCircle size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-900 text-sm">Best Results</span>
                <span className="text-xs text-slate-500">Udaipur No.1</span>
              </div>
            </div>

            <div className="absolute bottom-20 right-10 p-4 bg-white/90 backdrop-blur-md rounded-3xl shadow-xl flex flex-col gap-2 border border-white">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(n => (
                  <img 
                    key={n} 
                    src={`https://i.pravatar.cc/100?img=${n + 20}`} 
                    className="w-10 h-10 rounded-full border-2 border-white" 
                    alt="Success Student"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <span className="font-bold text-slate-900 text-sm italic">Joined by 500+ this month</span>
            </div>
          </div>

          {/* Background Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.05)_0%,transparent_70%)] animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
