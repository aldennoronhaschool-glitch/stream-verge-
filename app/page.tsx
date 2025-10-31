import Image from 'next/image';

export default function HomePage() {
  const channelId = process.env.NEXT_PUBLIC_YT_CHANNEL_ID || 'YOUR_CHANNEL_ID';
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900 to-black p-6 md:p-10">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <div className="relative h-24 w-24 shrink-0 md:h-28 md:w-28">
            <Image src="https://i.ytimg.com/vi/0/hqdefault.jpg" alt="Channel logo" fill className="rounded object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Welcome to Stream-Verge</h1>
            <p className="mt-2 max-w-2xl text-white/80">
              Your hub for live streams, updates, and community. Tune in live and catch the latest posts from the team.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 overflow-hidden rounded-xl border border-white/10 bg-black/30">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/live_stream?channel=${channelId}`}
              title="YouTube live stream"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/30 p-4">
          <h2 className="text-lg font-semibold">About Stream-Verge</h2>
          <p className="mt-2 text-sm text-white/80">
            Stream-Verge brings fans closer to the action with a sleek red-and-dark theme,
            live streaming embeds, and Firestore-powered updates and comments.
          </p>
        </div>
      </section>
    </div>
  );
}

