import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/sections/Hero';
import { ServicesSection } from '../components/sections/Services';
import { PortfolioSection } from '../components/sections/Portfolio';
import { CtaSection } from '../components/sections/CtaSection';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const Home: React.FC = () => {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>DAEL Solutions — Tecnología que crece contigo</title>
        <meta name="description" content="Ayudamos a negocios a digitalizarse y crecer mediante soluciones tecnológicas personalizadas: presencia digital, software, automatización e IA." />
      </Helmet>
      <Hero />
      <ServicesSection preview />
      <PortfolioSection preview />
      <CtaSection />
    </>
  );
};
