import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface SectionProps {
  id?: string;
  label?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  containerClassName?: string;
}

export function Section({
  id,
  label,
  title,
  subtitle,
  children,
  className = '',
  dark = false,
  containerClassName = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`
        py-20 md:py-28
        ${dark ? 'bg-gravix-charcoal text-gravix-white' : 'bg-gravix-white'}
        ${className}
      `}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {(label || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-12 md:mb-16"
          >
            {label && (
              <span className={`section-label ${dark ? 'text-gravix-red' : ''}`}>
                {label}
              </span>
            )}
            {title && (
              <h2
                className={`heading-section mt-2 ${
                  dark ? 'text-gravix-white' : 'text-gravix-slate'
                }`}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={`mt-4 body-large max-w-3xl ${
                  dark ? 'text-gravix-gray-400' : 'text-gravix-steel'
                }`}
              >
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
