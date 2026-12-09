// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxt/image', '@nuxt/eslint', '@nuxt/scripts'],
  css: ['./assets/css/main.css', './assets/css/resource_page.css'],
  // The brand palette is light-only. See docs/styling.md.
  ui: {
    colorMode: false,
  },
  // Bundle every icon the app references so they render during SSR instead of
  // popping in after hydration (SSR can't fetch from /api/_nuxt_icon).
  icon: {
    clientBundle: {
      scan: true,
    },
  },
  // Prettier owns formatting; ESLint handles logic only (no stylistic rules).
  eslint: {
    config: {
      stylistic: false,
    },
  },

  routeRules: {
    '/resources': { redirect: '/resource' },
  },

  // Surface TypeScript errors in the terminal during `nuxt dev`. Not during
  // `nuxt build`: the in-build vue-tsc runs in a clean environment where it
  // can't resolve auto-imports/module types and fails the Docker deploy. CI
  // runs `pnpm typecheck` (nuxi typecheck) as the real gate.
  typescript: {
    typeCheck: process.env.NODE_ENV !== 'production',
  },
  vite: {
    optimizeDeps: {
      include: ['better-auth/client/plugins', 'better-auth/vue', 'zod'],
    },
  },
})
