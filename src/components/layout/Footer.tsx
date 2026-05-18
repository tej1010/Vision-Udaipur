import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, GraduationCap } from 'lucide-react';
import { NAVBAR_LINKS, COURSES, CONTACT_INFO } from '../../data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* About */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-red-900">
              V
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none text-white uppercase tracking-tighter">
                THE VISION
              </span>
              <span className="text-[10px] font-bold text-red-500 tracking-widest uppercase">
                Coaching Centre
              </span>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed">
            The leading coaching institute in Udaipur dedicated to student success in government examinations across Rajasthan and India.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Youtube].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all text-slate-400">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {NAVBAR_LINKS.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-yellow-400 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">Our Courses</h4>
          <ul className="space-y-4">
            {COURSES.map((course) => (
              <li key={course.id}>
                <a href="#courses" className="hover:text-yellow-400 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                  {course.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">Contact Us</h4>
          <ul className="space-y-6">
            <li className="flex gap-4 group">
              <div className="mt-1 text-red-500 group-hover:scale-110 transition-transform">
                <MapPin size={20} />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-tight leading-relaxed">
                {CONTACT_INFO.address}
              </p>
            </li>
            <li className="flex gap-4 group">
              <div className="text-red-500 group-hover:scale-110 transition-transform">
                <Phone size={20} />
              </div>
              <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white transition-colors text-lg font-black">{CONTACT_INFO.phone}</a>
            </li>
            <li className="flex gap-4">
              <div className="text-red-500">
                <Mail size={20} />
              </div>
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors text-sm truncate">{CONTACT_INFO.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>© {currentYear} The Vision Coaching Centre. All rights reserved.</p>
        <p>Built with ❤️ for aspirants in Udaipur.</p>
      </div>
    </footer>
  );
}
