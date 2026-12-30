import React, { useState } from 'react';
import { Mail, MessageCircle, Send, MapPin, CheckCircle } from 'lucide-react';
import { company } from '../../data/siteData';
import { SectionTitle } from '../ui/SectionTitle';

// Inline SVG brand icons (Lucide v3 removed them)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const contactCards = [
  {
    icon: Mail,
    label: 'Email',
    value: company.email,
    href: `mailto:${company.email}`,
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+51 999 999 999',
    href: `https://wa.me/593984765688?text=${encodeURIComponent(company.whatsappMessage)}`,
    color: 'text-green-400 bg-green-500/10 border-green-500/20',
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'Lima, Perú — Latinoamérica',
    href: '#',
    color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  },
];

const socialLinks = [
  { Icon: LinkedInIcon, label: 'LinkedIn', href: 'https://linkedin.com/in/daelflores' },
  { Icon: GitHubIcon, label: 'GitHub', href: 'https://github.com/daelflores' },
  { Icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com/daelsolutions' },
];

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contacto DAEL Solutions – ${form.name}`);
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmail: ${form.email}\nEmpresa: ${form.company}\nServicio interesado: ${form.service}\n\nMensaje:\n${form.message}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section-padding bg-dark-secondary relative overflow-hidden">
      <div className="orb orb-blue w-96 h-96 top-0 right-0 opacity-10 pointer-events-none" />
      <div className="orb orb-purple w-64 h-64 bottom-0 left-0 opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="reveal">
          <SectionTitle
            badge="Contacto"
            title="¿Listo para dar el"
            highlight="salto digital?"
            subtitle="Cuéntanos tu idea. Respondemos en menos de 24 horas."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left – contact info */}
          <div className="space-y-6">
            <div className="reveal reveal-delay-1 space-y-4">
              {contactCards.map(({ icon: Icon, label, value, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass-card rounded-2xl p-5 hover:border-white/10 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`flex-shrink-0 w-11 h-11 rounded-xl border flex items-center justify-center ${color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">{label}</p>
                    <p className="text-white font-medium">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Socials */}
            <div className="reveal reveal-delay-2">
              <p className="text-white/40 text-sm font-semibold uppercase tracking-wider mb-3">Síguenos</p>
              <div className="flex gap-3">
                {socialLinks.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl glass-card border border-white/10 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/40 transition-all duration-200"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick WhatsApp CTA */}
            <div className="reveal reveal-delay-3">
              <a
                href={`https://wa.me/593984765688?text=${encodeURIComponent(company.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-2xl bg-green-500/10 border border-green-500/25 text-green-400 font-semibold hover:bg-green-500/20 hover:border-green-500/40 transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                Chatear por WhatsApp ahora
              </a>
            </div>
          </div>

          {/* Right – form */}
          <div className="reveal reveal-delay-2">
            {sent ? (
              <div className="glass-card rounded-2xl p-10 flex flex-col items-center gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-white font-bold text-xl">¡Mensaje enviado!</h3>
                <p className="text-white/55">
                  Tu cliente de correo se ha abierto con el mensaje listo. ¡Te respondemos pronto!
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', service: '', message: '' }); }}
                  className="mt-4 px-6 py-3 rounded-full btn-gradient text-white font-semibold text-sm hover:scale-105 transition-all"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-6 md:p-8 flex flex-col gap-5"
                noValidate
              >
                <h3 className="text-white font-bold text-xl mb-1">Cuéntanos tu proyecto</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-white/50 text-xs font-semibold uppercase tracking-wider">
                      Nombre *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Tu nombre"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-white/50 text-xs font-semibold uppercase tracking-wider">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="tu@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-white/50 text-xs font-semibold uppercase tracking-wider">
                    Empresa / Negocio
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Nombre de tu negocio"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm transition-all"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service" className="text-white/50 text-xs font-semibold uppercase tracking-wider">
                    Servicio de interés
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-dark-secondary border border-white/10 text-white/80 text-sm transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="Presencia Digital (DAEL Web)">Presencia Digital (DAEL Web)</option>
                    <option value="Desarrollo de Software (DAEL Software)">Desarrollo de Software (DAEL Software)</option>
                    <option value="Automatización e IA (DAEL Automation)">Automatización e IA (DAEL Automation)</option>
                    <option value="Soluciones Empresariales (DAEL Enterprise)">Soluciones Empresariales (DAEL Enterprise)</option>
                    <option value="No estoy seguro aún">No estoy seguro aún</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-white/50 text-xs font-semibold uppercase tracking-wider">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Cuéntanos de tu negocio y qué necesitas..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl btn-gradient text-white font-semibold hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-glow"
                >
                  <Send className="w-4 h-4" />
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
