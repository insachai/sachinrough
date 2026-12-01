import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        services: 'services.html',
        results: 'results.html',
        pricing: 'pricing.html',
        contact: 'contact.html',
      },
    },
  },
})
