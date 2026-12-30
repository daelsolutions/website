import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, MessageCircle, Heart } from 'lucide-react';

const footerLinks = {
  empresa: [
    { label: 'Inicio', to: '/' },
    { label: 'Nosotros', to: '/nosotros' },
    { label: 'Portafolio', to: '/portafolio' },
    { label: 'Contacto', to: '/contacto' },
  ],
  servicios: [
    { label: 'Presencia Digital', to: '/servicios#web' },
    { label: 'Desarrollo Software', to: '/servicios#software' },
    { label: 'Automatización e IA', to: '/servicios#automation' },
    { label: 'Soluciones Enterprise', to: '/servicios#enterprise' },
  ],
};

// Inline SVG social icons (Lucide v3 removed brand icons)
const SocialIcons = {
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  GitHub: () => (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  ),
  Instagram: () => (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  ),
};

const socialLinks = [
  { Icon: SocialIcons.LinkedIn, label: 'LinkedIn', href: 'https://linkedin.com/in/daelflores' },
  { Icon: SocialIcons.GitHub, label: 'GitHub', href: 'https://github.com/daelflores' },
  { Icon: SocialIcons.Instagram, label: 'Instagram', href: 'https://instagram.com/daelsolutions' },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-secondary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 w-fit group">
              <div className="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl">
                DAEL <span className="gradient-text">Solutions</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Ayudamos a negocios a crecer mediante tecnología, desde la primera presencia digital hasta
              soluciones escalables y automatizadas.
            </p>
            {/* Contact */}
            <div className="flex flex-col gap-2">
              <a
                href="mailto:davidflodo@gmail.com"
                className="flex items-center gap-2 text-white/50 hover:text-primary text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                davidflodo@gmail.com
              </a>
              <a
                href="https://wa.me/593984765688"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/50 hover:text-accent text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp directo
              </a>
            </div>
          </div>

          {/* Links empresa */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links servicios */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Servicios</h3>
            <ul className="space-y-2">
              {footerLinks.servicios.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/50 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm flex items-center gap-1">
            © {year} DAEL Solutions. Hecho con{' '}
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5" />
            por David Elías Flores.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:border-primary/50 hover:text-primary transition-all duration-200"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
