import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig(({ command, mode }) => {
  if (command === 'serve' && process.env.NODE_ENV === 'development') {
    // Development configuration
    return {
      root: 'dev',
      plugins: [vue()],
      resolve: {
        alias: {
          '@': '/src'
        }
      }
    }
  }
  
  // Build configuration for library
  return {
    build: {
      lib: {
        entry: "src/index.ts",
        name: "Soundiocan",
        fileName: (format) => `soundiocan.${format}.js`,
      },
      rollupOptions: {
        external: ["vue", "vuetify"],
        output: {
          globals: {
            vue: "Vue",
            vuetify: "Vuetify",
          },
        },
      },
    },
    plugins: [vue()],
  }
});