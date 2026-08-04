import path from "path"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "framer-motion": path.resolve(__dirname, "./src/mock-framer-motion.jsx"),
      "motion/react": path.resolve(__dirname, "./src/mock-framer-motion.jsx")
    },
  },
  // Custom domain used (CNAME), so the base path must be root.
  base: '/',
  assetsInclude: ['**/*.docx', '**/*.pdf'],
}))
