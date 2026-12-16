// Instant loading screen for /products, /products/[category] and product pages.
// These routes are force-dynamic, so without this file Next.js cannot prefetch them
// and a tap on a link shows nothing until the server finishes rendering. On a phone
// network that wait looks like the link is broken. With this boundary the loading
// shell is prefetched and shown the moment a link is tapped.
export default function ProductsLoading() {
  return (
    <section
      aria-busy="true"
      aria-live="polite"
      className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16"
    >
      <span className="sr-only">Loading catalog…</span>
      <div className="animate-pulse">
        <div className="h-4 w-32 rounded-full bg-ink/10" />
        <div className="mt-5 h-10 sm:h-12 w-3/4 max-w-xl rounded-2xl bg-ink/10" />
        <div className="mt-4 h-4 w-2/3 max-w-lg rounded-full bg-ink/10" />
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-ink/5 p-3">
              <div className="aspect-[4/5] rounded-xl bg-ink/10" />
              <div className="mt-3 h-4 w-3/4 rounded-full bg-ink/10" />
              <div className="mt-2 h-3 w-1/2 rounded-full bg-ink/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
