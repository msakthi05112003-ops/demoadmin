module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        surface: '#111827',
        card: '#1C2333',
        accent: '#3B82F6',
        accent2: '#06B6D4',
        text: {
          primary: '#F1F5F9',
          muted: '#64748B',
        },
      },
      boxShadow: {
        glow: '0 0 20px rgba(59, 130, 246, 0.18)',
      },
    },
  },
  plugins: [],
};
