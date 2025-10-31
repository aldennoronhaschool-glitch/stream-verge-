"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { AppleButton, EmailAuthForm, GoogleButton } from '@/components/AuthButton';

export default function LoginPage() {
  const router = useRouter();
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) router.replace('/');
    });
    return () => unsub();
  }, [router]);

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Login</h1>
        <p className="mt-1 text-white/70">Sign in to access updates and comment.</p>
      </div>

      <div className="space-y-3">
        <GoogleButton />
        <AppleButton />
      </div>

      <div className="relative py-2 text-center text-xs text-white/50">
        <span className="bg-brand-dark px-2">or</span>
        <div className="absolute left-0 right-0 top-1/2 -z-10 h-px -translate-y-1/2 bg-white/10" />
      </div>

      <EmailAuthForm />
    </div>
  );
}

