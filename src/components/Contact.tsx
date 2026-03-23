import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-medium tracking-[0.2em] uppercase text-sm"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif text-charcoal mt-4 leading-tight"
          >
            Book Your <span className="italic font-light text-gold-dark">Appointment</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-beige rounded-full flex items-center justify-center text-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-charcoal mb-2">Visit Us</h4>
                  <p className="text-gray-600 font-light leading-relaxed">
                    <a href="https://maps.app.goo.gl/Q9xM1txG17wViaLW6" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                      First Floor, Mandakini, JK Rd,<br />
                      In Front of Rudraksha Hospital,<br />
                      Kolar, Sarvdharm Colony, Kolar Rd,<br />
                      Bhopal, Madhya Pradesh 462042
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-beige rounded-full flex items-center justify-center text-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-charcoal mb-2">Call Us</h4>
                  <p className="text-gray-600 font-light leading-relaxed">
                    <a href="tel:+917354612624" className="hover:text-gold transition-colors">+91 73546 12624</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-beige rounded-full flex items-center justify-center text-gold shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-charcoal mb-2">Opening Hours</h4>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Monday - Sunday<br />
                    10:00 AM - 8:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="h-64 rounded-2xl overflow-hidden shadow-lg border border-beige">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1m3!1m2!1s0x3962fc625e1a3d25%3A0x9f81a7d65b1b4d3!2sNeel%20%26%20Gouree%20Unisex%20Salon%20And%20Art%20Studio!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-beige p-10 rounded-3xl shadow-sm border border-beige-dark"
          >
            <h3 className="text-3xl font-serif text-charcoal mb-8">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2 tracking-wider uppercase">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-4 bg-white border border-beige-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all font-light"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2 tracking-wider uppercase">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-4 bg-white border border-beige-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all font-light"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-charcoal mb-2 tracking-wider uppercase">Service Interested In</label>
                <select
                  id="service"
                  className="w-full px-4 py-4 bg-white border border-beige-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all font-light text-gray-600"
                >
                  <option value="">Select a service</option>
                  <option value="haircut">Hair Cutting & Styling</option>
                  <option value="color">Hair Coloring</option>
                  <option value="spa">Hair Spa</option>
                  <option value="beard">Beard Grooming</option>
                  <option value="facial">Facials & Skin Care</option>
                  <option value="nails">Manicure & Pedicure</option>
                  <option value="bridal">Bridal Makeup</option>
                  <option value="party">Party Makeup</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2 tracking-wider uppercase">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-4 bg-white border border-beige-dark rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all font-light resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-charcoal text-white font-medium tracking-widest uppercase text-sm rounded-xl hover:bg-gold transition-colors duration-300 flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
