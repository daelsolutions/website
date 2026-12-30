import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';
import logo from '../../assets/logo.jpg';

const navLinks = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Portafolio', to: '/portafolio' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-dark/80 backdrop-blur-xl border-b border-white/5 shadow-lg'
        : 'bg-transparent'
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          aria-label="DAEL Solutions – Inicio"
        >
          <div className="w-8 h-8 rounded-lg btn-gradient flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
            <img src={logo} alt="DAEL Solutions" className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg">
            DAEL <span className="gradient-text">Solutions</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive
                    ? 'text-white bg-primary/20 border border-primary/30'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA Desktop */}
        <a
          href="https://wa.me/593984765688?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20DAEL%20Solutions"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-gradient text-white text-sm font-semibold shadow-glow hover:scale-105 transition-all duration-200"
        >
          <Zap className="w-4 h-4" />
          Empezar proyecto
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/70 hover:text-white p-1 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="bg-dark/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                  ? 'text-white bg-primary/20 border border-primary/20'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="https://wa.me/593984765688?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20DAEL%20Solutions"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl btn-gradient text-white text-sm font-semibold"
          >
            <Zap className="w-4 h-4" />
            Empezar proyecto
          </a>
        </div>
      </div>
    </header>
  );
};
