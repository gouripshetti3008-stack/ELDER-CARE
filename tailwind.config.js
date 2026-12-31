/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './script.js', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0B5ED7',
          bright: '#1363DF',
          navy: '#0F1F3D',
          body: '#4A5568',
          sky: '#E8F1FF',
          tint: '#F5F9FF',
          pill: '#DCEBFF',
          teal: '#00B4D8',
        },
        ec: {
          purple: '#5B34A8',
          'purple-dark': '#432287',
          'purple-deep': '#381B73',
          'purple-light': '#7851C9',
          'purple-soft': '#ECE7FD',
          'purple-bg': '#F7F5FC',
          green: '#22A95B',
          'green-soft': '#E5F8EC',
          orange: '#EB8215',
          'orange-soft': '#FFF1E2',
          pink: '#E63946',
          'pink-soft': '#FFE8EC',
          ink: '#1E2247',
          muted: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 2px 18px rgba(77, 42, 155, 0.06)',
        'card-hover': '0 8px 26px rgba(77, 42, 155, 0.11)',
        sidebar: '4px 0 24px rgba(56, 27, 115, 0.14)',
      },
    },
  },
  plugins: [],
};
