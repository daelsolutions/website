import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { company } from '../../data/siteData';

export const CtaSection: React.FC = () => {
  return (
    <section className="section-padding bg-dark relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="orb orb-blue w-96 h-96 -top-20 -left-20 opacity-20 pointer-events-none" />
      <div className="orb orb-purple w-96 h-96 -bottom-20 -right-20 opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="reveal glass-card rounded-3xl p-10 md:p-16 bg-gradient-to-br from-primary/10 via-dark-secondary to-secondary/10 border-primary/15">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            ¿Hablamos?
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Tu negocio merece{' '}
            <span className="gradient-text">tecnología real</span>
          </h2>
          <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto">
            No necesitas ser una gran empresa para tener soluciones tecnológicas de calidad. Empieza hoy.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/593984765688?text=${encodeURIComponent(company.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-green-500 text-white font-semibold text-sm md:text-base shadow-lg hover:bg-green-600 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              Escribir por WhatsApp
            </a>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white/80 font-semibold text-sm md:text-base hover:border-primary/50 hover:text-white hover:bg-primary/10 active:scale-95 transition-all duration-200"
            >
              Ver servicios
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
