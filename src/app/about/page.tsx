import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-dvh flex flex-col">
      <header className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-lg">Tangram</Link>
        <nav className="text-sm text-neutral-500">
          <Link href="/" className="hover:text-neutral-900 transition-colors">Home</Link>
        </nav>
      </header>

      <section className="flex-1 px-6 py-10">
        <article className="max-w-2xl mx-auto prose prose-neutral">
          <h1 className="text-4xl font-semibold tracking-tight mb-6">How Tangram works</h1>

          <p className="text-neutral-700 leading-relaxed">
            Tangram is a real-time collaborative whiteboard. Start a board, share the URL, and anyone with the link can draw alongside you. Changes sync instantly. Cursors show up live. No account needed.
          </p>

          <h2 className="text-xl font-semibold mt-10 mb-3">What you can do</h2>
          <ul className="space-y-2 text-neutral-700">
            <li>Draw rectangles, ellipses, arrows, text, sticky notes, and freehand strokes</li>
            <li>Pan and zoom over an infinite canvas</li>
            <li>See who else is in the board, where their cursors are, and what they have selected</li>
            <li>Generate diagrams from a text description</li>
            <li>Export the board as PNG, SVG, or JSON</li>
          </ul>

          <h2 className="text-xl font-semibold mt-10 mb-3">Stack</h2>
          <p className="text-neutral-700 leading-relaxed">
            Next.js 16 on the App Router, Supabase for persistence and Realtime, Tailwind v4, deployed on Vercel.
          </p>
        </article>
      </section>
    </main>
  );
}
