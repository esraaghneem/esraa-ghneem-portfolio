import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// base "./" makes the build work on GitHub Pages, Netlify, Vercel or any static host.
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
