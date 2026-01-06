import { motion } from 'framer-motion';

export default function SectionHeader({
  subtitle,
  title,
  description,
  centered = true,
  light = false
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}
    >
      {subtitle && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${
          light
            ? 'bg-white/20 text-white'
            : 'bg-primary/10 text-primary'
        }`}>
          {subtitle}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-heading font-semibold mb-4 ${
        light ? 'text-white' : 'text-gray-800'
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-lg ${
          centered ? 'mx-auto' : ''
        } ${light ? 'text-white/80' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
