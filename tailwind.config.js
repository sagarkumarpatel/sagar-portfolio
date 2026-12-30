/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',

  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        bg: "var(--bg)",
        tile: "var(--tile)",
        'tile-sunk': "var(--tile-sunk)",
        ink: "var(--ink)",
        'ink-muted': "var(--ink-muted)",
        line: "var(--line)",
        'line-soft': "var(--line-soft)",
        accent: "var(--accent)",
        'on-accent': "var(--on-accent)",
        'inverse-bg': "var(--inverse-bg)",
        'inverse-ink': "var(--inverse-ink)",
        'inverse-muted': "var(--inverse-muted)",
        // Preserved semantic aliases for backward compatibility
        dark: {
          bg: "var(--bg)",
          card: "var(--tile)",
          accent: "var(--accent)",
          accentHover: "var(--accent)",
          textMain: "var(--ink)",
          textMuted: "var(--ink-muted)",
          borderGlow: "var(--line-soft)",
        },
      },
      boxShadow: {
        hard: 'var(--shadow-hard)',
        'hard-sm': '3px 3px 0 0 var(--line)',
      },
      animation: {
        gradient: 'gradient 3s ease infinite',
        float: 'float 6s ease-in-out infinite',
        blob: 'blob 7s infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
