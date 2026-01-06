import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Clock, ArrowRight, Search, Sparkles, Zap, ShoppingBag, Building } from 'lucide-react';

const iconMap = {
  Search: Search,
  Sparkles: Sparkles,
  Zap: Zap,
  ShoppingBag: ShoppingBag,
  Building: Building,
};

export default function ServiceCard({ service, featured = false, index = 0 }) {
  const Icon = iconMap[service.icon] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={`relative rounded-2xl overflow-hidden ${
        service.popular
          ? 'bg-gradient-to-br from-primary to-secondary p-[2px]'
          : 'border border-gray-200'
      }`}
    >
      {service.badge && (
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
            {service.badge}
          </span>
        </div>
      )}

      <div className={`h-full rounded-2xl p-6 md:p-8 ${
        service.popular ? 'bg-white' : 'bg-white'
      }`}>
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
          service.popular
            ? 'bg-gradient-to-br from-primary to-secondary text-white'
            : 'bg-primary/10 text-primary'
        }`}>
          <Icon className="w-6 h-6" />
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl font-heading font-semibold text-gray-800 mb-1">
          {service.title}
        </h3>
        <p className="text-sm text-gray-500 mb-4">{service.subtitle}</p>

        {/* Price */}
        <div className="mb-4">
          <span className={`text-3xl font-heading font-bold ${
            service.popular ? 'gradient-text' : 'text-gray-800'
          }`}>
            {service.price}
          </span>
        </div>

        {/* Duration */}
        <div className="flex items-center text-sm text-gray-500 mb-6">
          <Clock className="w-4 h-4 mr-2" />
          {service.duration}
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-6">
          {service.features.map((feature, i) => (
            <li key={i} className="flex items-start text-sm text-gray-600">
              <Check className={`w-5 h-5 mr-2 flex-shrink-0 ${
                service.popular ? 'text-primary' : 'text-accent'
              }`} />
              {feature}
            </li>
          ))}
        </ul>

        {/* Best For */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <p className="text-sm">
            <span className="font-semibold text-gray-700">Best for: </span>
            <span className="text-gray-600">{service.bestFor}</span>
          </p>
        </div>

        {/* CTA */}
        <Link to="/consultation">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
              service.popular
                ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30'
                : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
            }`}
          >
            Book Now
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}
