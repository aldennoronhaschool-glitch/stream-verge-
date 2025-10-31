import Image from 'next/image';
import { Timestamp } from 'firebase/firestore';

export type Post = {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  date?: Timestamp | null;
};

export default function PostCard({ post, footer }: { post: Post; footer?: React.ReactNode }) {
  return (
    <article className="overflow-hidden rounded-lg border border-white/10 bg-black/30">
      {post.imageUrl && (
        <div className="relative h-52 w-full">
          <Image src={post.imageUrl} alt={post.title} fill className="object-cover" />
        </div>
      )}
      <div className="space-y-2 p-4">
        <h3 className="text-lg font-semibold">{post.title}</h3>
        <p className="text-sm text-white/80">{post.description}</p>
        {footer}
      </div>
    </article>
  );
}

