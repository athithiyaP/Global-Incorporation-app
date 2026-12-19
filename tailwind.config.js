// Tokens sampled from the Incorp prototype: navy sidebar/buttons, pale blue-grey canvas, green/red/amber status colours.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#152859', dark: '#0f1d44' },
        ink: '#14214a', paper: '#f3f5f9', line: '#e3e7ef', chip: '#e8ecf6',
        ok: '#0f9d6a', bad: '#dc2626', warn: '#d97706'
      }
    }
  },
  plugins: []
}
