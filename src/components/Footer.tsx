import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-24 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="inline-block">
              <span className="font-serif text-3xl font-bold tracking-wider text-gold">
                N&G
              </span>
              <span className="block text-xs tracking-widest uppercase text-gray-400 mt-1">
                Salon & Art Studio
              </span>
            </a>
            <p className="text-gray-400 font-light leading-relaxed text-sm">
              Bhopal's premier destination for luxury hair, beauty, and grooming services. Experience the art of transformation in our premium studio.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-charcoal transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-charcoal transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-charcoal transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-400 hover:text-gold transition-colors text-sm font-light tracking-wide uppercase"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white">Our Services</h4>
            <ul className="space-y-4">
              {['Hair Styling', 'Beard Grooming', 'Bridal Makeup', 'Facials & Skin Care', 'Manicure & Pedicure', 'Hair Spa'].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-gold transition-colors text-sm font-light tracking-wide"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-gold shrink-0 mt-1" />
                <a href="https://maps.app.goo.gl/Q9xM1txG17wViaLW6" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm font-light leading-relaxed hover:text-gold transition-colors">
                  First Floor, Mandakini, JK Rd,<br />
                  In Front of Rudraksha Hospital,<br />
                  Kolar, Bhopal, MP 462042
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-gold shrink-0" />
                <a href="tel:+917354612624" className="text-gray-400 text-sm font-light hover:text-gold transition-colors">
                  +91 73546 12624
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-gold shrink-0" />
                <a href="mailto:info@neelandgouree.com" className="text-gray-400 text-sm font-light hover:text-gold transition-colors">
                  info@neelandgouree.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs tracking-wider uppercase">
            &copy; {new Date().getFullYear()} Neel & Gouree Salon. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-500 tracking-wider uppercase">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
