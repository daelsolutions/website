import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ServicesSection } from '../components/sections/Services';
import { CtaSection } from '../components/sections/CtaSection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionTitle } from '../components/ui/SectionTitle';
import { services } from '../data/siteData';
import { Monitor, Code, Cpu, Building2, CheckCircle } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  monitor: Monitor,
  code: Code,
  cpu: Cpu,
  building: Building2,
};

export const ServicesPage: React.FC = () => {
  useScrollReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Servicios — DAEL Solutions</title>
        <meta name="description" content="Explora nuestras 4 líneas de servicio: Presencia Digital, Desarrollo de Software, Automatización e IA, y Soluciones Empresariales." />
      </Helmet>

      {/* Page hero */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-grid overflow-hidden pt-24 pb-12">
        <div className="orb orb-blue w-80 h-80 top-0 left-0 opacity-15 pointer-events-none" />
        <div className="orb orb-purple w-64 h-64 bottom-0 right-0 opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <SectionTitle
            badge="Lo que hacemos"
            title="Nuestras líneas"
            highlight="de servicio"
            subtitle="Cuatro soluciones para acompañarte en cada etapa de tu evolución digital."
          />
        </div>
      </section>

      {/* Main services */}
      <ServicesSection />

      {/* Detailed breakdown per service */}
      <section className="section-padding bg-dark-secondary">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] ?? Monitor;
            const isEven = idx % 2 === 0;
            return (
              <div
                key={service.id}
                id={service.id}
                className={`reveal flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                {/* Visual */}
                <div className="flex-1 flex justify-center">
                  <div className={`w-64 h-64 rounded-3xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-2xl`}>
                    <Icon className="w-28 h-28 text-white/80" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-5">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary">{service.label}</span>
                    <h3 className="text-3xl font-bold text-white mt-1">{service.title}</h3>
                  </div>
                  <p className="text-white/60 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-white/70">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/593984765688?text=${encodeURIComponent(`Hola, me interesa el servicio de ${service.title} de DAEL Solutions.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-gradient text-white font-semibold text-sm shadow-glow hover:scale-105 transition-all duration-200"
                  >
                    Consultar por {service.label}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaSection />
    </>
  );
};
