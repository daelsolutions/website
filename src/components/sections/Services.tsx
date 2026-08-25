import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, Code, Cpu, Building2, CheckCircle } from 'lucide-react';
import { services } from '../../data/siteData';
import { SectionTitle } from '../ui/SectionTitle';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  monitor: Monitor,
  code: Code,
  cpu: Cpu,
  building: Building2,
};

const colorMap: Record<string, string> = {
  blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
};

const glowMap: Record<string, string> = {
  blue: 'hover:shadow-[0_0_40px_rgba(37,99,235,0.2)]',
  purple: 'hover:shadow-[0_0_40px_rgba(124,58,237,0.2)]',
  cyan: 'hover:shadow-[0_0_40px_rgba(6,182,212,0.2)]',
  orange: 'hover:shadow-[0_0_40px_rgba(249,115,22,0.2)]',
};

interface ServicesSectionProps {
  preview?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ preview = false }) => {
  const displayedServices = preview ? services.slice(0, 4) : services;

  return (
    <section id="services" className="section-padding bg-dark relative overflow-hidden">
      {/* Subtle background */}
      <div className="orb orb-purple w-96 h-96 top-0 right-0 opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal">
          <SectionTitle
            badge="Nuestros servicios"
            title="Soluciones para cada"
            highlight="etapa de tu negocio"
            subtitle="Desde tu primera página web hasta arquitecturas empresariales. Evolucionamos contigo."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedServices.map((service, idx) => {
            const Icon = iconMap[service.icon] ?? Monitor;
            const colorClass = colorMap[service.color] ?? colorMap.blue;
            const glowClass = glowMap[service.color] ?? glowMap.blue;

            return (
              <div
                key={service.id}
                className={`reveal reveal-delay-${idx + 1} service-card glass-card rounded-2xl p-6 md:p-8 flex flex-col gap-5 transition-all duration-300 ${glowClass}`}
              >
                {/* Header */}
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl border flex items-center justify-center ${colorClass}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-0.5">
                      {service.label}
                    </p>
                    <h3 className="text-white font-bold text-xl">{service.title}</h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/55 text-sm leading-relaxed">{service.description}</p>

                {/* Items */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/60 text-sm">
                      <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  to={`/servicios#${service.id}`}
                  className="mt-auto self-start inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all duration-200"
                >
                  Saber más
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {preview && (
          <div className="reveal text-center mt-10">
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-gradient text-white font-semibold text-sm md:text-base shadow-glow hover:scale-105 transition-all duration-200"
            >
              Ver todos los servicios
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
