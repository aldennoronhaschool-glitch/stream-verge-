"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  return (
    <header className="border-b border-white/10 bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="inline-block h-8 w-8 rounded bg-brand-red shadow-glow" />
          <span>Stream-Verge</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/updates">Updates</Link>
          {!user && <Link href="/login">Login</Link>}
          {user && <Link href="/profile">Profile</Link>}
          {user && (
            <button
              onClick={() => signOut(auth)}
              className="rounded bg-brand-red px-3 py-1.5 text-sm font-medium hover:opacity-90"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

