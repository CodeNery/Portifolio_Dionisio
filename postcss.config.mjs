/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {}, // <-- O segredo para a v4 está aqui
    autoprefixer: {},
  },
};

export default config;