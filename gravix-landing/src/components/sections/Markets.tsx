import { motion } from 'framer-motion';
import { Section, Card } from '../ui';
import { MARKETS } from '../../lib/constants';

export function Markets() {
  return (
    <Section
      id="industries"
      label="Industries"
      title="Markets We Serve"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MARKETS.map((market, index) => {
          const Icon = market.icon;
          return (
            <motion.div
              key={market.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-gravix-gray-100">
                      <Icon
                        className="w-6 h-6 text-gravix-steel"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gravix-slate mb-2">
                      {market.title}
                    </h3>
                    <p className="text-sm text-gravix-steel leading-relaxed">
                      {market.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
