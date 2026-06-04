import Link from "next/link";
import { newBoardId } from "@/lib/ids";

export default function Home() {
  const boardId = newBoardId();
  return (
    <main className="min-h-dvh flex flex-col">
      <header className="px-6 py-5 flex items-center justify-between">
        <span className="font-semibold tracking-tight text-lg">Tangram</span>
        <nav className="text-sm text-neutral-500 flex gap-5">
          <Link href="/about" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">About</Link>
          <a href="https://github.com/tensorgarden/tangram" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">GitHub</a>
        </nav>
      </header>

      <section className="flex-1 grid place-items-center px-6">
        <div className="max-w-xl text-center flex flex-col gap-8">
          <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.05]">
            Think together,<br />on one canvas.
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
            A lightweight whiteboard for fast collaboration. Share a link, draw, move, type — together in real time.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href={`/b/${boardId}`}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-medium hover:opacity-90 transition-opacity"
            >
              Start a board →
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
            >
              How it works
            </Link>
          </div>
        </div>
      </section>

      <footer className="px-6 py-6 text-sm text-neutral-400 flex justify-between">
        <span>© {new Date().getFullYear()} Tangram</span>
        <a href="https://github.com/tensorgarden/tangram" className="hover:text-neutral-600">Source</a>
      </footer>
    </main>
  );
}
