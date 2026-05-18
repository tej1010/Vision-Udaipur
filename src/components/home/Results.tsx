import { motion } from 'motion/react';
import { Button } from '../ui/Button';

export function Results() {
  const stats = [
    { label: 'Total Selections', value: '1,000+', sublabel: 'In Government Jobs', color: 'text-red-600' },
    { label: 'Bank PO/Clerk', value: '350+', sublabel: 'IBPS & SBI', color: 'text-blue-600' },
    { label: 'SSC Selections', value: '420+', sublabel: 'CGL, CHSL, MTS', color: 'text-yellow-600' },
    { label: 'Teachers (REET)', value: '180+', sublabel: 'Rajasthan Grade I, II, III', color: 'text-green-600' },
  ];

  return (
    <section id="results" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-black text-blue-950 mb-6"
          >
            The Numbers <span className="gradient-text">Speak For Us.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-500 text-lg max-w-2xl mx-auto font-medium"
          >
            Our consistent track record of selections in various government departments makes us the most trusted name in Southern Rajasthan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", damping: 10 }}
              className="p-10 glass rounded-[3rem] text-center flex flex-col items-center group card-shadow hover:bg-white transition-all transform hover:-translate-y-2"
            >
              <span className={`text-4xl font-black mb-2 transition-transform group-hover:scale-110 duration-300 ${stat.color}`}>{stat.value}</span>
              <h4 className="text-blue-950 font-bold text-sm mb-1 uppercase tracking-widest">{stat.label}</h4>
              <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em]">{stat.sublabel}</p>
              <div className="mt-4 w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${stat.color.replace('text-', 'bg-')} opacity-20 w-3/4`} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-12 glass rounded-[4rem] relative overflow-hidden group border border-gray-100 card-shadow">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-125 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div>
              <h3 className="text-3xl lg:text-4xl font-black text-blue-950 mb-4">Are you our next success story?</h3>
              <p className="text-gray-500 text-lg font-bold">Join the thousands of students who have cracked their dream exams with us.</p>
            </div>
            <Button variant="accent" size="lg" className="px-12 h-16 shadow-lg shadow-red-200/50" href="#contact">
              Start Your Journey Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
