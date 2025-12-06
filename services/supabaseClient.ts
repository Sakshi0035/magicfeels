import { createClient } from '@supabase/supabase-js';

// Use process.env which is polyfilled by Vite's define config
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL and Anon Key are missing. Check your .env file. Using placeholder values to prevent crash.');
}

// Fallback to placeholders to prevent application crash during module load.
// The UI will handle connection errors gracefully.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);