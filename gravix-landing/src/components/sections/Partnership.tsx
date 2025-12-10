import { motion } from 'framer-motion';
import { Section } from '../ui';
import { PARTNERSHIP_PILLARS } from '../../lib/constants';

export function Partnership() {
  return (
    <Section
      id="partnership"
      dark
    >
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Partnership</span>
          <h2 className="heading-section text-gravix-white mt-2">
            Why Manufacturers Choose GRAVIX as Their Bonding Systems Partner
          </h2>
          <p className="mt-6 body-large text-gravix-gray-400 max-w-3xl mx-auto">
            Adhesive supply isn&apos;t transactional—it&apos;s operational infrastructure.
            Gravix delivers the consistency, scalability, and partnership
            alignment that procurement teams require.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PARTNERSHIP_PILLARS.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-sm bg-gravix-slate mb-4">
                <Icon className="w-7 h-7 text-gravix-red" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-gravix-white mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-gravix-gray-400 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
