/** Tuyeni studio system: ink canvas, Inter Tight display, the cyan→royal T as the only colour. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0E16',
        ink: '#0E1420',
        panel: '#121A28',
        line: 'rgba(231, 237, 244, 0.09)',
        'line-strong': 'rgba(231, 237, 244, 0.18)',
        paper: '#F4F7FB',
        mist: '#A3ABB8',
        muted: '#6B7380',
        cyan: '#3DD4F5',
        royal: '#1A5FE8',
        // Ride-site palette (ported from the Grok-built e-hailing site), used only inside .ride-skin
        ride: {
          bg: '#05070a',
          surface: '#0c1118',
          elevated: '#141b24',
          fg: '#f4f7fb',
          muted: '#8b97a8',
          faint: '#5e6b7c',
          accent: '#00b4db',
          deep: '#0083b0',
          ok: '#3dd6a3',
          line: 'rgba(244, 247, 251, 0.12)',
          'line-strong': 'rgba(244, 247, 251, 0.24)',
        },
      },
      fontFamily: {
        display: ['"Inter Tight Variable"', '"Inter Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        rdisplay: ['"Sora Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        rsans: ['"Figtree Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: { mark: '0.22em', label: '0.18em', display: '-0.035em' },
      maxWidth: { site: '1360px' },
    },
  },
  plugins: [],
};
