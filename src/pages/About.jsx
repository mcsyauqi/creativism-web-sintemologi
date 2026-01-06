import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Heart,
  Leaf,
  Search,
  Shield,
  Sparkles,
  Users,
  CheckCircle
} from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';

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
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-gray-800 mb-6">
            Meet Your{' '}
            <span className="gradient-text">Skin Expert</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Di balik Sintemologi ada passion untuk membantu setiap orang
            merasa confident dengan kulit mereka.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Founder Story
function FounderStorySection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl blur-xl" />
            <img
              src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=800&fit=crop"
              alt="Sarah Amelia - Founder Sintemologi"
              className="relative rounded-3xl shadow-lg w-full object-cover"
            />

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Users className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold text-gray-800">500+</p>
                  <p className="text-xs text-gray-500">Happy Clients</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Award className="w-8 h-8 text-secondary" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Certified</p>
                  <p className="text-xs text-gray-500">Skin Analyst</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-gray-800 mb-6">
              Hi, I'm Sarah Amelia
            </h2>

            <div className="prose prose-lg text-gray-600 space-y-4">
              <p>
                <strong className="text-gray-800">Skincare changed my life.</strong>
              </p>
              <p>
                Dulu saya punya masalah kulit yang bikin insecure — jerawat yang tidak pernah
                berhenti, bekas jerawat yang susah hilang, kulit kusam yang bikin tidak pede.
                Sudah coba berbagai produk dari drugstore sampai high-end, tapi selalu trial
                and error. Uang habis, kulit malah tambah rusak.
              </p>
              <p>
                Sampai akhirnya saya belajar skincare secara serius — ingredients, skin science,
                formulation. Saya ambil sertifikasi sebagai Skin Analyst dan terus belajar
                dari berbagai sumber. <strong className="text-gray-800">Dan kulit saya berubah.</strong>
              </p>
              <p>
                Sekarang, saya ingin membantu Anda skip the trial and error. Dengan pendekatan
                berbasis science dan personalized untuk kondisi kulit ANDA, bukan skincare
                generik yang belum tentu cocok.
              </p>
              <p className="text-primary font-medium">
                Sintemologi lahir dari belief bahwa everyone deserves to feel confident
                in their skin — dan itu tidak harus mahal atau complicated.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Credentials Section
function CredentialsSection() {
  const credentials = [
    {
      icon: Award,
      title: 'Certified Skin Analyst',
      description: 'International Dermal Institute',
      color: 'primary'
    },
    {
      icon: BookOpen,
      title: 'Cosmetic Science Course',
      description: 'Formula Botanica, UK',
      color: 'secondary'
    },
    {
      icon: Users,
      title: '500+ Clients Consulted',
      description: 'Since 2019',
      color: 'accent'
    },
    {
      icon: Sparkles,
      title: '5+ Years Experience',
      description: 'In Skincare Industry',
      color: 'primary'
    }
  ];

  const contributions = [
    'Contributor di Female Daily',
    'Beautynesia Expert Panel',
    'Fimela Beauty Expert',
    'Guest Speaker di berbagai community events'
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="Credentials"
          title="Qualifications & Experience"
          description="Background yang mendukung expertise dalam skincare consultation."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {credentials.map((cred, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center bg-${cred.color}/10`}>
                <cred.icon className={`w-7 h-7 text-${cred.color}`} />
              </div>
              <h3 className="font-heading font-semibold text-gray-800 mb-1">
                {cred.title}
              </h3>
              <p className="text-sm text-gray-500">{cred.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 text-center"
        >
          <h3 className="text-xl font-heading font-semibold text-gray-800 mb-6">
            Media Contributions
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {contributions.map((item, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-primary/5 text-gray-700 rounded-full text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Philosophy Section
function PhilosophySection() {
  const principles = [
    {
      icon: Search,
      title: 'Evidence-Based',
      description: 'Recommendations based on research, not trends. Setiap saran didukung oleh science.',
      color: 'primary'
    },
    {
      icon: Heart,
      title: 'Budget-Friendly Options',
      description: 'Good skincare doesn\'t have to be expensive. Selalu ada pilihan untuk setiap budget.',
      color: 'secondary'
    },
    {
      icon: Leaf,
      title: 'Sustainable Routine',
      description: 'Build habits that last. Routine yang realistic dan bisa dipertahankan jangka panjang.',
      color: 'accent'
    },
    {
      icon: BookOpen,
      title: 'Education First',
      description: 'Understand your skin, make better choices. Bukan hanya recommend, tapi educate.',
      color: 'primary'
    },
    {
      icon: Shield,
      title: 'No Affiliate Pushing',
      description: 'Unbiased recommendations. Kami tidak dibayar oleh brand apapun.',
      color: 'secondary'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="Our Philosophy"
          title="The Sintemologi Approach"
          description="Prinsip yang menjadi dasar setiap konsultasi kami."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              <div className={`w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center bg-${principle.color}/10`}>
                <principle.icon className={`w-6 h-6 text-${principle.color}`} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-gray-800 mb-2">
                  {principle.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Media Features Section
function MediaSection() {
  const media = [
    { name: 'Female Daily', logo: 'FD' },
    { name: 'Beautynesia', logo: 'BN' },
    { name: 'Fimela', logo: 'FM' },
    { name: 'Sociolla', logo: 'SO' },
    { name: 'Beauty Journal', logo: 'BJ' },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="As Featured In"
          title="Media Features"
          description="Dipercaya oleh berbagai media dan platform kecantikan terkemuka."
        />

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {media.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-xl font-heading font-bold text-primary">
                  {item.logo}
                </span>
              </div>
              <p className="font-medium text-gray-700">{item.name}</p>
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
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-secondary p-8 md:p-16 text-center"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-white mb-4">
              Ready to Start Your Skin Journey?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Let's work together to understand your skin and build a routine that actually works.
            </p>
            <Link to="/consultation">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-full hover:shadow-lg transition-all"
              >
                Book Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <PageHeader />
      <FounderStorySection />
      <CredentialsSection />
      <PhilosophySection />
      <MediaSection />
      <CTASection />
    </>
  );
}
