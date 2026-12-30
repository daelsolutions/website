// ─── Información de la empresa ──────────────────────────────────────────────

export const company = {
  name: 'DAEL Solutions',
  slogan: 'Tecnología que crece contigo.',
  tagline: 'Ayudamos a negocios a digitalizarse y crecer mediante soluciones tecnológicas personalizadas.',
  email: 'davidflodo@gmail.com',
  whatsapp: '+593984765688',
  whatsappMessage: 'Hola, me interesa conocer más sobre los servicios de DAEL Solutions.',
  website: 'https://daelsolutions.com',
  founder: 'David Elías Flores',
};

// ─── Misión / Visión / Propósito ─────────────────────────────────────────────

export const brand = {
  mission:
    'Ayudamos a negocios a crecer mediante tecnología, desde su primera presencia digital hasta soluciones que optimizan y automatizan sus operaciones.',
  vision:
    'Convertirnos en una empresa tecnológica referente en Latinoamérica, acompañando a los negocios en su evolución digital mediante soluciones innovadoras, escalables y orientadas a generar resultados.',
  purpose:
    'Democratizar el acceso a la tecnología para que los negocios puedan crecer, optimizar sus operaciones y competir en un mundo cada vez más digital.',
  valueProposition:
    'Desarrollamos soluciones digitales adaptadas a cada etapa de tu negocio, desde una presencia web profesional hasta sistemas, automatizaciones y productos tecnológicos escalables.',
  promise:
    'Construimos soluciones preparadas para crecer contigo, permitiéndote gestionar tu negocio de forma más rápida, organizada y eficiente.',
};

// ─── Valores ─────────────────────────────────────────────────────────────────

export const values = [
  {
    icon: 'users',
    title: 'Orientación al cliente',
    description: 'Entendemos primero el negocio y luego construimos la solución. Tu éxito es nuestro objetivo.',
  },
  {
    icon: 'zap',
    title: 'Innovación',
    description: 'Buscamos nuevas tecnologías y formas de hacer las cosas mejor, siempre a la vanguardia.',
  },
  {
    icon: 'award',
    title: 'Calidad',
    description: 'Desarrollamos soluciones funcionales, mantenibles y preparadas para crecer a largo plazo.',
  },
  {
    icon: 'eye',
    title: 'Transparencia',
    description: 'Comunicamos de forma clara los procesos, costos, alcances y resultados en cada etapa.',
  },
  {
    icon: 'trending-up',
    title: 'Evolución continua',
    description: 'Aprendemos constantemente y mejoramos nuestras soluciones junto con nuestros clientes.',
  },
];

// ─── Servicios ────────────────────────────────────────────────────────────────

export const services = [
  {
    id: 'web',
    label: 'DAEL Web',
    title: 'Presencia Digital',
    icon: 'monitor',
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-400',
    glowClass: 'glow-blue',
    description:
      'Llevamos tu negocio al mundo digital con presencia web profesional, optimizada y lista para convertir visitantes en clientes.',
    items: [
      'Landing pages de alta conversión',
      'Sitios web corporativos',
      'Catálogos digitales',
      'Tiendas online (e-commerce)',
      'Integración con WhatsApp',
      'SEO básico optimizado',
    ],
  },
  {
    id: 'software',
    label: 'DAEL Software',
    title: 'Desarrollo de Software',
    icon: 'code',
    color: 'purple',
    gradient: 'from-purple-500 to-primary',
    glowClass: 'glow-purple',
    description:
      'Construimos sistemas web a medida que automatizan procesos, centralizan información y potencian la operación de tu negocio.',
    items: [
      'Sistemas web personalizados',
      'APIs y microservicios',
      'Sistemas administrativos',
      'Gestión de inventarios',
      'Sistemas de ventas',
      'Dashboards y reportes',
    ],
  },
  {
    id: 'automation',
    label: 'DAEL Automation',
    title: 'Automatización e IA',
    icon: 'cpu',
    color: 'cyan',
    gradient: 'from-cyan-500 to-teal-400',
    glowClass: 'glow-cyan',
    description:
      'Integramos inteligencia artificial y automatización para que tu negocio opere más rápido, con menos esfuerzo y más precisión.',
    items: [
      'Automatización de procesos',
      'Chatbots inteligentes',
      'Asistentes con IA',
      'Automatización de atención al cliente',
      'Integración de IA en procesos',
      'Automatización de tareas repetitivas',
    ],
  },
  {
    id: 'enterprise',
    label: 'DAEL Enterprise',
    title: 'Soluciones Empresariales',
    icon: 'building',
    color: 'orange',
    gradient: 'from-orange-500 to-rose-500',
    glowClass: 'glow-blue',
    description:
      'Para negocios que necesitan escalar, integramos arquitecturas robustas, cloud y soluciones tecnológicas de nivel empresarial.',
    items: [
      'Arquitecturas escalables',
      'Microservicios y APIs',
      'Integración entre sistemas',
      'Migraciones de plataforma',
      'Infraestructura cloud',
      'Mantenimiento y evolución de apps',
    ],
  },
];

// ─── Portafolio ───────────────────────────────────────────────────────────────

export const portfolio = [
  {
    id: 'cevicheria',
    emoji: '🦐',
    title: 'La Cevichería',
    category: 'Presencia Digital',
    subtitle: 'Web profesional y menú digital',
    description:
      'Landing page moderna con menú digital interactivo para una cevichería local. Integración con WhatsApp para reservas y pedidos, galería de platos y sección de promociones.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    service: 'DAEL Web',
    color: 'from-orange-500 to-amber-400',
    bgColor: 'rgba(251,146,60,0.08)',
    borderColor: 'rgba(251,146,60,0.2)',
    features: ['Landing page', 'Menú digital', 'Integración WhatsApp', 'Galería de platos'],
    status: 'En desarrollo',
  },
  {
    id: 'muebles',
    emoji: '🪑',
    title: 'Muebles Melamina',
    category: 'Presencia Digital',
    subtitle: 'Landing page y catálogo digital',
    description:
      'Sitio web con catálogo digital completo para una mueblería especializada en melamina. Incluye galería de productos, cotizador online y contacto directo con el fabricante.',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    service: 'DAEL Web',
    color: 'from-amber-600 to-yellow-500',
    bgColor: 'rgba(180,83,9,0.08)',
    borderColor: 'rgba(180,83,9,0.2)',
    features: ['Catálogo digital', 'Cotizador online', 'Galería de productos', 'Contacto WhatsApp'],
    status: 'En desarrollo',
  },
  {
    id: 'artesanias',
    emoji: '🎨',
    title: 'Artesanías & Arte',
    category: 'Presencia Digital',
    subtitle: 'Galería y catálogo de productos',
    description:
      'Tienda virtual con galería de productos artesanales elaborados con pintura y MDF. Catálogo filtrable, sistema de pedidos por WhatsApp y showcasing fotográfico del proceso creativo.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    service: 'DAEL Web',
    color: 'from-pink-500 to-rose-400',
    bgColor: 'rgba(236,72,153,0.08)',
    borderColor: 'rgba(236,72,153,0.2)',
    features: ['Galería interactiva', 'Catálogo filtrable', 'Pedidos WhatsApp', 'Showcase creativo'],
    status: 'En desarrollo',
  },
];

// ─── Stats ─────────────────────────────────────────────────────────────────────

export const stats = [
  { number: '3+', label: 'Proyectos activos', icon: 'briefcase' },
  { number: '3', label: 'Clientes satisfechos', icon: 'users' },
  { number: '4', label: 'Líneas de servicio', icon: 'layers' },
  { number: '100%', label: 'Compromiso', icon: 'heart' },
];

// ─── Redes sociales ───────────────────────────────────────────────────────────

export const socialLinks = [
  { name: 'LinkedIn', url: 'https://linkedin.com/in/daelflores', icon: 'linkedin' },
  { name: 'GitHub', url: 'https://github.com/daelflores', icon: 'github' },
  { name: 'Instagram', url: 'https://instagram.com/daelsolutions', icon: 'instagram' },
];

// ─── Typewriter roles ─────────────────────────────────────────────────────────

export const heroRoles = [
  'Presencia Digital',
  'Desarrollo de Software',
  'Automatización con IA',
  'Soluciones Empresariales',
  'Tecnología a tu medida',
];

// ─── Roadmap ──────────────────────────────────────────────────────────────────

export const roadmap = [
  { phase: '01', title: 'Fundación', desc: 'Constitución de DAEL Solutions y definición de servicios', status: 'done' },
  { phase: '02', title: 'Primeros clientes', desc: '3 proyectos reales: cevichería, mueblería y artesanías', status: 'done' },
  { phase: '03', title: 'Sitio web oficial', desc: 'Presencia digital de DAEL como empresa', status: 'current' },
  { phase: '04', title: 'Portafolio real', desc: 'Entrega de los 3 proyectos y casos de estudio', status: 'upcoming' },
  { phase: '05', title: 'Redes sociales', desc: 'LinkedIn, Instagram, Facebook y TikTok activos', status: 'upcoming' },
  { phase: '06', title: 'Marketing', desc: 'Contenido, casos de éxito y posicionamiento', status: 'upcoming' },
];
