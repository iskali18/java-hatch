/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  theme: {
    extend: {

      /*
       * Font families
       * - display: Instrument Sans (headings — modern with slight editorial character)
       * - sans: Inter (body — clean, highly legible modern sans)
       */
      fontFamily: {
        display: ['var(--font-instrument-sans)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },

      /*
       * FIX: Make Tailwind Typography (.prose)
       * use the same base font size as the rest
       * of the site (16px).
       */
      typography: () => ({
        DEFAULT: {
          css: {
            fontSize: '1rem',   // inherits global base size (16px)
            lineHeight: '1.65',
          },
        },
      }),

      colors: {
        // Coffee-inspired palette (kept, now accent-only on white background)
        espresso: '#4A2E22',
        'roasted-gold': '#C6A46A',
        cream: '#F2E6D8',
        foam: '#FBF7F0',
        chocolate: '#7A4A3A',
        'coffee-bean': '#3D2817',

        // Level colors
        seeker: {
          light: '#D1FAE5',
          DEFAULT: '#10B981',
          dark: '#059669',
        },
        navigator: {
          light: '#FEF3C7',
          DEFAULT: '#F59E0B',
          dark: '#D97706',
        },
        adventurer: {
          light: '#EDE9FE',
          DEFAULT: '#7C3AED',
          dark: '#6D28D9',
        },
      },
    },
  },

  plugins: [require('@tailwindcss/typography')],
}
