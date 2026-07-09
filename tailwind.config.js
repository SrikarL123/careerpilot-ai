export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: { 950:'#030712',900:'#0a0f1e',800:'#0f1629',700:'#151f38',600:'#1e2d4d',500:'#243558' },
        brand: { 400:'#818cf8',500:'#6366f1',600:'#4f46e5',700:'#4338ca' },
        accent: { 400:'#a78bfa',500:'#8b5cf6',600:'#7c3aed' }
      },
      fontFamily: { sans: ['Inter','system-ui','sans-serif'] },
      backdropBlur: { xs: '2px' },
      animation: {
        'gradient-x': 'gradient-x 4s ease infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    }
  },
  plugins: []
}
