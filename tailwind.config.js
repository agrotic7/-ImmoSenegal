export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1', // indigo-like
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        // Couleurs inspirées du Sénégal
        senegal: {
          green: '#00853f', // Vert du drapeau
          yellow: '#fcd116', // Jaune du drapeau
          red: '#ce1126', // Rouge du drapeau
          baobab: '#8b4513', // Brun baobab
          sahel: '#daa520', // Or du Sahel
        },
        night: '#0f172a',
        sand: '#f8f6f3',
        stone: '#e7e5e4',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "2.5rem",
        },
      },
    },
  },
  plugins: [],
};


