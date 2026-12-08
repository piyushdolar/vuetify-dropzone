import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

export default defineConfig({
  publicDir: 'static',
  plugins: [vue(), vuetify()],
})
