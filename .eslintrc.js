module.exports = {
  root: true,
  extends: ['next', 'next/core-web-vitals', 'prettier'],
  plugins: ['tailwindcss'],
  parserOptions: {
    tsconfigRootDir: __dirname,
  },
  settings: {
    tailwindcss: {
      callees: ['cn'],
    },
  },
};
