import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Users, TrendingUp, Award, ArrowRight, Play } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import TestimonialCard from '../components/ui/TestimonialCard';
import { testimonials, stats } from '../data/testimonials';

// Page Header
function PageHeader() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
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
            Testimonials
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-gray-800 mb-6">
            Real Results,{' '}
            <span className="gradient-text">Real People</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Dengar langsung dari klien yang sudah merasakan transformasi kulit mereka
            dengan bantuan Sintemologi.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  const statItems = [
    {
      icon: Users,
      value: stats.totalClients,
      label: 'Klien Happy',
      color: 'primary'
    },
    {
      icon: Star,
      value: stats.rating,
      label: 'Rating',
      color: 'secondary'
    },
    {
      icon: TrendingUp,
      value: stats.improvementRate,
      label: `Improvement dalam ${stats.improvementPeriod}`,
      color: 'accent'
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container-custom px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statItems.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center bg-${stat.color}/10`}>
                <stat.icon className={`w-7 h-7 text-${stat.color}`} />
              </div>
              <p className={`text-4xl font-heading font-bold mb-2 text-${stat.color}`}>
                {stat.value}
              </p>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Before/After Gallery
function BeforeAfterSection() {
  const beforeAfterTestimonials = testimonials.filter(t => t.hasBeforeAfter);

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="Transformations"
          title="Before & After"
          description="Real transformations dari klien kami (dengan izin)."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {beforeAfterTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-1">
                <div className="relative">
                  <img
                    src={testimonial.beforeImage}
                    alt="Before"
                    className="w-full aspect-square object-cover"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-1 bg-gray-900/70 text-white text-xs rounded">
                    Before
                  </span>
                </div>
                <div className="relative">
                  <img
                    src={testimonial.afterImage}
                    alt="After"
                    className="w-full aspect-square object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-1 bg-primary text-white text-xs rounded">
                    After
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full">
                    {testimonial.skinType}
                  </span>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                    {testimonial.concern}
                  </span>
                </div>
                <p className="text-gray-700 mb-4 line-clamp-3">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.service}</p>
                  </div>
                  <p className="text-sm text-gray-400">{testimonial.duration}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          * Hasil dapat bervariasi. Foto digunakan dengan izin klien.
        </p>
      </div>
    </section>
  );
}

// Video Testimonials
function VideoTestimonialsSection() {
  const videos = [
    {
      id: 1,
      name: 'Anisa Rahma',
      thumbnail: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=300&fit=crop',
      service: 'Transformation Package'
    },
    {
      id: 2,
      name: 'Dewi Kartika',
      thumbnail: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=300&fit=crop',
      service: 'Skin Analysis'
    },
    {
      id: 3,
      name: 'Michelle Tan',
      thumbnail: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop',
      service: 'Transformation Package'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="Video Stories"
          title="Hear From Our Clients"
          description="Dengarkan cerita langsung dari klien tentang pengalaman mereka."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.name}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center"
                  >
                    <Play className="w-6 h-6 text-primary ml-1" />
                  </motion.div>
                </div>
              </div>
              <div className="p-4">
                <p className="font-semibold text-gray-800">{video.name}</p>
                <p className="text-sm text-gray-500">{video.service}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// All Testimonials Grid
function TestimonialsGrid() {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="All Reviews"
          title="What Clients Say"
          description="Semua testimonial dari klien kami."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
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
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-secondary p-8 md:p-16 text-center"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <Award className="w-16 h-16 mx-auto text-white/80 mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-white mb-4">
              Your Transformation Story is Next
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Join 500+ klien yang sudah merasakan perubahan.
              Book consultation Anda hari ini.
            </p>
            <Link to="/consultation">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-full hover:shadow-lg transition-all"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Testimonials() {
  return (
    <>
      <PageHeader />
      <StatsSection />
      <BeforeAfterSection />
      <VideoTestimonialsSection />
      <TestimonialsGrid />
      <CTASection />
    </>
  );
}
