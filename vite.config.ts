import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv } from "vite";

const URL_API_HOSPEDADA = "https://conectaifpi-backend.onrender.com";

export default defineConfig(({ mode }) => {
  // Carrega .env, .env.local, .env.[modo] etc. (sem filtrar pelo prefixo VITE_)
  const variaveis = loadEnv(mode, process.cwd(), "");

  // Destino do proxy de desenvolvimento. Por padrão usa a API hospedada;
  // para usar um backend local, defina API_PROXY_TARGET=http://localhost:3000.
  const destinoProxyApi = variaveis.API_PROXY_TARGET || URL_API_HOSPEDADA;

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "."),
      },
    },
    server: {
      proxy: {
        "/api": {
          target: destinoProxyApi,
          changeOrigin: true,
          secure: true,
        },
      },

      hmr: variaveis.DISABLE_HMR !== "true",
      watch: variaveis.DISABLE_HMR === "true" ? null : {},
    },
  };
});
