import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Search,
  Calendar,
  MessageCircle,
  Star,
  CheckCircle,
  Instagram,
  HelpCircle,
  TrendingUp,
  Shield,
  Users,
  Award
} from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import ServiceCard from '../components/ui/ServiceCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import { services } from '../data/services';
import { testimonials } from '../data/testimonials';

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary-50/30 to-secondary-50/30" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-sm text-primary font-medium mb-6"
            >
              ✨ Science of Your Skin, Simplified
            </motion.span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-gray-800 leading-tight mb-6">
              Discover the{' '}
              <span className="gradient-text">Science</span>
              {' '}Behind Your Best Skin
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Konsultasi skincare personal yang membantu Anda memahami kulit dan
              membangun rutinitas yang tepat — tanpa trial and error yang mahal.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link to="/consultation">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary text-base px-8 py-4"
                >
                  Book Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary text-base px-8 py-4"
                >
                  Explore Services
                </motion.button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">500+</p>
                  <p className="text-sm text-gray-500">Klien Happy</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Certified</p>
                  <p className="text-sm text-gray-500">Skin Analyst</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Evidence</p>
                  <p className="text-sm text-gray-500">Based Approach</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=700&fit=crop"
                alt="Skincare consultation"
                className="relative rounded-3xl shadow-2xl w-full object-cover"
              />
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-lg rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Success Rate</p>
                    <p className="text-xl font-bold text-gray-800">95%</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Problem Section
function ProblemSection() {
  const problems = [
    {
      icon: HelpCircle,
      title: 'Bingung dengan skincare yang cocok?',
      description: 'Terlalu banyak pilihan, bingung mulai dari mana. Setiap brand bilang produknya terbaik.',
      color: 'primary'
    },
    {
      icon: TrendingUp,
      title: 'Sudah coba mahal-mahal tapi tidak ada hasil?',
      description: 'Produk bagus di orang lain, tidak cocok di kulit Anda. Uang sudah habis, kulit tetap bermasalah.',
      color: 'secondary'
    },
    {
      icon: Shield,
      title: 'Kulit semakin bermasalah setelah coba-coba?',
      description: 'Over-exfoliate, skin barrier rusak, breakout parah. Malah lebih parah dari sebelumnya.',
      color: 'accent'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          subtitle="Pernah Merasa..."
          title="Skincare Harusnya Tidak Serumit Ini"
          description="Kami paham frustrasi Anda. Itulah kenapa Sintemologi hadir."
        />

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center bg-${problem.color}/10`}>
                <problem.icon className={`w-8 h-8 text-${problem.color}`} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-3">
                {problem.title}
              </h3>
              <p className="text-gray-600">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-2xl md:text-3xl font-heading font-semibold mb-4">
            Di Sintemologi, kami analyze kulit Anda secara mendalam
          </h3>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            dan create personalized routine yang actually works for YOU.
            Tidak ada lagi tebak-tebakan atau trial and error.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Skin Analysis',
      description: 'Detailed questionnaire, photo analysis, dan skin concern mapping untuk memahami kondisi kulit Anda secara mendalam.',
      features: ['Questionnaire komprehensif', 'Photo analysis', 'Skin concern mapping']
    },
    {
      number: '02',
      icon: Sparkles,
      title: 'Personalized Plan',
      description: 'Routine yang dibuat khusus untuk kulit Anda dengan product recommendations sesuai budget.',
      features: ['Custom routine', 'Budget-friendly options', 'Ingredient education']
    },
    {
      number: '03',
      icon: MessageCircle,
      title: 'Ongoing Support',
      description: 'Progress tracking dan routine adjustment untuk memastikan hasil maksimal.',
      features: ['Progress tracking', 'Routine adjustment', 'Q&A access']
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom">
        <SectionHeader
          subtitle="How It Works"
          title="3 Langkah Menuju Kulit Sehat"
          description="Proses yang simple tapi comprehensive untuk hasil yang nyata."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/30 to-secondary/30" />
              )}

              <div className="glass-card p-8 relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white">
                    <step.icon className="w-7 h-7" />
                  </div>
                  <span className="text-5xl font-heading font-bold text-gray-100">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-800 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {step.description}
                </p>
                <ul className="space-y-2">
                  {step.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-accent mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Services Preview Section
function ServicesPreviewSection() {
  const previewServices = services.slice(0, 3);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          subtitle="Our Services"
          title="Pilih Layanan yang Tepat untuk Anda"
          description="Berbagai pilihan konsultasi sesuai kebutuhan dan budget Anda."
        />

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {previewServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const previewTestimonials = testimonials.slice(0, 3);

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom">
        <SectionHeader
          subtitle="What Clients Say"
          title="Real Results, Real People"
          description="Dengar langsung dari klien yang sudah merasakan transformasi kulit mereka."
        />

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {previewTestimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/testimonials">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              See All Testimonials
              <ArrowRight className="w-4 h-4 ml-2" />
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}

// About Founder Preview Section
function FounderPreviewSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl blur-xl" />
            <img
              src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=500&h=600&fit=crop"
              alt="Founder Sintemologi"
              className="relative rounded-3xl shadow-lg w-full object-cover"
            />
            {/* Credentials Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Award className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Certified</p>
                  <p className="text-xs text-gray-500">Skin Analyst</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Meet Your Skin Expert
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-gray-800 mb-6">
              Hi, I'm Sarah Amelia
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Certified Skin Analyst dengan passion untuk membantu orang memahami kulit mereka.
              Setelah bertahun-tahun struggle dengan masalah kulit sendiri, saya memutuskan untuk
              belajar skincare secara mendalam dan sekarang ingin membantu Anda skip the trial and error.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-gray-600">
                <CheckCircle className="w-5 h-5 text-accent mr-3" />
                500+ klien sudah terbantu
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle className="w-5 h-5 text-accent mr-3" />
                Certified Skin Analyst
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle className="w-5 h-5 text-accent mr-3" />
                5+ tahun di skincare industry
              </li>
            </ul>
            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Read My Story
                <ArrowRight className="w-4 h-4 ml-2" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Featured In Section
function FeaturedInSection() {
  const media = [
    { name: 'Female Daily', logo: 'FD' },
    { name: 'Beautynesia', logo: 'BN' },
    { name: 'Fimela', logo: 'FM' },
    { name: 'Sociolla', logo: 'SO' },
    { name: 'Beauty Journal', logo: 'BJ' },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-primary-50/50 to-secondary-50/50">
      <div className="container-custom">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-gray-500 mb-8"
        >
          AS FEATURED IN
        </motion.p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {media.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-2xl font-heading font-semibold text-gray-300 hover:text-primary transition-colors"
            >
              {item.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Instagram Feed Section
function InstagramSection() {
  const posts = [
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1617897903246-719242758050?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=300&h=300&fit=crop',
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          subtitle="@sintemologi"
          title="Follow for Daily Skin Tips"
          description="Evidence-based skincare tips setiap hari di Instagram."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {posts.map((post, index) => (
            <motion.a
              key={index}
              href="https://instagram.com/sintemologi"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <img
                src={post}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-colors flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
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
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-secondary p-8 md:p-16 text-center"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-16 h-16 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-white mb-4">
              Ready to Transform Your Skin?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Book your consultation today and start your journey to healthier,
              more confident skin.
            </p>
            <Link to="/consultation">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-full hover:shadow-lg transition-all"
              >
                Book Your Consultation
                <Calendar className="w-5 h-5 ml-2" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Home Component
export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <ServicesPreviewSection />
      <FounderPreviewSection />
      <TestimonialsSection />
      <FeaturedInSection />
      <InstagramSection />
      <CTASection />
    </>
  );
}
