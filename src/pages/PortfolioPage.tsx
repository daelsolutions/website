import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { PortfolioSection } from '../components/sections/Portfolio';
import { CtaSection } from '../components/sections/CtaSection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionTitle } from '../components/ui/SectionTitle';

export const PortfolioPage: React.FC = () => {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Portafolio — DAEL Solutions</title>
        <meta name="description" content="Conoce los proyectos que DAEL Solutions ha desarrollado: cevichería, mueblería y artesanías digitalizadas con tecnología de vanguardia." />
      </Helmet>

      {/* Page hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-grid overflow-hidden pt-24 pb-12">
        <div className="orb orb-purple w-80 h-80 top-0 right-0 opacity-15 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <SectionTitle
            badge="Portafolio"
            title="Negocios que"
            highlight="ya evolucionaron"
            subtitle="Proyectos reales, clientes reales. Estos son los primeros negocios que confiaron en DAEL Solutions."
          />
        </div>
      </section>

      <PortfolioSection />
      <CtaSection />
    </>
  );
};
