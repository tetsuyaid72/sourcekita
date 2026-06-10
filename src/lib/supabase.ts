import { createClient } from '@supabase/supabase-js';

const getViteEnv = (key: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_ANON_KEY') => {
  const value = import.meta.env[key];
  return typeof value === 'string' ? value.trim() : '';
};

const supabaseUrl = getViteEnv('VITE_SUPABASE_URL');
const supabaseAnonKey = getViteEnv('VITE_SUPABASE_ANON_KEY');
const hasSupabaseUrl = supabaseUrl.length > 0;
const hasSupabaseAnonKey = supabaseAnonKey.length > 0;
const isSupabaseUrlValid = supabaseUrl.startsWith('https://') && supabaseUrl.includes('.supabase.co');

const isSupabaseConfigured = hasSupabaseUrl && hasSupabaseAnonKey;

if (!isSupabaseConfigured) {
  console.warn(
    '[SourceKita] Supabase env is missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env, then restart npm run dev.'
  );
} else if (!isSupabaseUrlValid) {
  console.warn(
    '[SourceKita] VITE_SUPABASE_URL is present but does not look like a Supabase project URL.'
  );
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

export { hasSupabaseAnonKey, hasSupabaseUrl, isSupabaseConfigured, isSupabaseUrlValid };
