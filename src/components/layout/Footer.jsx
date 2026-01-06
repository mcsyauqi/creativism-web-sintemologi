import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Mail, Phone, ArrowRight } from 'lucide-react';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Testimonials', path: '/testimonials' },
];

const services = [
  { name: 'Skin Analysis', path: '/services#skin-analysis' },
  { name: 'Transformation Package', path: '/services#transformation' },
  { name: 'Quick Consult', path: '/services#quick-consult' },
  { name: 'Shopping Companion', path: '/services#shopping-companion' },
];

const socials = [
  { icon: Instagram, href: 'https://instagram.com/sintemologi', label: 'Instagram' },
  { icon: Mail, href: 'mailto:hello@sintemologi.com', label: 'Email' },
  { icon: Phone, href: 'https://wa.me/6281234567890', label: 'WhatsApp' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-white to-primary-50/50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 mb-16 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-heading font-semibold text-gray-800 mb-4">
            Get Weekly Skin Tips
          </h3>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Evidence-based skincare tips langsung ke inbox Anda. No spam, just science.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="btn-primary whitespace-nowrap"
            >
              Subscribe
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.button>
          </form>
        </motion.div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-heading font-semibold gradient-text">
                Sintemologi
              </span>
            </Link>
            <p className="text-gray-600 text-sm mb-4">
              Science of Your Skin, Simplified.
            </p>
            <p className="text-gray-500 text-sm">
              Konsultasi skincare personal berbasis science untuk membantu Anda menemukan routine yang tepat.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-gray-800 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-600 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-gray-800 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-gray-600 hover:text-primary transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-gray-800 mb-4">
              Connect
            </h4>
            <div className="flex space-x-4 mb-4">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <div className="text-sm text-gray-600 space-y-1">
              <p>hello@sintemologi.com</p>
              <p>@sintemologi</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} Sintemologi. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Created with ♡ by{' '}
            <a
              href="https://creativism.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Creativism
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
