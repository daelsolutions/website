import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { AboutSection } from '../components/sections/About';
import { CtaSection } from '../components/sections/CtaSection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionTitle } from '../components/ui/SectionTitle';

export const AboutPage: React.FC = () => {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Nosotros — DAEL Solutions</title>
        <meta name="description" content="Conoce a DAEL Solutions: nuestra misión, visión, valores y el equipo detrás de la tecnología que crece contigo." />
      </Helmet>

      {/* Page hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-grid overflow-hidden pt-24 pb-12">
        <div className="orb orb-cyan w-80 h-80 top-0 left-1/4 opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <SectionTitle
            badge="Nuestra historia"
            title="Quiénes"
            highlight="somos"
            subtitle="Un equipo apasionado por la tecnología, comprometido con el crecimiento de cada negocio que acompañamos."
          />
        </div>
      </section>

      <AboutSection />
      <CtaSection />
    </>
  );
};
