import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { heroRoles, company, stats } from '../../data/siteData';
import { Briefcase, Users, Layers, Heart } from 'lucide-react';

const statIcons = { briefcase: Briefcase, users: Users, layers: Layers, heart: Heart };

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  // Typewriter effect
  useEffect(() => {
    const current = heroRoles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 70);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIndex((r) => (r + 1) % heroRoles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center bg-grid overflow-hidden pt-16"
    >
      {/* Floating orbs */}
      <div className="orb orb-blue w-[500px] h-[500px] top-[-100px] left-[-150px] animate-[float1_8s_ease-in-out_infinite]" />
      <div className="orb orb-purple w-[400px] h-[400px] bottom-[-80px] right-[-120px] animate-[float2_10s_ease-in-out_infinite]" />
      <div className="orb orb-cyan w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[float3_12s_ease-in-out_infinite]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest mb-8 animate-[fadeInUp_0.6s_ease_both]">
          <Sparkles className="w-3.5 h-3.5" />
          Bienvenido a DAEL Solutions
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 animate-[fadeInUp_0.6s_0.1s_ease_both]">
          Tecnología que{' '}
          <span className="gradient-text glow-text-blue">crece contigo</span>
        </h1>

        {/* Typewriter */}
        <div className="h-10 mb-6 flex items-center justify-center animate-[fadeInUp_0.6s_0.2s_ease_both]">
          <p className="text-xl md:text-2xl font-semibold text-white/70">
            Especialistas en{' '}
            <span className="text-accent font-bold">{displayed}</span>
            <span className="cursor" />
          </p>
        </div>

        {/* Tagline */}
        <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-[fadeInUp_0.6s_0.3s_ease_both]">
          {company.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16 animate-[fadeInUp_0.6s_0.4s_ease_both]">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full btn-gradient text-white font-semibold text-sm md:text-base shadow-glow hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Ver servicios
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white/80 font-semibold text-sm md:text-base hover:border-primary/50 hover:text-white hover:bg-primary/10 active:scale-95 transition-all duration-200"
          >
            Contactar ahora
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-[fadeInUp_0.6s_0.5s_ease_both]">
          {stats.map((stat) => {
            const Icon = statIcons[stat.icon as keyof typeof statIcons];
            return (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-4 flex flex-col items-center gap-1 hover:border-primary/20 transition-all duration-300"
              >
                <Icon className="w-5 h-5 text-primary mb-1" />
                <span className="text-2xl font-black text-white">{stat.number}</span>
                <span className="text-white/40 text-xs text-center">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce text-white/30">
        <span className="text-xs uppercase tracking-widest">Explorar</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
};
