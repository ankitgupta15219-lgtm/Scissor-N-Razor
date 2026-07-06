import { Service, Testimonial, GalleryItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'The Signature Haircut',
    category: 'hair',
    price: '₹799',
    duration: '45 Mins',
    description: 'Precision haircut by a Master Stylist tailored to your hair texture, face shape, and personal lifestyle. Includes hot towel wash, conditioning, massage, and expert styling with premium pomade.',
    iconName: 'Scissors'
  },
  {
    id: 's2',
    name: 'Royal Beard Sculpt & Trim',
    category: 'beard',
    price: '₹499',
    duration: '30 Mins',
    description: 'Custom beard sculpting with clean razor outlining, luxury beard oil, conditioning treatment, and high-frequency beard massage. Complete with therapeutic vapor-infused hot towels.',
    iconName: 'Sparkles'
  },
  {
    id: 's3',
    name: 'Imperial Charcoal Shave',
    category: 'grooming',
    price: '₹649',
    duration: '40 Mins',
    description: 'Traditional straight razor shave with premium charcoal prep-masks, rich warm lathering, continuous steam, double close-shave, and a calming cold towel massage finished with bespoke aftershave lotion.',
    iconName: 'Layers'
  },
  {
    id: 's4',
    name: 'Executive Hair Coloring',
    category: 'hair',
    price: '₹1,199',
    duration: '60 Mins',
    description: 'Seamless grey coverage, root touches, or customized fashion highlights. We use zero-ammonia premium organic products to protect and nourish your scalp.',
    iconName: 'Palette'
  },
  {
    id: 's5',
    name: 'Premium Detoxing Facial',
    category: 'grooming',
    price: '₹899',
    duration: '45 Mins',
    description: 'An advanced deep-cleansing facial therapy utilizing premium charcoal scrub, gentle blackhead extraction, organic steam, collagen recovery mask, and cooling jade roller massage.',
    iconName: 'Activity'
  },
  {
    id: 's6',
    name: 'The Scissor & Razor Ritual',
    category: 'combo',
    price: '₹1,699',
    duration: '90 Mins',
    description: 'Our ultimate grooming bundle. Combines the Signature Haircut, Royal Beard Sculpt, and the Imperial Charcoal Shave with an exclusive facial tonic and stress-relief shoulder massage.',
    iconName: 'Crown'
  }
];

export const BARBERS = [
  { id: 'b1', name: 'Kabir Singh', role: 'Founder & Master Barber', experience: '12+ Years' },
  { id: 'b2', name: 'Vikram Roy', role: 'Senior Hair Stylist', experience: '8 Years' },
  { id: 'b3', name: 'Aarav Malhotra', role: 'Beard & Shave Expert', experience: '6 Years' },
  { id: 'b4', name: 'Any Available Specialist', role: 'Top Talent', experience: 'Guaranteed Perfection' }
];

export const TIME_SLOTS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', 
  '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Classic Fade',
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g2',
    title: 'Precision Styling',
    category: 'hair',
    // Let's use our generated grooming session image here!
    image: '/src/assets/images/grooming_session_1783340357418.jpg'
  },
  {
    id: 'g3',
    title: 'Royal Beard Outlining',
    category: 'beard',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g4',
    title: 'Imperial Straight Shave',
    category: 'grooming',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g5',
    title: 'Textured Crop & Styling',
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1605497746444-ac9dbd50d691?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'g6',
    title: 'Therapeutic Hot Towel Service',
    category: 'grooming',
    image: 'https://images.unsplash.com/photo-1512690196236-4bab0b0f7112?q=80&w=600&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Sharma',
    role: 'Tech Executive',
    rating: 5,
    text: 'Scissor N Razor is a class apart in Ranchi. The attention to detail is remarkable. Kabir is an absolute artist with the shears. The premium coffee and gold-accented styling room create an incredibly upscale mood.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't2',
    name: 'Amit Verma',
    role: 'Creative Director',
    rating: 5,
    text: 'I travel from Jamshedpur just for their signature beard sculpt. The charcoal hot towel ritual is therapeutic. Absolute luxury and very hygienic. Definitely worth every rupee!',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 't3',
    name: 'Pratik Malhotra',
    role: 'Corporate Consultant',
    rating: 5,
    text: 'The best grooming experience I have ever had. From the booking interface down to the scalp massage, everything was flawless. Clean, professional, and the atmosphere makes you feel like royalty.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  }
];
