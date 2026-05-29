import { listProposals } from "@/lib/redis";

export const metadata = {
  title: "admin",
  robots: { index: false, follow: false }, // don't show up in Google
};

// Server component — runs only on Vercel, never ships the password to the browser.
export default async function AdminPage({ searchParams }) {
  const sp = await searchParams;
  const password = process.env.ADMIN_PASSWORD;
  const provided = sp?.key;

  // If no ADMIN_PASSWORD env var is set, refuse entirely so nobody
  // can accidentally browse to /admin and see everything.
  if (!password) {
    return (
      <Gate>
        <p>Admin isn't configured. Set <code>ADMIN_PASSWORD</code> in your Vercel env vars.</p>
      </Gate>
    );
  }

  if (provided !== password) {
    return (
      <Gate>
        <p>Wrong key. Try the URL with <code>?key=YOUR_PASSWORD</code>.</p>
      </Gate>
    );
  }

  const proposals = await listProposals();

  return (
    <main className="relative z-10 mx-auto w-full max-w-2xl px-5 py-10 sm:py-16">
      <header className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-bloom/80">cupid's log</p>
        <h1 className="font-display text-5xl text-wine sm:text-6xl">submissions</h1>
        <p className="mt-2 text-sm text-ink/70">
          {proposals.length === 0
            ? "no submissions yet — go text her!"
            : `${proposals.length} submission${proposals.length === 1 ? "" : "s"}, newest first`}
        </p>
      </header>

      {proposals.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="space-y-4">
          {proposals.map((p, i) => (
            <li
              key={p.submittedAt + i}
              className="rounded-3xl bg-white/80 p-5 shadow-soft ring-1 ring-rose/30 backdrop-blur"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-2xl text-wine">{p.prettyDate}</p>
                {p.autoChosen && (
                  <span className="shrink-0 rounded-full bg-blush px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-wine">
                    🎲 auto
                  </span>
                )}
              </div>
              <p className="font-display text-2xl text-bloom">{p.prettyTime}</p>
              {p.location && (
                <p className="mt-0.5 text-sm text-ink/70">📍 {p.location}</p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/60">
                <span>submitted {formatRelative(p.submittedAt)}</span>
                <span className="opacity-60">·</span>
                <span title={p.dateISO}>{new Date(p.submittedAt).toLocaleString()}</span>
              </div>
              {i === 0 && proposals.length > 1 && (
                <p className="mt-2 text-xs italic text-bloom">↑ latest answer — this is what she went with</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function Gate({ children }) {
  return (
    <main className="relative z-10 mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-5 text-center">
      <div className="text-6xl mb-4">🔒</div>
      <h1 className="font-display text-5xl text-wine">private</h1>
      <div className="mt-4 text-base text-ink/70">{children}</div>
    </main>
  );
}

function EmptyState() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-rose/50 bg-white/40 p-10 text-center">
      <div className="text-5xl mb-3">💌</div>
      <p className="font-display text-2xl text-wine">nothing here yet</p>
      <p className="mt-1 text-sm text-ink/60">she hasn't picked a date — yet 💕</p>
    </div>
  );
}

function formatRelative(iso) {
  const now = Date.now();
  const then = new Date(iso).getTime();
  const diff = Math.round((now - then) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.round(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.round(diff / 3600)}h ago`;
  return `${Math.round(diff / 86400)}d ago`;
}
