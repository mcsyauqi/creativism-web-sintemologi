import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  CheckCircle,
  FileText,
  Video,
  Send,
  ArrowRight
} from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import FAQItem from '../components/ui/FAQItem';
import { services } from '../data/services';
import { consultationFaq } from '../data/faq';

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
            Book Now
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-gray-800 mb-6">
            Book Your{' '}
            <span className="gradient-text">Consultation</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Pilih layanan dan jadwal yang sesuai untuk memulai perjalanan skincare Anda.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Service Selection
function ServiceSelection({ selectedService, setSelectedService }) {
  const consultationServices = services.filter(s => s.id !== 'corporate-workshop');

  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="Step 1"
          title="Pilih Layanan"
          description="Pilih layanan yang sesuai dengan kebutuhan Anda."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {consultationServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedService(service.id)}
              className={`relative cursor-pointer rounded-2xl p-6 border-2 transition-all ${
                selectedService === service.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-primary/50'
              }`}
            >
              {service.badge && (
                <span className="absolute -top-3 right-4 px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                  {service.badge}
                </span>
              )}
              {selectedService === service.id && (
                <div className="absolute top-4 right-4">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
              )}
              <h3 className="font-heading font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>
              <p className="text-2xl font-bold gradient-text mb-2">
                {service.price}
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-1" />
                {service.duration}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Calendly Section
function CalendlySection({ selectedService }) {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="Step 2"
          title="Pilih Jadwal"
          description="Pilih waktu yang paling nyaman untuk Anda."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 md:p-8"
        >
          {/* Calendly Placeholder */}
          <div className="bg-gray-50 rounded-xl p-8 md:p-12 text-center min-h-[500px] flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
              <Calendar className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-semibold text-gray-800 mb-4">
              Calendly Booking
            </h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              Kalendar booking akan muncul di sini. Pilih tanggal dan waktu yang tersedia untuk konsultasi Anda.
            </p>
            {selectedService ? (
              <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
                <p className="text-sm text-gray-500">Layanan dipilih:</p>
                <p className="font-semibold text-primary">
                  {services.find(s => s.id === selectedService)?.title}
                </p>
              </div>
            ) : (
              <p className="text-sm text-gray-400 mb-6">
                Pilih layanan di atas untuk melanjutkan
              </p>
            )}
            <a
              href="https://calendly.com/sintemologi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Open Calendly
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            * Setelah booking, Anda akan menerima email konfirmasi dan form questionnaire
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// What to Expect Section
function WhatToExpectSection() {
  const steps = [
    {
      icon: FileText,
      title: 'Before',
      description: 'Fill questionnaire yang kami kirim via email setelah booking confirmed.',
      items: ['Skin history form', 'Current routine form', 'Photo submission']
    },
    {
      icon: Video,
      title: 'During',
      description: 'Deep dive discussion via Zoom sesuai jadwal yang dipilih.',
      items: ['Skin analysis', 'Concern discussion', 'Q&A session']
    },
    {
      icon: Send,
      title: 'After',
      description: 'Terima written summary & plan dalam 48 jam setelah konsultasi.',
      items: ['Routine guide', 'Product list', 'Ingredient cheat sheet']
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="What to Expect"
          title="Consultation Process"
          description="Ini yang akan Anda alami selama proses konsultasi."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/30 to-secondary/30" />
              )}

              <div className="glass-card p-6 relative z-10">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white mb-4">
                  <step.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {step.description}
                </p>
                <ul className="space-y-2">
                  {step.items.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-accent mr-2" />
                      {item}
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

// FAQ Section
function FAQSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="FAQ"
          title="Frequently Asked Questions"
          description="Jawaban untuk pertanyaan yang sering ditanyakan."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 md:p-8 max-w-3xl mx-auto"
        >
          {consultationFaq.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function Consultation() {
  const [selectedService, setSelectedService] = useState('skin-analysis');

  return (
    <>
      <PageHeader />
      <ServiceSelection
        selectedService={selectedService}
        setSelectedService={setSelectedService}
      />
      <CalendlySection selectedService={selectedService} />
      <WhatToExpectSection />
      <FAQSection />
    </>
  );
}
