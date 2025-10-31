"use client";

import { GoogleAuthProvider, OAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

async function saveUser(user: any, providerId: string) {
  if (!user) return;
  const ref = doc(db, 'users', user.uid);
  await setDoc(ref, {
    uid: user.uid,
    name: user.displayName || null,
    email: user.email || null,
    photoURL: user.photoURL || null,
    provider: providerId,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export function GoogleButton() {
  return (
    <button
      onClick={async () => {
        const provider = new GoogleAuthProvider();
        const res = await signInWithPopup(auth, provider);
        await saveUser(res.user, 'google');
      }}
      className="w-full rounded bg-white px-4 py-2 font-medium text-black hover:opacity-90"
    >
      Continue with Google
    </button>
  );
}

export function AppleButton() {
  return (
    <button
      onClick={async () => {
        const provider = new OAuthProvider('apple.com');
        const res = await signInWithPopup(auth, provider);
        await saveUser(res.user, 'apple');
      }}
      className="w-full rounded bg-black px-4 py-2 font-medium text-white ring-1 ring-white/20 hover:bg-zinc-900"
    >
      Continue with Apple
    </button>
  );
}

export function EmailAuthForm() {
  async function onSubmit(formData: FormData) {
    const email = String(formData.get('email') || '');
    const password = String(formData.get('password') || '');
    const mode = String(formData.get('mode') || 'login');
    if (!email || !password) return;
    if (mode === 'signup') {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      await saveUser(res.user, 'password');
    } else {
      const res = await signInWithEmailAndPassword(auth, email, password);
      await saveUser(res.user, 'password');
    }
  }

  return (
    <form action={onSubmit} className="space-y-3">
      <input name="email" type="email" placeholder="Email" className="w-full rounded bg-zinc-900 px-3 py-2 outline-none ring-1 ring-white/10" />
      <input name="password" type="password" placeholder="Password" className="w-full rounded bg-zinc-900 px-3 py-2 outline-none ring-1 ring-white/10" />
      <div className="flex items-center gap-3">
        <button name="mode" value="login" className="rounded bg-brand-red px-4 py-2 font-medium">Login</button>
        <button name="mode" value="signup" className="rounded bg-white/10 px-4 py-2 font-medium">Sign up</button>
      </div>
    </form>
  );
}

