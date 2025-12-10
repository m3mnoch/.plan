import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '../ui';
import { BRAND } from '../../lib/constants';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center hero-pattern overflow-hidden">
      {/* Geometric decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2 }}
          className="absolute top-1/4 -right-20 w-96 h-96 border border-gravix-steel rounded-full"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.05 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] border border-gravix-steel rounded-full"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 2, delay: 0.3 }}
          className="absolute top-1/3 left-1/4 w-64 h-64 border border-gravix-red/20"
          style={{ transform: 'rotate(45deg)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gravix-white">
            {BRAND.trademark}
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="heading-hero text-gravix-white max-w-4xl mx-auto">
          Precision Adhesives Engineered for Production Environments
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-lg md:text-xl text-gravix-gray-400 max-w-3xl mx-auto leading-relaxed">
          Gravix delivers cyanoacrylate bonding systems built for manufacturing
          reliability—where bond integrity, cure consistency, and supply chain
          dependability matter.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg">
            Request Distributor Access
          </Button>
          <Button variant="outline" size="lg">
            Talk to Procurement
          </Button>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-gravix-gray-400 hover:text-gravix-white transition-colors"
            aria-label="Scroll to content"
          >
            <ChevronDown size={32} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
