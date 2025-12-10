import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Section } from '../ui';
import { ADVANTAGES } from '../../lib/constants';

export function WhyGravix() {
  return (
    <Section
      id="why-gravix"
      className="bg-gravix-gray-100"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left column - intro */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">The Gravix Advantage</span>
          <h2 className="heading-section text-gravix-slate mt-2">
            Why Cyanoacrylate from GRAVIX?
          </h2>
          <p className="mt-6 body-large text-gravix-steel">
            Cyanoacrylate isn&apos;t just fast-setting glue—it&apos;s a precision bonding
            chemistry. Gravix formulations are engineered for industrial
            repeatability, not retail convenience.
          </p>
        </motion.div>

        {/* Right column - advantages grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {ADVANTAGES.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start space-x-3"
            >
              <div className="flex-shrink-0 mt-1">
                <div className="w-5 h-5 rounded-full bg-gravix-red/10 flex items-center justify-center">
                  <Check className="w-3 h-3 text-gravix-red" strokeWidth={3} />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gravix-slate mb-1">
                  {advantage.title}
                </h4>
                <p className="text-sm text-gravix-steel leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
