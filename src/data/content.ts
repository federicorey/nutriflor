/**
 * Copy real del sitio. Editar acá, no en los componentes.
 *
 * Fotos a reemplazar (placeholders actuales):
 * - src/assets/images/florencia-hero.jpeg
 * - src/assets/images/antropometria-1.jpeg
 * - src/assets/images/antropometria-2.jpeg
 *
 * Contacto: reemplazar `whatsapp` (sin + ni espacios) y `email` reales.
 */
export const site = {
  name: "Florencia Petrasso",
  title: "Florencia Petrasso | Nutrición deportiva y composición corporal",
  description:
    "Nutrición deportiva personalizada según tu objetivo, disciplina, entrenamiento y composición corporal. Atención online y presencial.",
  url: "https://nutriflor.com",
  ogImage: "/og.svg",
  license: "Lic. en Nutrición · MN 11990",
  tagline: "Alimentá tu mejor versión",
  year: 2026,
} as const;

export const contact = {
  whatsapp: "5491140824445",
  email: "florpetrasso.nutricion@gmail.com",
  instagramHandle: "florenciapetrasso.nutricion",
  instagramUrl: "https://www.instagram.com/florenciapetrasso.nutricion/",
} as const;

export const nav = {
  logo: "Florencia Petrasso",
  links: [
    { href: "#sobre-mi", label: "Sobre mí" },
    { href: "#servicios", label: "Servicios" },
    { href: "#como-trabajo", label: "Cómo trabajo" },
    { href: "#antropometria", label: "Antropometría" },
    { href: "#agenda", label: "Agenda" },
  ],
  cta: { href: "#agenda", label: "Reservar consulta" },
} as const;

export const hero = {
  tagline: "Lic. en Nutrición · Atención online y presencial",
  h1: "Tu entrenamiento es único. Tu alimentación también debería serlo.",
  subtitle:
    "Nutrición deportiva personalizada según tu objetivo, disciplina, entrenamiento y composición corporal.",
  primaryCta: { href: "#agenda", label: "Reservar consulta" },
  secondaryCta: { href: "#sobre-mi", label: "Conocer más" },
  imageAlt: "Florencia Petrasso, licenciada en nutrición",
} as const;

export const about = {
  id: "sobre-mi",
  eyebrow: "SOBRE MÍ",
  h2: "Te acompaño a lograr cambios reales sin dietas restrictivas.",
  text: "Soy Florencia Petrasso, Licenciada en Nutrición. Trabajo desde una perspectiva clínica y humana, combinando educación alimentaria, evaluación personalizada y herramientas que se adapten a tu vida cotidiana. Mi experiencia en salud, educación nutricional, programas de bienestar y acompañamiento de pacientes me permite diseñar procesos claros, respetuosos y posibles.",
  bullets: [
    "Nutrición clínica y prevención",
    "Educación alimentaria sin rigideces",
    "Hábitos sostenibles y bienestar integral",
  ],
} as const;

export const services = {
  id: "servicios",
  eyebrow: "CONSULTAS Y ACOMPAÑAMIENTO",
  h2: "Herramientas nutricionales para cada momento de tu vida.",
  subtitle:
    "Elegimos juntas el enfoque que mejor acompañe tu objetivo, tu contexto y tu salud.",
  items: [
    {
      title: "Nutrición deportiva",
      description:
        "Alimentación alineada a tu disciplina, cargas y objetivo de rendimiento.",
    },
    {
      title: "Antropometría",
      description:
        "Medición objetiva de composición corporal para decidir con datos, no con suposiciones.",
    },
    {
      title: "Plan personalizado",
      description:
        "Estrategias concretas según tu entrenamiento, horarios y vida cotidiana.",
    },
    {
      title: "Educación alimentaria",
      description:
        "Herramientas para elegir con criterio, sin rigideces ni dietas extremas.",
    },
    {
      title: "Recetarios prácticos",
      description:
        "Ideas simples y ricas para sostener el plan en el día a día.",
    },
    {
      title: "Seguimiento nutricional",
      description:
        "Ajustes periódicos para acompañar avances y mantener el foco.",
    },
  ],
} as const;

export const process = {
  id: "como-trabajo",
  eyebrow: "TU PROCESO",
  h2: "Convertí tu alimentación en parte de tu entrenamiento.",
  steps: [
    {
      number: "01",
      title: "Definimos tu objetivo",
      text: "Hablamos sobre vos, tu entrenamiento, tus hábitos, horarios y el objetivo que querés alcanzar.",
    },
    {
      number: "02",
      title: "Evaluación personalizada",
      text: "Analizamos tu composición corporal, alimentación y rutina para identificar qué necesita mejorar y qué ya estás haciendo bien.",
    },
    {
      number: "03",
      title: "Plan nutricional adaptado",
      text: "Armamos estrategias concretas para que puedas llevarlas a tu vida diaria.",
    },
    {
      number: "04",
      title: "Seguimiento y acompañamiento",
      text: "Ajustamos lo necesario y celebramos avances sin perder el foco en tu bienestar.",
    },
  ],
} as const;

export const anthropometry = {
  id: "antropometria",
  eyebrow: "ANTROPOMETRÍA",
  h2: "Conocé tu composición corporal.",
  text: "La antropometría permite obtener información objetiva sobre tu composición corporal y utilizarla como herramienta para tomar mejores decisiones.",
  cta: { href: "#agenda", label: "Solicitar antropometría" },
  images: [
    {
      src: "antropometria-1",
      alt: "Evaluación antropométrica: medición de composición corporal",
    },
    {
      src: "antropometria-2",
      alt: "Registro de medidas durante una sesión de antropometría",
    },
  ],
} as const;

export const faq = {
  eyebrow: "PREGUNTAS FRECUENTES",
  h2: "Todo lo que necesitás saber antes de tu consulta.",
  items: [
    {
      question: "¿Cuánto dura la consulta?",
      answer:
        "La primera consulta suele durar entre 50 y 60 minutos. Los encuentros de seguimiento son más breves y se adaptan a cada proceso.",
    },
    {
      question: "¿Se puede hacer la consulta online?",
      answer:
        "Sí. La modalidad online permite un acompañamiento completo, práctico y cercano desde cualquier lugar del país.",
    },
    {
      question: "¿Cada cuánto se recomienda el seguimiento?",
      answer:
        "Depende de tu objetivo y situación. En general, se acuerda una frecuencia que permita acompañar avances de manera realista.",
    },
    {
      question: "¿Incluís un plan de comidas personalizado?",
      answer:
        "Cuando es útil para vos, armamos una guía o plan adaptado. Siempre priorizamos que sea flexible, claro y posible de sostener.",
    },
  ],
} as const;

export const b2b = {
  eyebrow: "PARA ESPACIOS DEPORTIVOS",
  h2: "Nutrición para tu espacio deportivo.",
  subtitle:
    "Incorporá nutrición profesional como un nuevo servicio, sin que tengas que sumar estructura.",
  chips: [
    "Gimnasios",
    "Boxes de entrenamiento",
    "Clubes",
    "Centros deportivos",
    "Estudios de entrenamiento",
    "Equipos deportivos",
    "Empresas",
  ],
  proposals: [
    {
      number: "01",
      title: "Consultas para socios",
      text: "Consultas nutricionales y seguimiento de composición corporal, como beneficio para quienes entrenan en tu espacio.",
    },
    {
      number: "02",
      title: "Charla abierta",
      text: "Un encuentro sobre nutrición deportiva aplicada, pensado como evento para tus socios.",
    },
    {
      number: "03",
      title: "Jornada de antropometría",
      text: "Mediciones de composición corporal en el lugar, con fecha coordinada y resultados para cada participante.",
    },
  ],
  cta: { href: "#agenda", label: "Quiero la propuesta" },
  note: "Trabajo con convenios adaptados a cada espacio.",
} as const;

export const agenda = {
  id: "agenda",
  eyebrow: "CONTACTO",
  h2: "¡Empecemos juntos este camino!",
  text: "Escribime y coordinamos el primer encuentro. Contame qué estás buscando y vemos juntos por dónde empezar.",
} as const;

export const consultTypes = [
  "Nutrición deportiva",
  "Antropometría",
  "Plan personalizado",
  "Educación alimentaria",
  "Seguimiento nutricional",
] as const;

export const formCopy = {
  fullName: "Nombre completo",
  email: "Email",
  consultType: "Tipo de consulta",
  consultTypePlaceholder: "Elegí una opción",
  message: "Mensaje (opcional)",
  submit: "Enviar consulta",
  required: "Completá este campo.",
  emailInvalid: "Ingresá un email válido.",
  successTitle: "Te redirigimos a WhatsApp",
  successText:
    "Si no se abrió automáticamente, usá el botón para continuar la conversación.",
  successLink: "Abrir WhatsApp",
} as const;

export const footer = {
  brand: "Florencia Petrasso — Lic. en Nutrición · MN 11990",
  servicesTitle: "Servicios",
  services: ["Consulta nutricional", "Antropometría", "Charlas y talleres"],
  specialtyTitle: "Especialidad",
  specialty: "Nutrición deportiva, composición corporal y hábitos.",
  copyright: "© 2026",
  tagline: "Alimentá tu mejor versión",
} as const;

export type ConsultType = (typeof consultTypes)[number];
