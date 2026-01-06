import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle, Star } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import ServiceCard from '../components/ui/ServiceCard';
import { services } from '../data/services';

// Page Header
function PageHeader() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary-50/30 to-secondary-50/30" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="relative container-custom px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-gray-800 mb-6">
            Personalized Skincare{' '}
            <span className="gradient-text">Consultation</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Pilih layanan yang sesuai dengan kebutuhan dan goals skincare Anda.
            Semua layanan kami dirancang untuk memberikan hasil yang nyata.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Services Grid
function ServicesGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Comparison Table
function ComparisonSection() {
  const features = [
    { name: 'Skin Analysis Questionnaire', basic: true, transformation: true, quick: false },
    { name: 'Photo Assessment', basic: true, transformation: true, quick: false },
    { name: 'Consultation Call', basic: '60 min', transformation: '60 min + 3x check-in', quick: '30 min' },
    { name: 'Written Summary', basic: true, transformation: true, quick: false },
    { name: 'Routine Plan', basic: true, transformation: true, quick: false },
    { name: 'Product Recommendations', basic: '3 budget options', transformation: '3 budget options', quick: '1-2 products' },
    { name: 'Progress Photo Review', basic: false, transformation: true, quick: false },
    { name: 'WhatsApp Support', basic: false, transformation: '3 bulan', quick: false },
    { name: 'Routine Adjustment', basic: false, transformation: true, quick: false },
    { name: 'Shopping Companion', basic: false, transformation: '1x included', quick: false },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="Compare Services"
          title="Pilih yang Tepat untuk Anda"
          description="Bandingkan fitur dari setiap layanan untuk menemukan yang paling sesuai."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="bg-gradient-to-r from-primary to-secondary text-white">
                  <th className="py-4 px-6 text-left font-heading font-semibold">Features</th>
                  <th className="py-4 px-6 text-center font-heading font-semibold">
                    Basic<br />
                    <span className="text-sm font-normal opacity-80">Rp 350K</span>
                  </th>
                  <th className="py-4 px-6 text-center font-heading font-semibold relative">
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-accent text-white text-xs rounded-full">
                      BEST
                    </span>
                    Transformation<br />
                    <span className="text-sm font-normal opacity-80">Rp 1.2M</span>
                  </th>
                  <th className="py-4 px-6 text-center font-heading font-semibold">
                    Quick<br />
                    <span className="text-sm font-normal opacity-80">Rp 150K</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={index} className="border-b border-gray-100 last:border-0">
                    <td className="py-4 px-6 text-gray-700">{feature.name}</td>
                    <td className="py-4 px-6 text-center">
                      {typeof feature.basic === 'boolean' ? (
                        feature.basic ? (
                          <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{feature.basic}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center bg-primary/5">
                      {typeof feature.transformation === 'boolean' ? (
                        feature.transformation ? (
                          <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{feature.transformation}</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {typeof feature.quick === 'boolean' ? (
                        feature.quick ? (
                          <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                        ) : (
                          <span className="text-gray-300">—</span>
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{feature.quick}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// What's Included
function WhatsIncludedSection() {
  const inclusions = [
    {
      title: 'Before Consultation',
      items: [
        'Detailed questionnaire tentang skin history',
        'Current routine & products review form',
        'Skin concern priority list',
        'Photo submission guidelines'
      ]
    },
    {
      title: 'During Consultation',
      items: [
        'Photo analysis & skin assessment',
        'Deep dive into skin concerns',
        'Ingredient education session',
        'Q&A session'
      ]
    },
    {
      title: 'After Consultation',
      items: [
        'Written summary dalam 48 jam',
        'Morning & evening routine guide',
        'Product recommendations with links',
        'Ingredient cheat sheet PDF'
      ]
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="What You Get"
          title="Comprehensive Consultation Experience"
          description="Setiap konsultasi dirancang untuk memberikan value maksimal."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {inclusions.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 md:p-8"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white font-bold mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start text-gray-600">
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="section-padding">
      <div className="container-custom px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 md:p-12 text-center"
        >
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-primary text-primary" />
            ))}
          </div>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            "Bingung pilih layanan yang mana? Chat kami untuk konsultasi gratis
            dan kami bantu tentukan layanan yang paling sesuai untuk kondisi kulit Anda."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/consultation">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Book Consultation
                <Calendar className="w-4 h-4 ml-2" />
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Ask a Question
                <ArrowRight className="w-4 h-4 ml-2" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <PageHeader />
      <ServicesGrid />
      <ComparisonSection />
      <WhatsIncludedSection />
      <CTASection />
    </>
  );
}
