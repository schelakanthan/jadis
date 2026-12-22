import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  // IMPORTANT: Must be literal `process.env.NEXT_PUBLIC_...` access
  // so Next.js statically replaces them at build time.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Missing Supabase environment variables. ' +
        'Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set in Vercel for this environment, then redeploy.'
    );
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}