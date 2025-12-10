import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Section } from '../ui';
import { BRAND, CTA_OPTIONS } from '../../lib/constants';

export function CTABlock() {
  return (
    <Section
      id="contact"
      className="bg-gradient-to-br from-gravix-slate to-gravix-charcoal"
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="heading-section text-gravix-white">
            Ready to Discuss Your Adhesive Requirements?
          </h2>
          <p className="mt-6 body-large text-gravix-gray-400 max-w-2xl mx-auto">
            Whether you&apos;re evaluating suppliers, scaling production, or exploring
            private label opportunities—our team is ready to support your
            procurement process.
          </p>
        </motion.div>
      </div>

      {/* CTA Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {CTA_OPTIONS.map((option, index) => (
          <motion.div
            key={option.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <button
              className={`
                w-full p-6 rounded-sm text-left transition-all duration-200
                group hover:scale-[1.02]
                ${
                  option.primary
                    ? 'bg-gravix-red hover:bg-gravix-red-hover'
                    : 'bg-gravix-slate hover:bg-gravix-steel border border-gravix-steel'
                }
              `}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gravix-white mb-2">
                    {option.title}
                  </h3>
                  <p className="text-sm text-gravix-gray-400">
                    {option.description}
                  </p>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-gravix-white opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Direct contact */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center"
      >
        <p className="text-gravix-gray-400">
          Or contact us directly:{' '}
          <a
            href={`mailto:${BRAND.email}`}
            className="text-gravix-white hover:text-gravix-red transition-colors font-medium"
          >
            {BRAND.email}
          </a>
        </p>
      </motion.div>
    </Section>
  );
}
