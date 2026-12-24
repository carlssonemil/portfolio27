import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://emilcarlsson.se',
  // One small page: inlining the CSS saves a render-blocking request
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
})
