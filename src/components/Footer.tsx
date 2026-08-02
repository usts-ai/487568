import React from 'react';
import { motion } from 'framer-motion';

const socialLinks = [
  { name: 'LinkedIn', href: '#', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 110 4 2 2 0 010-4z' },
  { name: 'Twitter', href: '#', path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
  { name: 'GitHub', href: '#', path: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22' },
];

const footerLinks = [
  {
    title: 'Produit',
    links: ['Matching IA', 'Gestion des offres', 'Analytics RH', 'Intégrations'],
  },
  {
    title: 'Entreprise',
    links: ['À propos', 'Carrières', 'Blog', 'Contact'],
  },
  {
    title: 'Légal',
    links: ['Mentions légales', 'Confidentialité', 'CGU', 'Cookies'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16 md:mt-24 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#007BFF]/5 to-[#7B1FA2]/10 pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-64 h-64 bg-[#40E0D0]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 right-1/4 w-72 h-72 bg-[#7B1FA2]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#007BFF] via-[#40E0D0] to-[#7B1FA2] flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>
                  T
                </span>
              </div>
              <span
                className="text-white font-bold text-xl"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                TalentIA
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              La plateforme SaaS de recrutement augmentée par l&apos;intelligence artificielle.
              Matching précis, analytics temps réel, expérience fluide.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#40E0D0] hover:border-[#40E0D0]/40 hover:bg-[#40E0D0]/10 transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={social.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4
                className="text-white font-semibold text-sm mb-4 tracking-wide"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="# "
                      whileHover={{ x: 4 }}
                      className="inline-block text-sm text-white/45 hover:text-[#40E0D0] transition-colors duration-300"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 origin-left"
        >
          <p className="text-white/35 text-xs text-center sm:text-left">
            © 2026 TalentIA — Tous droits réservés. Démo visuelle SaaS RH & IA.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
            <span className="text-xs text-white/40">Systèmes opérationnels</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
