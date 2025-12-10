import { BRAND, NAV_LINKS } from '../../lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gravix-charcoal text-gravix-gray-400 border-t border-gravix-slate">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="text-2xl font-bold tracking-tight text-gravix-white">
              {BRAND.trademark}
            </span>
            <p className="mt-4 text-sm max-w-md">
              Part of the {BRAND.parent}
            </p>
            <p className="mt-2 text-sm text-gravix-steel">
              {BRAND.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-gravix-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <nav className="flex flex-col space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm hover:text-gravix-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#"
                className="text-sm hover:text-gravix-white transition-colors"
              >
                Distributor Portal
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gravix-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-sm">
              <p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-gravix-white transition-colors"
                >
                  {BRAND.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="hover:text-gravix-white transition-colors"
                >
                  {BRAND.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gravix-slate">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-xs text-gravix-steel">
              <p>{BRAND.trademark} is a trademark of {BRAND.parent}.</p>
              <p className="mt-1">
                &copy; {currentYear} {BRAND.parent}. All rights reserved.
              </p>
            </div>

            {/* Certifications placeholder */}
            <div className="flex items-center space-x-6">
              <span className="text-xs text-gravix-steel uppercase tracking-wider">
                ISO-Aligned Manufacturing
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
