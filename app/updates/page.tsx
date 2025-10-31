"use client";

import { useEffect, useMemo, useState } from 'react';
import { addDoc, collection, doc, onSnapshot, orderBy, query, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import PostCard, { Post } from '@/components/PostCard';
import { onAuthStateChanged } from 'firebase/auth';

export default function UpdatesPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      const list: Post[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      setPosts(list);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  async function submitComment(postId: string, formData: FormData) {
    const text = String(formData.get('text') || '').trim();
    if (!user || !text) return;
    const ref = collection(db, 'posts', postId, 'comments');
    await addDoc(ref, {
      text,
      uid: user.uid,
      name: user.displayName || user.email || 'User',
      createdAt: serverTimestamp(),
    });
  }

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold">Updates</h1>
          <p className="text-white/70">Latest posts from Stream-Verge</p>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            footer={
              <div className="space-y-3">
                <Comments postId={post.id} />
                {user ? (
                  <form action={(fd) => submitComment(post.id, fd)} className="flex items-center gap-2">
                    <input name="text" placeholder="Add a comment" className="flex-1 rounded bg-zinc-900 px-3 py-2 text-sm outline-none ring-1 ring-white/10" />
                    <button className="rounded bg-brand-red px-3 py-2 text-sm font-medium">Send</button>
                  </form>
                ) : (
                  <p className="text-xs text-white/60">Sign in to comment.</p>
                )}
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}

function Comments({ postId }: { postId: string }) {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    const q = query(collection(db, 'posts', postId, 'comments'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
    });
    return () => unsub();
  }, [postId]);
  return (
    <div className="space-y-2">
      {items.map((c) => (
        <div key={c.id} className="text-sm text-white/80">
          <span className="font-medium text-white">{c.name}:</span> {c.text}
        </div>
      ))}
      {items.length === 0 && <p className="text-xs text-white/60">No comments yet</p>}
    </div>
  );
}

