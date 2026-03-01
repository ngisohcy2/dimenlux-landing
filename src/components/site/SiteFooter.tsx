import Link from 'next/link';
import React from 'react';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0b0f1a] mt-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="text-base font-bold text-white mb-2">
              Dimenlux <span className="text-[#a9b3d6] font-semibold">& Co</span>
            </p>
            <p className="text-sm text-white/50 leading-relaxed">
              Premium products, curated for you. Secure checkout. Local pickup.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">
              Navigate
            </p>
            <ul className="space-y-2">
              {[
                { href: '/shop', label: 'Shop' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
                { href: '/checkout', label: 'Checkout' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">
              Contact
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:contact@dimenlux.co.uk"
                  className="text-sm text-white/50 hover:text-white transition-colors"
                >
                  contact@dimenlux.co.uk
                </a>
              </li>
              <li className="text-sm text-white/50">dimenlux.co.uk</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {year} Dimenlux & Co. All rights reserved.
          </p>
          <p className="text-xs text-white/20">Secure payments · Local pickup · UK based</p>
        </div>
      </div>
    </footer>
  );
}
