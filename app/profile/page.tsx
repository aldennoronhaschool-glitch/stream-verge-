"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) router.replace('/login');
    });
    return () => unsub();
  }, [router]);

  if (!user) return null;

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-bold">Your Profile</h1>
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-brand-red">
          {user.photoURL ? (
            <Image src={user.photoURL} alt="avatar" fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-xl">
              {user.email?.[0]?.toUpperCase()}
            </div>
          )}
        </div>
        <div>
          <p className="font-semibold">{user.displayName || 'Anonymous'}</p>
          <p className="text-sm text-white/70">{user.email}</p>
        </div>
      </div>
      <button onClick={() => signOut(auth)} className="rounded bg-brand-red px-4 py-2 font-medium">Sign out</button>
    </div>
  );
}

