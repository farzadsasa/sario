/**
 * postcss.config.mjs — PostCSS configuration.
 *
 * Uses the official Tailwind CSS v4 PostCSS plugin.
 * No additional plugins are needed for a standard relay/UI setup.
 */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
