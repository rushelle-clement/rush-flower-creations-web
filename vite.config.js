import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Link previews need the full web address of the share image.
// On Netlify, `URL` is set automatically to the site's main address (your custom domain once added).
// Elsewhere, set SITE_URL yourself, e.g.  SITE_URL=https://rushflowercreations.lk npm run build
const siteUrl = (process.env.SITE_URL || process.env.URL || 'https://rushflowercreations.netlify.app').replace(/\/$/, '')

const siteUrlPlugin = () => ({
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
})

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
})
