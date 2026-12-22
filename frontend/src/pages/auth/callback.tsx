'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Loader2 } from 'lucide-react';
import { createClient } from '../../lib/supabase/client';

export default function AuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.getSession();
      if (error) {
        setError(error.message);
        return;
      }
      // Session established — redirect based on type
      const type = router.query.type;
      if (type === 'recovery') {
        router.replace('/update-password');
      } else {
        router.replace('/dashboard');
      }
    };
    if (router.isReady) handleCallback();
  }, [router.isReady, router.query.type, router]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080B14] text-[#F8FAFC]">
        <div className="max-w-md rounded-lg border border-rose-500/30 bg-rose-500/10 p-6 text-center">
          <p className="text-sm text-rose-200">Authentication error: {error}</p>
          <a href="/login" className="mt-4 inline-block text-sm text-[#A78BFA] hover:text-white">
            Back to sign in
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080B14] text-[#F8FAFC]">
      <div className="flex items-center gap-2 text-sm text-[#94A3B8]">
        <Loader2 className="h-4 w-4 animate-spin" />
        Completing sign in…
      </div>
    </div>
  );
}