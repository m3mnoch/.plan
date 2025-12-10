import { motion } from 'framer-motion';
import { Section } from '../ui';

const stats = [
  { value: '12+', label: 'Industrial Verticals' },
  { value: 'ISO', label: 'Aligned Manufacturing' },
  { value: '100%', label: 'Supply Consistency' },
];

export function About() {
  return (
    <Section
      id="about"
      label="About Gravix"
      title="Industrial Bonding Systems. Strategic Supply Partnership."
      className="bg-gravix-gray-100"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gravix-steel body-large mb-6">
            GRAVIX operates from our Eastern European manufacturing base,
            engineering cyanoacrylate adhesive systems purpose-built for
            industrial and commercial applications. As part of the GlueMasters
            Industrial Solutions portfolio, we combine precision chemistry with
            scalable supply infrastructure.
          </p>
          <p className="text-gravix-steel body-large">
            Our formulations are developed for production environments—where
            cure dynamics, viscosity control, and batch consistency directly
            impact operational output. Gravix exists to solve bonding problems
            at scale, not sell products.
          </p>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center md:text-left"
              >
                <div className="text-2xl md:text-3xl font-bold text-gravix-slate">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-gravix-steel uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/3] bg-gravix-slate rounded-sm overflow-hidden relative">
            {/* Abstract industrial visual */}
            <div className="absolute inset-0 bg-gradient-to-br from-gravix-slate to-gravix-charcoal">
              {/* Grid pattern overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, #94A3B8 1px, transparent 1px),
                    linear-gradient(to bottom, #94A3B8 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                }}
              />

              {/* Abstract shapes */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-gravix-red/30 rounded-full" />
              <div className="absolute bottom-1/4 right-1/4 w-48 h-1 bg-gravix-red/50" />
              <div className="absolute top-1/2 right-1/3 w-24 h-24 border border-gravix-gray-400/30 rotate-45" />

              {/* Center element */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-4xl md:text-5xl font-bold text-gravix-white tracking-tight">
                    GRAVIX
                  </span>
                  <div className="mt-2 text-xs uppercase tracking-[0.3em] text-gravix-gray-400">
                    Precision Bonding
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative corner */}
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-gravix-gray-200 rounded-sm -z-10" />
        </motion.div>
      </div>
    </Section>
  );
}
