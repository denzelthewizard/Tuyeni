/** Tuyeni daylight system: white ground, navy ink, the mark's sky and royal blues. Slant angle comes from the stem of the T. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wash: '#EDF3FB',
        line: '#CFDCED',
        navy: '#0A1F4A',
        ink: '#0A1F4A',
        slate: '#465878',
        muted: '#5C6D8B',
        royal: '#1A5FE8',
        deep: '#0F45B8',
        sky: '#3DD4F5',
        ember: '#C93A16',
        ok: '#0B7A53',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
        display: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1320px' },
    },
  },
  plugins: [],
};
