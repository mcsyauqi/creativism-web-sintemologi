import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6 md:p-8"
    >
      {/* Quote Icon */}
      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-4">
        <Quote className="w-5 h-5 text-primary" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-700 mb-6 leading-relaxed">
        "{testimonial.quote}"
      </p>

      {/* Skin Info */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full">
          {testimonial.skinType}
        </span>
        <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
          {testimonial.concern}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div>
          <p className="font-semibold text-gray-800">{testimonial.name}</p>
          <p className="text-sm text-gray-500">
            {testimonial.service} • {testimonial.duration}
          </p>
        </div>
        <span className="text-sm text-gray-400">{testimonial.age} yo</span>
      </div>
    </motion.div>
  );
}
