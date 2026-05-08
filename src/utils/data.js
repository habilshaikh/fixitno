export const SERVICES = [
  {
    id: 'electrician',
    label: 'Electrician',
    emoji: '⚡',
    color: 'from-yellow-500/20 to-orange-500/20',
    borderColor: 'border-yellow-500/30',
    accent: '#fbbf24',
    description: 'Wiring, panels, outlets & emergency repairs',
    avgTime: '45 min',
    avgPrice: '₹499',
  },
  {
    id: 'plumber',
    label: 'Plumber',
    emoji: '🔧',
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
    accent: '#60a5fa',
    description: 'Pipes, leaks, drains & water heaters',
    avgTime: '30 min',
    avgPrice: '₹399',
  },
  {
    id: 'cleaner',
    label: 'Cleaner',
    emoji: '✨',
    color: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'border-green-500/30',
    accent: '#4ade80',
    description: 'Deep clean, regular & post-construction',
    avgTime: '2 hrs',
    avgPrice: '₹699',
  },
  {
    id: 'carpenter',
    label: 'Carpenter',
    emoji: '🪚',
    color: 'from-amber-500/20 to-yellow-700/20',
    borderColor: 'border-amber-500/30',
    accent: '#f59e0b',
    description: 'Furniture, doors, cabinets & custom work',
    avgTime: '1 hr',
    avgPrice: '₹599',
  },
]

const AVATARS = [
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Arjun&backgroundColor=b6e3f4',
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Priya&backgroundColor=c0aede',
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Ravi&backgroundColor=d1d4f9',
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Sneha&backgroundColor=ffd5dc',
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Kabir&backgroundColor=b6e3f4',
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Meera&backgroundColor=c0aede',
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Aryan&backgroundColor=d1d4f9',
  'https://api.dicebear.com/8.x/avataaars/svg?seed=Kavya&backgroundColor=ffdfbf',
]

export const PROFESSIONALS = [
  // Electricians
  { id: 1, service: 'electrician', name: 'Arjun Mehta', rating: 4.9, reviews: 312, experience: 8, price: '₹499/hr', available: true, badge: 'Top Rated', skills: ['Panel Upgrades', 'Emergency', 'Smart Home'] },
  { id: 2, service: 'electrician', name: 'Vikram Singh', rating: 4.7, reviews: 198, experience: 6, price: '₹449/hr', available: true, badge: null, skills: ['Wiring', 'Outlets', 'Safety Audits'] },
  { id: 3, service: 'electrician', name: 'Ramesh Nair', rating: 4.5, reviews: 87, experience: 4, price: '₹399/hr', available: false, badge: null, skills: ['Lighting', 'Fans', 'Basic Repairs'] },
  { id: 4, service: 'electrician', name: 'Deepak Rao', rating: 4.8, reviews: 241, experience: 10, price: '₹549/hr', available: true, badge: 'Expert', skills: ['Industrial', 'Commercial', 'Emergency'] },
  // Plumbers
  { id: 5, service: 'plumber', name: 'Priya Sharma', rating: 4.9, reviews: 276, experience: 7, price: '₹399/hr', available: true, badge: 'Top Rated', skills: ['Leak Repair', 'Drain Cleaning', 'Heaters'] },
  { id: 6, service: 'plumber', name: 'Suresh Kumar', rating: 4.6, reviews: 154, experience: 5, price: '₹349/hr', available: true, badge: null, skills: ['Pipes', 'Fixtures', 'Bathrooms'] },
  { id: 7, service: 'plumber', name: 'Anil Gupta', rating: 4.4, reviews: 62, experience: 3, price: '₹299/hr', available: false, badge: null, skills: ['Basic Repairs', 'Taps', 'Toilets'] },
  { id: 8, service: 'plumber', name: 'Mohan Pillai', rating: 4.8, reviews: 189, experience: 9, price: '₹449/hr', available: true, badge: 'Expert', skills: ['Emergency', 'Borewell', 'Commercial'] },
  // Cleaners
  { id: 9, service: 'cleaner', name: 'Meera Patel', rating: 4.9, reviews: 423, experience: 5, price: '₹699/visit', available: true, badge: 'Top Rated', skills: ['Deep Clean', 'Move-in/out', 'Sanitisation'] },
  { id: 10, service: 'cleaner', name: 'Kavya Reddy', rating: 4.7, reviews: 201, experience: 4, price: '₹599/visit', available: true, badge: null, skills: ['Regular Clean', 'Kitchen', 'Bathrooms'] },
  { id: 11, service: 'cleaner', name: 'Anita Bose', rating: 4.5, reviews: 98, experience: 3, price: '₹499/visit', available: true, badge: null, skills: ['Basic Clean', 'Dusting', 'Mopping'] },
  { id: 12, service: 'cleaner', name: 'Sunita Joshi', rating: 4.8, reviews: 315, experience: 6, price: '₹749/visit', available: false, badge: 'Expert', skills: ['Post-Construction', 'Office', 'Industrial'] },
  // Carpenters
  { id: 13, service: 'carpenter', name: 'Ravi Kapoor', rating: 4.9, reviews: 287, experience: 12, price: '₹599/hr', available: true, badge: 'Top Rated', skills: ['Custom Furniture', 'Doors', 'Wardrobes'] },
  { id: 14, service: 'carpenter', name: 'Aryan Shah', rating: 4.6, reviews: 143, experience: 7, price: '₹499/hr', available: true, badge: null, skills: ['Cabinets', 'Shelves', 'Repairs'] },
  { id: 15, service: 'carpenter', name: 'Kishore Verma', rating: 4.4, reviews: 56, experience: 4, price: '₹399/hr', available: false, badge: null, skills: ['Basic Repairs', 'Beds', 'Tables'] },
  { id: 16, service: 'carpenter', name: 'Sunil Dubey', rating: 4.8, reviews: 211, experience: 9, price: '₹649/hr', available: true, badge: 'Expert', skills: ['Modular Kitchen', 'False Ceiling', 'Flooring'] },
].map((p, i) => ({ ...p, avatar: AVATARS[i % AVATARS.length] }))

export const TESTIMONIALS = [
  { name: 'Aditi Sharma', role: 'Homeowner, Mumbai', text: 'Got an electrician within 20 minutes during a blackout. Absolutely life-saving service!', rating: 5, avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=AditiS&backgroundColor=ffd5dc' },
  { name: 'Rohit Verma', role: 'Tenant, Bangalore', text: 'The plumber was professional, quick, and fixed my burst pipe the same evening. 10/10!', rating: 5, avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=RohitV&backgroundColor=b6e3f4' },
  { name: 'Sanya Kapoor', role: 'Office Manager, Delhi', text: 'Booked weekly cleaning for our office. Consistent quality every single time.', rating: 5, avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=SanyaK&backgroundColor=c0aede' },
  { name: 'Harsh Malhotra', role: 'New Homeowner, Pune', text: 'The carpenter built my entire modular kitchen. Exceptional craftsmanship at fair prices.', rating: 5, avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=HarshM&backgroundColor=d1d4f9' },
]

export const STATS = [
  { label: 'Service Pros', value: '2,400+' },
  { label: 'Cities', value: '48' },
  { label: 'Happy Customers', value: '1.2L+' },
  { label: 'Avg Response', value: '< 30 min' },
]
