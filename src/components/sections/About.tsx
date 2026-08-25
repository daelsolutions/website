import React from 'react';
import { Users, Zap, Award, Eye, TrendingUp, Target, Code2, Globe } from 'lucide-react';
import { brand, values, company, roadmap } from '../../data/siteData';
import { SectionTitle } from '../ui/SectionTitle';

const valueIconMap: Record<string, React.FC<{ className?: string }>> = {
  users: Users,
  zap: Zap,
  award: Award,
  eye: Eye,
  'trending-up': TrendingUp,
};

const roadmapStatusStyle: Record<string, string> = {
  done: 'bg-green-500/10 border-green-500/30 text-green-400',
  current: 'bg-primary/10 border-primary/30 text-primary',
  upcoming: 'bg-white/5 border-white/10 text-white/30',
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="section-padding bg-dark relative overflow-hidden">
      <div className="orb orb-purple w-80 h-80 top-20 right-0 opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-24">

        {/* Mission / Vision */}
        <div>
          <div className="reveal">
            <SectionTitle
              badge="Nosotros"
              title="Construimos tecnología"
              highlight="con propósito"
              subtitle="Somos una empresa joven con visión grande, enfocada en acompañar a los negocios en cada etapa de su evolución digital."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mision */}
            <div className="reveal reveal-delay-1 glass-card rounded-2xl p-8 flex flex-col gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-white font-bold text-xl">Misión</h3>
              </div>
              <p className="text-white/60 leading-relaxed">{brand.mission}</p>
            </div>

            {/* Vision */}
            <div className="reveal reveal-delay-2 glass-card rounded-2xl p-8 flex flex-col gap-4 hover:border-secondary/20 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="text-white font-bold text-xl">Visión</h3>
              </div>
              <p className="text-white/60 leading-relaxed">{brand.vision}</p>
            </div>

            {/* Purpose full width */}
            <div className="reveal reveal-delay-3 glass-card rounded-2xl p-8 flex flex-col gap-4 md:col-span-2 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-white font-bold text-xl">Propósito</h3>
              </div>
              <p className="text-white/60 leading-relaxed text-lg">{brand.purpose}</p>
            </div>
          </div>
        </div>

        {/* Valores */}
        <div>
          <div className="reveal">
            <SectionTitle
              badge="Valores"
              title="Lo que nos"
              highlight="define"
              subtitle="Principios que guían cada proyecto y cada decisión que tomamos."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((value, idx) => {
              const Icon = valueIconMap[value.icon] ?? Zap;
              return (
                <div
                  key={value.title}
                  className={`reveal reveal-delay-${idx + 1} glass-card rounded-2xl p-6 flex gap-4 hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mt-0.5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{value.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Founder */}
        <div className="reveal">
          <div className="glass-card rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-primary/5 via-dark-secondary to-secondary/5">
            {/* Avatar placeholder */}
            <div className="flex-shrink-0 w-32 h-32 rounded-2xl bg-gradient-brand flex items-center justify-center text-5xl shadow-glow">
              <Code2 className="w-14 h-14 text-white" />
            </div>
            <div>
              <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Fundador</p>
              <h3 className="text-white text-2xl font-bold mb-2">{company.founder}</h3>
              <p className="text-white/55 leading-relaxed max-w-2xl">
                Desarrollador backend apasionado por la tecnología y el impacto que puede generar en los negocios.
                Fundé DAEL Solutions con la visión de democratizar el acceso a soluciones tecnológicas de calidad
                para pequeños y medianos negocios en Latinoamérica.
              </p>
            </div>
          </div>
        </div>

        {/* Roadmap */}
        <div>
          <div className="reveal">
            <SectionTitle
              badge="Roadmap"
              title="Nuestro camino"
              highlight="de crecimiento"
              subtitle="Fase a fase, construyendo el futuro de DAEL Solutions."
            />
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-secondary/30 to-transparent" />

            <div className="space-y-6">
              {roadmap.map((item, idx) => (
                <div
                  key={item.phase}
                  className={`reveal reveal-delay-${(idx % 3) + 1} flex flex-col md:flex-row items-start md:items-center gap-4 ${
                    idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div
                      className={`inline-flex flex-col gap-1 glass-card rounded-xl px-6 py-4 ${
                        item.status === 'current' ? 'border-primary/30 bg-primary/5' : ''
                      }`}
                    >
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full self-start ${roadmapStatusStyle[item.status]}`}>
                        {item.status === 'done' ? '✓ Completado' : item.status === 'current' ? '● En curso' : '○ Próximo'}
                      </span>
                      <h4 className="text-white font-semibold">{item.title}</h4>
                      <p className="text-white/50 text-sm">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex flex-shrink-0 w-10 h-10 rounded-full border-2 items-center justify-center z-10 bg-dark"
                    style={{ borderColor: item.status === 'done' ? '#22c55e' : item.status === 'current' ? '#2563EB' : 'rgba(255,255,255,0.1)' }}>
                    <span className="text-xs font-bold text-white/60">{item.phase}</span>
                  </div>

                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
