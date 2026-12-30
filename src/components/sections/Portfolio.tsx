import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Clock } from 'lucide-react';
import { portfolio } from '../../data/siteData';
import { SectionTitle } from '../ui/SectionTitle';

interface PortfolioSectionProps {
  preview?: boolean;
}

// SVG illustrations for each project (emoji-based placeholder art)
const ProjectIllustration: React.FC<{ emoji: string; gradient: string }> = ({ emoji, gradient }) => (
  <div className={`relative h-48 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
    {/* Background pattern */}
    <div className="absolute inset-0 bg-grid opacity-30" />
    {/* Glow center */}
    <div className="absolute inset-0 bg-black/20" />
    {/* Emoji + mock UI */}
    <div className="relative z-10 text-center">
      <div className="text-6xl mb-2 drop-shadow-2xl">{emoji}</div>
      {/* Mock browser chrome */}
      <div className="mx-auto w-32 h-14 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 flex flex-col gap-1 p-2">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400/60" />
          <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
          <div className="w-2 h-2 rounded-full bg-green-400/60" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="h-1 rounded bg-white/30 w-full" />
          <div className="h-1 rounded bg-white/20 w-3/4" />
          <div className="h-1 rounded bg-white/20 w-1/2" />
        </div>
      </div>
    </div>
  </div>
);

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ preview = false }) => {
  const displayed = preview ? portfolio : portfolio;

  return (
    <section id="portfolio" className="section-padding bg-dark-secondary relative overflow-hidden">
      <div className="orb orb-blue w-96 h-96 bottom-0 left-0 opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal">
          <SectionTitle
            badge="Portafolio"
            title="Proyectos que"
            highlight="generan resultados"
            subtitle="Estos son los primeros negocios que confiaron en DAEL Solutions para dar el salto digital."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayed.map((project, idx) => (
            <article
              key={project.id}
              className={`reveal reveal-delay-${idx + 1} portfolio-card glass-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]`}
            >
              {/* Project visual */}
              <ProjectIllustration emoji={project.emoji} gradient={project.color} />

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 gap-3">
                {/* Category + status */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{ background: project.bgColor, border: `1px solid ${project.borderColor}`, color: '#fff' }}
                  >
                    {project.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-amber-400">
                    <Clock className="w-3 h-3" />
                    {project.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-white font-bold text-lg">{project.title}</h3>
                <p className="text-white/40 text-xs font-medium">{project.subtitle}</p>

                {/* Description */}
                <p className="text-white/55 text-sm leading-relaxed flex-1">{project.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          {preview ? (
            <Link
              to="/portafolio"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-gradient text-white font-semibold text-sm md:text-base shadow-glow hover:scale-105 transition-all duration-200"
            >
              Ver portafolio completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <a
              href="https://wa.me/593984765688?text=Hola%2C%20quiero%20empezar%20mi%20proyecto%20con%20DAEL%20Solutions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-gradient text-white font-semibold text-sm md:text-base shadow-glow hover:scale-105 transition-all duration-200"
            >
              ¿Quieres un proyecto similar?
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
