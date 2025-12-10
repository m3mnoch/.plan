import { motion } from 'framer-motion';
import { Section, Badge } from '../ui';
import { PRODUCTS } from '../../lib/constants';

export function Products() {
  return (
    <Section
      id="products"
      label="Product Range"
      title="Viscosity-Based Formulation Portfolio"
      subtitle="Industrial adhesive systems categorized by application viscosity—select the right formulation for your substrate, gap tolerance, and cure requirements."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {PRODUCTS.map((product, index) => (
          <motion.div
            key={product.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group"
          >
            <div className="bg-gravix-white border border-gravix-gray-200 rounded-sm overflow-hidden h-full hover:border-gravix-red transition-colors duration-200 hover:shadow-lg">
              {/* Viscosity indicator */}
              <div className={`h-2 bg-gradient-to-r ${product.color}`} />

              <div className="p-6">
                {/* Header */}
                <div className="mb-4">
                  <Badge variant="accent">{product.name}</Badge>
                  <div className="mt-3 text-2xl font-bold text-gravix-slate">
                    {product.viscosity}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-gravix-gray-400 mt-1">
                    Viscosity Class
                  </div>
                </div>

                {/* Specs */}
                <div className="space-y-4 border-t border-gravix-gray-200 pt-4">
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gravix-gray-400 mb-1">
                      Applications
                    </h4>
                    <p className="text-sm text-gravix-steel leading-relaxed">
                      {product.applications}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gravix-gray-400 mb-1">
                      Material Fit
                    </h4>
                    <p className="text-sm text-gravix-steel leading-relaxed">
                      {product.materialFit}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gravix-gray-400 mb-1">
                      Job Profile
                    </h4>
                    <p className="text-sm text-gravix-steel leading-relaxed">
                      {product.jobProfile}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
