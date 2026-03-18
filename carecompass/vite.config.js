import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],

    server: {
      port: 3000,
      open: true,

      // Proxy /api/anthropic → Anthropic API so the key never ships to the browser.
      // The browser calls /api/anthropic/v1/messages; Vite rewrites it to
      // https://api.anthropic.com/v1/messages and injects the key server-side.
      proxy: {
        "/api/anthropic": {
          target:      "https://api.anthropic.com",
          changeOrigin: true,
          rewrite:     (path) => path.replace(/^\/api\/anthropic/, ""),
          configure:   (proxy) => {
            proxy.on("proxyReq", (proxyReq) => {
              proxyReq.setHeader("x-api-key",         env.ANTHROPIC_API_KEY || "");
              proxyReq.setHeader("anthropic-version", "2023-06-01");
              proxyReq.setHeader("anthropic-dangerous-direct-browser-access", "true");
            });
          },
        },
      },
    },

    build: {
      outDir:     "dist",
      sourcemap:  true,
    },
  };
});
