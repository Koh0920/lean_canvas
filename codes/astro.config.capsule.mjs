import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';

import tailwind from '@astrojs/tailwind';

// Standalone Node config used by the Ato capsule.
// The default astro.config.mjs targets Vercel serverless and cannot run as a
// standalone server inside Ato's sandbox, so this config swaps in the Node
// standalone adapter while keeping the same integrations.
export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [react(), tailwind({ applyBaseStyles: false })],
});
