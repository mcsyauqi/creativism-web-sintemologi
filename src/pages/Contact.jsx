import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Instagram,
  Send,
  MessageCircle,
  Clock,
  CheckCircle
} from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import FAQItem from '../components/ui/FAQItem';
import { generalFaq } from '../data/faq';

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
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-gray-800 mb-6">
            Get In{' '}
            <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Punya pertanyaan? Kami siap membantu. Pilih cara yang paling nyaman untuk menghubungi kami.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Contact Options
function ContactOptionsSection() {
  const options = [
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@sintemologi.com',
      description: 'Untuk pertanyaan umum dan kerjasama',
      link: 'mailto:hello@sintemologi.com',
      color: 'primary'
    },
    {
      icon: Instagram,
      title: 'Instagram DM',
      value: '@sintemologi',
      description: 'Fast response untuk pertanyaan singkat',
      link: 'https://instagram.com/sintemologi',
      color: 'secondary',
      badge: 'FASTEST'
    },
    {
      icon: Phone,
      title: 'WhatsApp',
      value: '0812-XXXX-XXXX',
      description: 'Untuk booking dan pertanyaan urgent',
      link: 'https://wa.me/6281234567890',
      color: 'accent'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {options.map((option, index) => (
            <motion.a
              key={index}
              href={option.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative glass-card p-6 text-center group"
            >
              {option.badge && (
                <span className="absolute -top-3 right-4 px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                  {option.badge}
                </span>
              )}
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center bg-${option.color}/10 group-hover:bg-${option.color}/20 transition-colors`}>
                <option.icon className={`w-8 h-8 text-${option.color}`} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">
                {option.title}
              </h3>
              <p className={`text-lg font-medium text-${option.color} mb-2`}>
                {option.value}
              </p>
              <p className="text-sm text-gray-500">{option.description}</p>
            </motion.a>
          ))}
        </div>

        {/* Response Time Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left"
        >
          <Clock className="w-10 h-10 text-primary" />
          <div>
            <p className="font-semibold text-gray-800">Response Time</p>
            <p className="text-gray-600">
              Instagram DM: ~1-2 jam | Email: ~24 jam | WhatsApp: ~3-4 jam
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Contact Form
function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'consultation',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const subjects = [
    { value: 'consultation', label: 'Konsultasi' },
    { value: 'collaboration', label: 'Kerjasama' },
    { value: 'media', label: 'Media Inquiry' },
    { value: 'other', label: 'Lainnya' }
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeader
              subtitle="Send a Message"
              title="Contact Form"
              description="Isi form di bawah dan kami akan membalas secepatnya."
              centered={false}
            />

            <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
                    placeholder="Nama lengkap Anda"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all bg-white"
                  >
                    {subjects.map((subject) => (
                      <option key={subject.value} value={subject.value}>
                        {subject.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary"
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeader
              subtitle="Quick Chat"
              title="Prefer to Chat?"
              description="Hubungi kami langsung via Instagram atau WhatsApp untuk response yang lebih cepat."
              centered={false}
            />

            <div className="space-y-4">
              <a
                href="https://instagram.com/sintemologi"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 flex items-center gap-4 hover:border-secondary transition-colors block"
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <Instagram className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Instagram DM</p>
                  <p className="text-sm text-gray-500">@sintemologi • Fast response</p>
                </div>
              </a>

              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 flex items-center gap-4 hover:border-accent transition-colors block"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">WhatsApp</p>
                  <p className="text-sm text-gray-500">0812-XXXX-XXXX</p>
                </div>
              </a>
            </div>

            {/* Office Hours */}
            <div className="mt-8 glass-card p-6">
              <h3 className="font-heading font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Response Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Senin - Jumat</span>
                  <span className="text-gray-800 font-medium">09:00 - 21:00 WIB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sabtu - Minggu</span>
                  <span className="text-gray-800 font-medium">10:00 - 18:00 WIB</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom px-4">
        <SectionHeader
          subtitle="FAQ"
          title="Frequently Asked Questions"
          description="Jawaban untuk pertanyaan umum tentang Sintemologi."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 md:p-8 max-w-3xl mx-auto"
        >
          {generalFaq.map((faq, index) => (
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

export default function Contact() {
  return (
    <>
      <PageHeader />
      <ContactOptionsSection />
      <ContactFormSection />
      <FAQSection />
    </>
  );
}
