import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import BlogCard from '../components/ui/BlogCard';
import { blogPosts, categories } from '../data/blog';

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
            Blog
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-semibold text-gray-800 mb-6">
            Skin{' '}
            <span className="gradient-text">Education</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Evidence-based skincare tips, ingredient guides, dan knowledge untuk
            membantu Anda membuat keputusan skincare yang lebih baik.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Featured Article
function FeaturedSection() {
  const featuredPost = blogPosts.find(post => post.featured);

  if (!featuredPost) return null;

  return (
    <section className="section-padding bg-white pt-0">
      <div className="container-custom px-4">
        <BlogCard post={featuredPost} featured />
      </div>
    </section>
  );
}

// Category Filter and Articles Grid
function ArticlesSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPosts = activeCategory === 'all'
    ? blogPosts
    : blogPosts.filter(post => post.category.toLowerCase() === activeCategory);

  return (
    <section className="section-padding bg-gradient-to-b from-background to-white">
      <div className="container-custom px-4">
        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-500">No articles found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// Newsletter CTA
function NewsletterSection() {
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
              Never Miss a Skin Tip
            </h2>
            <p className="text-lg text-white/90 max-w-xl mx-auto mb-8">
              Subscribe untuk mendapatkan artikel terbaru dan exclusive skin tips langsung ke email Anda.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-6 py-3 bg-white text-primary font-semibold rounded-full hover:shadow-lg transition-all"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Blog() {
  return (
    <>
      <PageHeader />
      <FeaturedSection />
      <ArticlesSection />
      <NewsletterSection />
    </>
  );
}
