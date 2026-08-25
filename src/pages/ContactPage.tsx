import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Contact } from '../components/sections/Contact';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionTitle } from '../components/ui/SectionTitle';

export const ContactPage: React.FC = () => {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contacto — DAEL Solutions</title>
        <meta name="description" content="Contáctanos para empezar tu proyecto digital. Email: davidflodo@gmail.com. También disponibles por WhatsApp." />
      </Helmet>

      {/* Page hero */}
      <section className="relative min-h-[35vh] flex items-center justify-center bg-grid overflow-hidden pt-24 pb-8">
        <div className="orb orb-blue w-64 h-64 top-0 right-1/4 opacity-15 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <SectionTitle
            badge="Hablemos"
            title="¿Tienes un"
            highlight="proyecto en mente?"
            subtitle="Cuéntanos tu idea y te ayudamos a convertirla en realidad. Sin compromisos."
          />
        </div>
      </section>

      <Contact />
    </>
  );
};
