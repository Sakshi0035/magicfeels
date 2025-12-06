import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, (process as any).cwd(), '');

  // Strictly use environment variables. No hardcoded secrets in source code.
  const apiKey = env.API_KEY || env.GEMINI_API_KEY || "";
  const supabaseUrl = env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  return {
    base: '/magicfeels/', // Configure base URL for GitHub Pages repository
    plugins: [react()],
    define: {
      // Expose the API_KEY to the client-side code via process.env.API_KEY
      'process.env.API_KEY': JSON.stringify(apiKey),
      // Expose Supabase keys via process.env, checking both VITE_ and NEXT_PUBLIC_ variations
      'process.env.VITE_SUPABASE_URL': JSON.stringify(supabaseUrl),
      'process.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(supabaseAnonKey),
    },
  }
})