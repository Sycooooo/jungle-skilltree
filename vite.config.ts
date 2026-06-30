import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' → fonctionne aussi bien à la racine (Vercel/Netlify) que sous un
// sous-chemin (GitHub Pages : https://user.github.io/repo/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
