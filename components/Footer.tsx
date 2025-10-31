export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="container-page flex flex-col items-center justify-between gap-2 py-6 md:flex-row">
        <p className="text-xs text-white/60">© {new Date().getFullYear()} Stream-Verge. All rights reserved.</p>
        <div className="flex items-center gap-4 text-xs text-white/80">
          <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">X/Twitter</a>
          <a href="https://discord.com" target="_blank" rel="noreferrer">Discord</a>
        </div>
      </div>
    </footer>
  );
}

