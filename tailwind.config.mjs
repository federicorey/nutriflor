/** @type {import('tailwindcss').Config} */

// Valores extraídos del sitio en vivo (https://nutriflor.framer.website/).
// El sitio real es verde + crema, con terracota/durazno como acento.
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Verdes reales del sitio
        forest: {
          950: "#254A3A", // H1/H2, secciones oscuras, botón primario
          900: "#2C4A38", // texto de cuerpo, alterna en secciones oscuras
          800: "#315B48", // tarjetas verdes / hover del botón primario
          700: "#3D6B53", // eyebrow, texto secundario
          600: "#567264", // texto atenuado, focus ring
        },
        // Cremas y verdes claros reales
        sand: {
          50: "#F7F5EF", // fondo de página
          100: "#F5F1E8", // fondo de sección alterna
          200: "#E2E9E0", // bordes de tarjeta
          300: "#C5D9C5", // texto claro sobre fondo oscuro
        },
        // Acento real: durazno (badges/bordes) y terracota (eyebrow "CONTACTO")
        accent: {
          300: "#F2B89B", // extraído del sitio
          400: "#DE8F6B", // interpolado: durazno legible sobre blanco
          500: "#A95739", // extraído del sitio
          600: "#8E4830", // interpolado: hover del terracota
        },
      },
      fontFamily: {
        // Erode (Fontshare) para títulos, Inter para cuerpo — tal cual el sitio
        serif: ["Erode", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "20px", // tarjetas del sitio real (16–20px)
        panel: "32px", // imágenes / paneles grandes
      },
      boxShadow: {
        // Sombra en capas tomada del sitio real
        soft: "0px 0.6px 1.57px -1.5px rgba(0,0,0,0.17), 0px 2.29px 5.95px -3px rgba(0,0,0,0.14), 0px 10px 26px -4.5px rgba(0,0,0,0.02)",
      },
    },
  },
  plugins: [],
};
