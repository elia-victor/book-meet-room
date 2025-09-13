import type { Config } from 'tailwindcss'

export default <Config>{
  darkMode: 'media',
  content: [
    "./app/components/*.{vue,js,ts}",
    "./app/pages/*.vue",
    "./app/*.vue",
    "./app/app.vue",
    "./nuxt.config.{js,ts}"
  ],
  theme: {
    extend: {},
  },
  plugins: [require('@tailwindcss/forms')],
}
