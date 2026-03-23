import { motion } from 'motion/react';
import { Star, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop"
                alt="Salon Interior"
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-gold/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-charcoal/5 rounded-full blur-3xl -z-10"></div>
            
            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-beige-dark flex items-center gap-4 z-20"
            >
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white">
                <Star size={28} fill="currentColor" />
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-charcoal">5.0</p>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Top Rated Salon</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <span className="text-gold font-medium tracking-[0.2em] uppercase text-sm">
                About Our Studio
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-charcoal mt-4 leading-tight">
                Elevating Beauty & <br />
                <span className="italic font-light text-gold-dark">Grooming Standards</span>
              </h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed font-light">
              Welcome to Neel & Gouree Unisex Salon And Art Studio, Bhopal's premier destination for high-quality beauty and grooming services. We believe that true beauty comes from confidence, and our mission is to help you look and feel your absolute best.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed font-light">
              With a team of experienced stylists and makeup artists, we provide a comfortable, luxurious environment where every client receives personalized attention. From precision haircuts to transformative bridal makeup, we use only premium products to ensure exceptional results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                'Experienced Stylists',
                'Premium Products',
                'Comfortable Environment',
                'Personalized Care',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-gold" size={20} />
                  <span className="text-charcoal font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <a
                href="#services"
                className="inline-block border-b-2 border-gold pb-1 text-charcoal font-medium tracking-wider uppercase text-sm hover:text-gold transition-colors"
              >
                Discover Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
