import { BookOpen, Trophy, Users, GraduationCap, Clock, CheckCircle, MapPin, Phone, Mail } from 'lucide-react';

export const NAVBAR_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Courses', href: '#courses' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Results', href: '#results' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const STATS = [
  { label: 'Students', value: '5000+', icon: Users },
  { label: 'Selections', value: '1000+', icon: Trophy },
  { label: 'Years Experience', value: '10+', icon: Clock },
  { label: 'Expert Faculty', value: '15+', icon: GraduationCap },
];

export const COURSES = [
  {
    id: 'ssc',
    title: 'SSC Coaching',
    icon: BookOpen,
    description: 'Comprehensive preparation for SSC CGL, CHSL, MTS, and GD exams.',
    duration: '6-8 Months',
    features: ['Regular Mock Tests', 'Updated Study Material', 'Doubt Sessions'],
    color: 'bg-red-50 text-red-600',
  },
  {
    id: 'railway',
    title: 'Railway Coaching',
    icon: Trophy,
    description: 'Dedicated batches for RRB NTPC, Group D, and ALP exams.',
    duration: '5-7 Months',
    features: ['Previous Year Papers', 'Speed Test Series', 'Online CBT Practice'],
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    id: 'bank',
    title: 'Bank Coaching',
    icon: GraduationCap,
    description: 'Excel in IBPS PO, Clerk, SBI, and RRB banking examinations.',
    duration: '6 Months',
    features: ['Modern Banking Awareness', 'English Mastery', 'Quant Shortcuts'],
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'reet',
    title: 'REET Coaching',
    icon: Users,
    description: 'Specialized coaching for Rajasthan Eligibility Examination for Teachers.',
    duration: '4-6 Months',
    features: ['Psychology Specialist', 'Subject Pedagogy', 'Local Content Focus'],
    color: 'bg-green-50 text-green-600',
  },
  {
    id: 'nda',
    title: 'NDA Coaching',
    icon: CheckCircle,
    description: 'Pre-defence training for NDA, CDS, and AFCAT written exams.',
    duration: '8-12 Months',
    features: ['Physical Training Tips', 'SSB Interview Guidance', 'GAT Specialization'],
    color: 'bg-orange-50 text-orange-600',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Expert Teachers',
    description: 'Learn from highly qualified educators with years of subject expertise.',
    icon: Users,
  },
  {
    title: 'Affordable Fees',
    description: 'Quality education at a price that fits your budget without compromise.',
    icon: Trophy,
  },
  {
    title: 'Small Batch Size',
    description: 'Personalized attention for every student in focused learning groups.',
    icon: BookOpen,
  },
  {
    title: 'Updated Material',
    description: 'Stay ahead with syllabus-aligned, latest pattern study materials.',
    icon: CheckCircle,
  },
  {
    title: 'Mock Tests',
    description: 'Regular practice with exam-simulated tests to build confidence.',
    icon: Clock,
  },
  {
    title: 'Personal Mentorship',
    description: 'One-on-one guidance to track progress and solve specific challenges.',
    icon: GraduationCap,
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rahul Sharma',
    course: 'SSC CGL Selection',
    text: 'The Vision Coaching Centre turned my dreams into reality. The faculty support here is unmatched, and the shortcut techniques for math are incredible.',
    image: 'https://i.pravatar.cc/150?u=rahul',
  },
  {
    name: 'Priya Verma',
    course: 'Bank PO Selection',
    text: 'Focused environment, regular tests, and personal attention helped me clear IBPS PO in my first attempt. Best coaching in Udaipur!',
    image: 'https://i.pravatar.cc/150?u=priya',
  },
  {
    name: 'Ankit Rajpurohit',
    course: 'NDA Preparation',
    text: 'Highly recommended for NDA aspirants. The study material is very comprehensive and covers everything from basic to advanced levels.',
    image: 'https://i.pravatar.cc/150?u=ankit',
  },
];

export const CONTACT_INFO = {
  address: 'Titanium Plaza Building, Near Thokar Chouraha, Main Road, Ayad, Udaipur (Raj.)',
  phone: '9352881234',
  email: 'info@thevisioncoaching.com',
  whatsapp: '9352881234',
  mapsLink: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.211475653456!2d73.7145!3d24.5854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e56550a144ad%3A0x4ef2756df825b87!2sThokar%20Chouraha%2C%20Ayad%2C%20Udaipur%2C%20Rajasthan%20313001!5e0!3m2!1sen!2sin!4v1716035200000!5m2!1sen!2sin',
};

export const GALLERY_IMAGES = [
  'https://picsum.photos/seed/edu1/800/600',
  'https://picsum.photos/seed/edu2/800/600',
  'https://picsum.photos/seed/edu3/800/600',
  'https://picsum.photos/seed/edu4/800/600',
  'https://picsum.photos/seed/edu5/800/600',
  'https://picsum.photos/seed/edu6/800/600',
];
