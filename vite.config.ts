import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  base: '/adi-sprachplattform/',
  plugins: [tailwindcss()],

  // Konfiguration für mehrere HTML-Seiten
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        kurs: resolve(__dirname, 'kurs.html'),
        account: resolve(__dirname, 'account.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        buchung: resolve(__dirname, 'buchung.html'),
        impressum: resolve(__dirname, 'impressum.html'),
        datenschutz: resolve(__dirname, 'datenschutz.html'),
        design: resolve(__dirname, 'design.html'),
      },
    },
  },
})
