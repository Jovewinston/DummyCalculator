import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 5174,
    allowedHosts: true, // allow Cloudflare tunnel hostname (e.g. p-*.qualty.co)
  },
})
