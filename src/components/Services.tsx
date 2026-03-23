import { motion } from 'motion/react';
import { Scissors, Palette, Sparkles, User, Droplets, Heart, Crown, PartyPopper } from 'lucide-react';

const services = [
  {
    title: 'Hair Cutting & Styling',
    description: 'Precision cuts and modern styling tailored to your face shape and lifestyle.',
    icon: <Scissors size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2669&auto=format&fit=crop',
  },
  {
    title: 'Hair Coloring',
    description: 'From subtle highlights to bold transformations using premium color products.',
    icon: <Palette size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2636&auto=format&fit=crop',
  },
  {
    title: 'Hair Spa',
    description: 'Deep conditioning treatments to restore health, shine, and vitality to your hair.',
    icon: <Sparkles size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2670&auto=format&fit=crop',
  },
  {
    title: 'Beard Grooming',
    description: 'Expert trimming, shaping, and conditioning for the modern gentleman.',
    icon: <User size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2670&auto=format&fit=crop',
  },
  {
    title: 'Facials & Skin Care',
    description: 'Rejuvenating treatments customized for your unique skin type and concerns.',
    icon: <Droplets size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2670&auto=format&fit=crop',
  },
  {
    title: 'Manicure & Pedicure',
    description: 'Luxurious nail care services for perfectly groomed hands and feet.',
    icon: <Heart size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2669&auto=format&fit=crop',
  },
  {
    title: 'Bridal Makeup',
    description: 'Flawless, long-lasting makeup to make you look stunning on your special day.',
    icon: <Crown size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2671&auto=format&fit=crop',
  },
  {
    title: 'Party Makeup',
    description: 'Glamorous looks designed to turn heads at any event or celebration.',
    icon: <PartyPopper size={32} strokeWidth={1.5} />,
    image: 'https://images.unsplash.com/photo-1512496015851-a1c82c234551?q=80&w=2574&auto=format&fit=crop',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-medium tracking-[0.2em] uppercase text-sm"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif text-charcoal mt-4 leading-tight"
          >
            Signature <span className="italic font-light text-gold-dark">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-gray-600 mt-6 text-lg font-light"
          >
            Experience the pinnacle of beauty and grooming with our comprehensive range of professional services.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative bg-beige rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image Background */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-charcoal/20 transition-colors duration-500 z-10"></div>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gold shadow-lg">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 relative z-20 bg-white h-full transform transition-transform duration-500">
                <h3 className="text-xl font-serif font-bold text-charcoal mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-light text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center text-sm font-medium tracking-wider uppercase text-charcoal group-hover:text-gold transition-colors"
                >
                  Book Now
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
