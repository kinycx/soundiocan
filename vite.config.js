import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.js", // Use the index.js file as the entry point
      name: "Soundiocan",
      fileName: (format) => `soundiocan.${format}.js`,
    },
    rollupOptions: {
      external: ["vue", "vuetify"], // Mark Vue and Vuetify as external
      output: {
        globals: {
          vue: "Vue",
          vuetify: "Vuetify",
        },
      },
    },
  },
  plugins: [vue()],
});