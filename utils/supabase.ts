import { createClient } from '@supabase/supabase-js';

let client: ReturnType<typeof createClient> | undefined;

// Lazy initialization lets screens display a configuration error instead of
// crashing while this module is imported. Expo requires static env references.
export function getSupabase() {
  if (client) return client;
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim();
  if (!url || !key) {
    throw new Error('Catalogue setup is missing. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY in .env, then restart Expo.');
  }
  if (!/^https:\/\/[^/\s]+\/?$/.test(url)) {
    throw new Error('EXPO_PUBLIC_SUPABASE_URL must be your HTTPS Supabase project URL.');
  }
  if (!key.startsWith('sb_publishable_')) {
    throw new Error('Use the Supabase publishable key (sb_publishable_). Never use a database password, secret key or service-role key.');
  }
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}
