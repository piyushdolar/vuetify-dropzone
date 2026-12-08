import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import App from './App.vue'

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'dropzoneDark',
    themes: {
      dropzoneDark: {
        dark: true,
        colors: {
          primary: '#1976D2',
          secondary: '#FFB300',
          accent: '#424242',
          info: '#26A69A',
          warning: '#FFB300',
          error: '#FF3D00',
          success: '#00C853',
        },
      },
    },
  },
})

createApp(App).use(vuetify).mount('#app')
