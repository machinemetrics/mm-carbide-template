// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    // This plugin is used to print the development and playground URLs to the console
    {
      name: 'custom-server-url',
      configureServer(server) {
        const originalPrintUrls = server.printUrls.bind(server);
        server.printUrls = () => {
          // Call original to show default Local/Network URLs
          originalPrintUrls();
          // Get the actual port (may differ if 3000 was occupied)
          const address = server.httpServer?.address();
          const actualPort =
            address && typeof address === 'object'
              ? address.port
              : server.config.server.port || 3000;
          const devUrl = 'http://development.machinemetrics.com';
          // ANSI escape codes for cyan (same color Vite uses for URLs)
          const cyan = '\x1b[36m';
          const reset = '\x1b[0m';
          // Append custom URL with actual port (colored to match Vite's URL style)
          server.config.logger.info(
            `  ➜  Development:  ${cyan}${devUrl}:${actualPort}/${reset}`,
          );
          const playgroundUrl = `${devUrl}:4000/app?url=${encodeURIComponent(
            `${devUrl}:${actualPort}/`,
          )}`;
          server.config.logger.info(
            `  ➜  Playground (must be running "mmdev playground" on port 4000):\n     ${cyan}${playgroundUrl}${reset}`,
          );
        };
      },
    },
  ],
  server: {
    hmr: {
      timeout: 10000, // 10 seconds
    },
    allowedHosts: true,
    cors: true,
  },
  preview: {
    port: 8080,
  },
});
